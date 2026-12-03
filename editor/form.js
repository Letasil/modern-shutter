// Shared accessible controls for the dashboard and visual editor.
function field(hass, parent, model, key, spec, onChange) {
  const t = translator(hass);
  const label = document.createElement("label");
  label.className = "field"; label.title=t(key);
  const caption = document.createElement("span");
  caption.textContent = t(key);
  label.append(caption);
  const [kind, ...args] = spec;
  if (["number","time","steps"].includes(kind)) {
    const input = document.createElement("input"), readout = document.createElement("bdi");
    input.type = "range";input.title=t(key); input.setAttribute("aria-label",t(key));
    let decode;
    if (kind === "time") {
      const [hours,minutes] = model[key].split(":").map(Number);
      input.min=0; input.max=1439; input.value=hours*60+minutes;
      decode=n=>[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,"0")).join(":");
    } else if (kind === "steps") {
      input.min=0; input.max=args.length-1; input.value=args.indexOf(model[key]); decode=n=>args[n];
    } else {
      [input.min,input.max,input.step]=args; input.value=key==="pause" && model[key]==="midnight"?1440:model[key]; decode=n=>n;
    }
    const update=()=>{const v=decode(input.valueAsNumber);readout.textContent=kind==="steps"?t(v):v;input.setAttribute("aria-valuetext",readout.textContent);};
    update();
    if(key==="pause" && model[key]==="midnight"){readout.textContent=t("midnight");input.setAttribute("aria-valuetext",readout.textContent);}
    input.oninput=update;input.onchange=()=>{update();onChange(key,decode(input.valueAsNumber));};
    caption.append(" ",readout);label.append(input);parent.append(label);return;
  }
  const picker = kind === "entity" && customElements.get("ha-entity-picker");
  const input = document.createElement(picker ? "ha-entity-picker" : kind === "select" ? "select" : "input");
  input.setAttribute("aria-label", t(key));
  if (picker) {
    input.hass = hass;
    input.includeDomains = args;
    input.allowCustomEntity = false;
    input.value = model[key] || "";
    input.addEventListener("value-changed", ev => {
      ev.stopPropagation();
      if ((ev.detail.value || "") !== (model[key] || "")) onChange(key,ev.detail.value || "");
    });
  } else {
    if (kind === "select") {
      for (const value of args) input.add(new Option(t(["openMode","closeMode"].includes(key) && ["sun","reverseSun"].includes(value) ? key+(value === "sun" ? "Sun" : "ReverseSun") : key === "shadeExit" && value === "position" ? "setExit" : value), value));
    } else if (kind === "entity") {
      const list = document.createElement("datalist");
      list.id = "entities-" + key;
      for (const [id,state] of Object.entries(hass.states)) {
        if (validEntity(id,args)) list.append(new Option(state.attributes.friendly_name || id,id));
      }
      input.setAttribute("list",list.id);
      label.append(list);
    } else {
      input.type = kind;

    }
    if (kind === "checkbox") {
      input.checked = !!model[key];
      label.classList.add("toggle");
    } else input.value = model[key] ?? "";
    input.addEventListener("change", () => onChange(key,kind === "checkbox" ? input.checked :
      input.value));
  }
  label.append(input);
  parent.append(label);
}
function rangePair(parent, rules, prefix, axis, t) {
  const box=document.createElement("div"), track=document.createElement("div"), caption=document.createElement("div");
  box.className="range-pair";track.className="range-track";box.append(caption,track);parent.append(box);
  const keys=["Start","End"].map(end=>prefix ? prefix+axis[0].toUpperCase()+axis.slice(1)+end : axis+end);
  const handles=keys.map((key,i)=>{
    const el=document.createElement("input");el.type="range";el.min=axis==="az"?0:axis==="temp"?-80:-90;el.max=axis==="az"?360:axis==="temp"?80:90;el.step=0.1;el.value=rules[key];
    el.title=t(axis+(i?"End":"Start"));el.setAttribute("aria-label",el.title);track.append(el);return el;
  });
  const refresh=()=>{
    caption.textContent=keys.map((key,i)=>t(axis+(i?"End":"Start"))+" "+rules[key]+t(axis==="temp"?"celsiusUnit":"angleUnit")).join("  ·  ");
    const [a,b]=handles.map(h=>h.valueAsNumber);
    handles[1].setCustomValidity((axis==="az"?a%360===b%360:a>=b)?t("invalid"):"");
    handles.forEach((h,i)=>h.setAttribute("aria-valuetext",rules[keys[i]]+t(axis==="temp"?"celsiusUnit":"angleUnit")));
  };
  handles.forEach((el,i)=>el.oninput=()=>{rules[keys[i]]=el.valueAsNumber;refresh();});
  refresh();
}
class ShutterRules extends HTMLElement {
  constructor() { super(); this.attachShadow({mode:"open"}); }
  async setup(hass, cover, view="all") {
    this.view=view; this.hass = hass;
    this.cover = cover;
    this.t = translator(hass);
    this.path = "config/automation/config/" + automationId(cover);
    this.message(this.t("loading"));
    if (!hass.user?.is_admin) { this.message(this.t("admin")); return; }
    try {
      this.original = await this.read();
      this.rules = normalizeRules(this.original?.variables?.msc_rules || {shadeMode:"independent"});
      this.draw();
    } catch (error) { this.message(this.detail(error)); }
  }
  detail(error) { return error.body?.message || error.message || this.t("error"); }
  message(text) {
    this.shadowRoot.innerHTML = '<style>'+styles+'</style><p role="status"></p>';
    this.shadowRoot.querySelector("p").textContent = text;
  }
  async read() {
    let config;
    try { config = await this.hass.callApi("GET",this.path); }
    catch (error) {
      if (error.status_code === 404 || error.status === 404) return null;
      throw error;
    }
    if (config?.variables?.msc_schema !== 1 || config.variables.msc_cover !== this.cover ||
        config.variables.msc_rules?.schema !== 1) throw Error(this.t("conflict"));
    return config;
  }
  async save(form) {
    if (!form.reportValidity()) return;
    const status = form.querySelector("output"), group = form.querySelector("fieldset");
    group.disabled = true;
    try {
      const config = compile(this.cover,this.rules,this.t);
      if (JSON.stringify(await this.read()) !== JSON.stringify(this.original)) throw Error(this.t("conflict"));
      if (tracksShading(this.rules)) await ensureShadeMarker(this.hass,this.cover,this.t);
      const previous = this.original?.variables?.msc_rules || {};
      if (tracksShading(this.rules) && (!tracksShading(previous) || !previous.enabled)) {
        const id = markerId(this.cover);
        if (this.hass.states[id]?.state === "on") await this.hass.callService("input_boolean","turn_off",{entity_id:id});
      }
      await this.hass.callApi("POST",this.path,config);
      this.original = await this.read();
      status.textContent = this.t("saved");
    } catch (error) { status.textContent = this.detail(error); }
    finally { group.disabled = false; }
  }
  draw() {
    const r = this.rules, root = this.shadowRoot, t = this.t;
    root.innerHTML = '<style>'+styles+'</style><form><fieldset></fieldset><output role="status"></output></form>';
    const form = root.querySelector("form"), group = root.querySelector("fieldset");
    const section = key => {
      const head = document.createElement("h4");
      head.textContent = t(key); group.append(head);
    };
    const add = (key,...spec) => field(this.hass,group,r,key,spec,(k,v) => {
      if(k==="pauseOn") r.pause=v?"30":"0"; else r[k] = k==="pause"?String(v):v;
      form.querySelector("output").textContent = "";
      if (["axes","openAxes","closeAxes","openMode","closeMode","shade","shadeMode","shadeExit","presence","holiday","holidayPolicy","pauseOn","tempEntity","azEntity","elEntity"].includes(k)) this.draw();
    });
    const ranges = prefix => {
      const key=prefix?prefix+"Axes":"axes";
      add(key,"select","az","el","both");
      for(const axis of ["az","el"]) if(r[key]===axis||r[key]==="both") rangePair(group,r,prefix,axis,t);
    };
    add("enabled","checkbox");
    if (this.view !== "settings") {
    for (const side of ["open","close"]) {
      section(side);
      const mode = r[side+"Mode"];
      add(side+"Mode","select","off","time","sun","reverseSun","angle","lux","hybrid","solar","timeSolar");
      if (["time","hybrid","timeSolar"].includes(mode)) {
        add(side+"Time","time"); add(side+"Clock","entity","input_datetime");
      }
      if (mode === "sun" || mode === "reverseSun") add(side+"Offset","number",-120,120,1);
      if (["angle","hybrid"].includes(mode)) {
        add(side+"Angle","number",-12,90,0.1); add(side+"AngleHelper","entity","input_number");
      }
      if (["solar","timeSolar"].includes(mode)) ranges(side);
      if (mode === "lux") {
        add(side+"Sensor","entity","sensor"); add(side+"Lux","number",0,1000000,1);
        add(side+"LuxHelper","entity","input_number");
      }
    }
    section("days");
    const days = document.createElement("div"); days.className = "days";
    for (let i=0;i<7;i++) {
      const button = document.createElement("button");
      button.type = "button";button.title=t("day"+i); button.textContent = t("day"+i);
      button.setAttribute("aria-pressed",r.days.includes(i));
      button.onclick = () => {
        r.days = r.days.includes(i) ? r.days.filter(d=>d!==i) : [...r.days,i].sort();
        button.setAttribute("aria-pressed",r.days.includes(i));
      };
      days.append(button);
    }
    group.append(days);
    add("holiday","checkbox");
    if (r.holiday) {
      add("holidayEntity","entity","binary_sensor");add("holidayPolicy","select","skip","weekday","weekend","custom");
      if (r.holidayPolicy==="custom") {add("holidayOpenTime","time");add("holidayCloseTime","time");add("holidayShade","checkbox");}
    }
    }
    if(this.view !== "schedule") {
    section("filters");

    add("presence","select","always","home","away");
    if (r.presence !== "always") add("person","entity","person","group","binary_sensor");
    add("vacation","entity","input_boolean","binary_sensor");
    r.pauseOn=r.pause!=="0";
    add("pauseOn","checkbox");
    delete r.pauseOn;
    if(r.pause!=="0")add("pause","number",1,1440,1);
    section("shading");
    add("shade","checkbox");
    if (r.shade) {
      add("shadeMode","select","independent","azimuth","legacy");
      if(r.shadeMode==="independent"){
        for(const axis of ["az","el"]){add(axis+"Entity","entity","sensor","sun");if(r[axis+"Entity"])rangePair(group,r,"",axis,t);}
        add("tempEntity","entity","sensor","weather");if(r.tempEntity)rangePair(group,r,"","temp",t);
      }else{
      add("tempEntity","entity","sensor","weather"); add("tempLimit","number",-80,80,0.1);
      if (r.shadeMode === "azimuth") {
        ranges("");
      } else {
        add("luxEntity","entity","sensor"); add("luxLimit","number",0,1000000,1);
        add("altitude","number",-12,90,0.1);
      }
      }
      add("target","number",0,100,1);
      if (r.shadeMode !== "legacy") {
        add("shadeExit","select","hold","position");
        if (r.shadeExit === "position") add("exitPosition","number",0,100,1);
      }
    }
    }
    const submit = document.createElement("button"); submit.className = "apply";
    submit.title=t("apply");submit.textContent = t("apply"); group.append(submit);
    form.onsubmit = e => {e.preventDefault(); this.save(form);};
  }
}
customElements.define("modern-shutter-rule-form",ShutterRules);
