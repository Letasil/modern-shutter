// Shared accessible controls for the dashboard and visual editor.
function field(hass, parent, model, key, spec, onChange) {
  const t = translator(hass);
  const label = document.createElement("label");
  label.className = "field"; label.title=t(key);
  const caption = document.createElement("span");
  caption.textContent = t(key);
  label.append(caption);
  const [kind, ...args] = spec;
  if (["number","time"].includes(kind)) {
    const input = document.createElement("input"), readout = document.createElement("bdi");
    input.type = "range";input.title=t(key); input.setAttribute("aria-label",t(key));
    let decode;
    if (kind === "time") {
      const [hours,minutes] = model[key].split(":").map(Number);
      input.min=0; input.max=1439; input.value=hours*60+minutes;
      decode=n=>[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,"0")).join(":");
    } else {
      [input.min,input.max,input.step]=args; input.value=model[key]; decode=n=>n;
    }
    const update=()=>{const v=decode(input.valueAsNumber);readout.textContent=v;input.setAttribute("aria-valuetext",readout.textContent);};
    update();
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
function rangePair(parent, rules, prefix, axis, t, time=false) {
  const box=document.createElement("div"), track=document.createElement("div"), caption=document.createElement("div");
  box.className="range-pair";track.className="range-track";box.append(caption,track);parent.append(box);
  const keys=time?[prefix+"Time",prefix+"End"]:["Start","End"].map(end=>prefix?prefix+axis[0].toUpperCase()+axis.slice(1)+end:axis+end);
  const min=time||axis==="az"?0:-90, max=time?1439:axis==="az"?360:90, step=time?1:.1;
  const handles=keys.map((key,i)=>{
    const el=document.createElement("input");el.type="range";el.min=min;el.max=max;el.step=step;
    el.value=time?timeMinutes(rules[key]):rules[key];el.title=t(time?(i?"windowEnd":"windowStart"):axis+(i?"End":"Start"));
    el.setAttribute("aria-label",el.title);track.append(el);return el;
  });
  const refresh=()=>{
    const [a,b]=handles.map(h=>h.valueAsNumber);
    track.style.setProperty("--lo",100*(a-min)/(max-min)+"%");track.style.setProperty("--hi",100*(b-min)/(max-min)+"%");
    const values=handles.map(h=>time?timeString(h.valueAsNumber):h.value+t("angleUnit"));
    caption.textContent=handles.map((h,i)=>h.title+" "+values[i]).join(" · ");
    handles.forEach((h,i)=>h.setAttribute("aria-valuetext",values[i]));
  };
  handles.forEach((el,i)=>el.oninput=()=>{
    const neighbor=handles[1-i].valueAsNumber, distance=time?0:step;
    const value=i?Math.max(el.valueAsNumber,neighbor+distance):Math.min(el.valueAsNumber,neighbor-distance);
    el.value=Math.round(value*10)/10;rules[keys[i]]=time?timeString(el.valueAsNumber):el.valueAsNumber;refresh();
  });
  refresh();
}
function appearanceFields(hass,parent,config,update){
  const t=translator(hass);
  field(hass,parent,{rollo_color:config.rollo_color||"auto"},"rollo_color",["select","auto",...materialOptions],update);
  const selected=config.window_background || (config.backgroundImage?"customImage":"weather");
  const sourceBox=document.createElement("div"),imageBox=document.createElement("div");
  field(hass,parent,{window_background:selected},"window_background",["select",...sceneOptions,"customImage"],(key,value)=>{
    sourceBox.hidden=value!=="weather";imageBox.hidden=value!=="customImage";update(key,value);
  });
  sourceBox.hidden=selected!=="weather";parent.append(sourceBox);
  field(hass,sourceBox,config,"weather_entity",["entity","weather"],update);
  imageBox.hidden=selected!=="customImage";parent.append(imageBox);
  field(hass,imageBox,config,"backgroundImage",["text"],update);
  field(hass,parent,{animate_background:config.animate_background!==false},"animate_background",["checkbox"],update);
  const slots=presetSlots(config);
  const visible=config.show_presets??true;
  const list=document.createElement("div");
  field(hass,parent,{show_presets:visible},"show_presets",["checkbox"],(k,v)=>{update(k,v);list.hidden=!v;});
  list.hidden=!visible;parent.append(list);
  slots.forEach((slot,index)=>{
    const row=document.createElement("fieldset"),legend=document.createElement("legend");
    legend.textContent=t("favoriteSlot")+" "+(index+1);row.append(legend);list.append(row);
    const save=(k,v)=>{slot[k]=v;update("presets",slots.map(s=>({...s})));};
    field(hass,row,{enabledSlot:slot.enabled},"enabledSlot",["checkbox"],(_,v)=>save("enabled",v));
    field(hass,row,{name:slot.label||""},"name",["text"],(_,v)=>save("label",v));
    field(hass,row,slot,"position",["number",0,100,1],save);
  });
}
class ShutterRules extends HTMLElement {
  constructor() {super();this.attachShadow({mode:"open"});this.day=0;}
  async setup(hass,cover,view="settings",owner){
    this.view=view;this.hass=hass;this.cover=cover;this.t=translator(hass);this.owner=owner;
    this.base={owner,dashboard:location.pathname.split("/")[1]||"lovelace",cover};
    if(!hass.user?.is_admin){this.message(this.t("admin"));return;}
    this.revision=0;this.rules=normalizeRules();this.canSave=false;
    if(NATIVE){
      try{this.original=await readNative(hass,cover,this.t);this.rules=normalizeRules(displayedRules(this.original));this.initialRules=ruleSignature(this.rules);this.canSave=true;}catch(error){this.notice=error.message||this.t("error");}
      this.draw();return;
    }
    if(!owner){this.notice=this.t("saveTile");this.draw();return;}
    try{
      const data=await hass.callWS({type:"modern_shutter_lab/read",...this.base});
      this.rules=normalizeRules(data.rules);this.revision=data.revision;this.canSave=true;
    }catch(error){this.notice=this.detail(error);}
    this.draw();
  }
  detail(error){
    const key={unknown_command:"installLab",owner_missing:"saveTile",owner_duplicate:"duplicateTile",conflict:"conflict",unauthorized:"admin"}[error.code];
    return this.t(key||"error");
  }
  message(text){this.shadowRoot.textContent=text;}
  async save(form){
    if(!this.canSave || !form.reportValidity())return;
    const status=form.querySelector("output"),fieldset=form.querySelector("fieldset");fieldset.disabled=true;
    try{
      if(NATIVE){
        const unchanged=this.original && ruleSignature(this.rules)===this.initialRules;
        await saveNative(this,unchanged?null:compile(this.cover,this.rules,this.t));
      }else{
      const plan=compile(this.cover,this.rules,this.t);
      const data=await this.hass.callWS({type:"modern_shutter_lab/save",...this.base,rules:this.rules,plan,revision:this.revision});
      this.revision=data.revision;
      }
      status.textContent=this.t("saved");
      this.dispatchEvent(new CustomEvent("lab-saved",{detail:{appearance:this.rules.appearance||{},active:this.rules.enabled||this.rules.shade}}));
    }catch(error){status.textContent=error instanceof Error?error.message:this.detail(error);}
    finally{fieldset.disabled=false;}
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
      r[k]=v;
      form.querySelector("output").textContent = "";
      if (["axes","enabled","openAxes","closeAxes","openMode","closeMode","shade","shadeMode","shadeExit","presence","holidayEntity","holidayPolicy","tempEntity","azEntity","elEntity"].includes(k)) this.draw();
    });
    if (this.view !== "settings") {
    add("enabled","checkbox");
    const days=document.createElement("div");days.className="days day-tabs";group.append(days);
    for(let i=0;i<7;i++){
      const button=document.createElement("button"),times=dayTimes(r,i);
      button.type="button";button.textContent=t("day"+i);button.title=t("weekdayLong"+i);
      button.setAttribute("aria-label",button.title);button.setAttribute("aria-pressed",i===this.day);
      button.classList.toggle("scheduled",r.enabled && r.days.includes(i) && (times.openMode!=="off" || times.closeMode!=="off"));
      button.onclick=()=>{this.day=i;this.draw();};days.append(button);
    }
    const index=this.day, day=r.week[index];
    field(this.hass,group,{dayEnabled:r.days.includes(index)},"dayEnabled",["checkbox"],(_,v)=>{
      r.days=v?[...new Set([...r.days,index])].sort():r.days.filter(i=>i!==index);this.draw();
    });
    if(index>0)field(this.hass,group,day,"previous",["checkbox"],(k,v)=>{day[k]=v;this.draw();});
    const inherited=index>0 && day.previous;
    const source=inherited?dayTimes(r,index):Object.assign(day,dayTimes(r,index));
    const daily=document.createElement("fieldset");daily.disabled=!!inherited;group.append(daily);
    const setting=(key,...spec)=>field(this.hass,daily,source,key,spec,(k,v)=>{
      source[k]=v;if(k.endsWith("Mode")||k.endsWith("Axes"))this.draw();
    });
    for(const side of ["open","close"]){
      const heading=document.createElement("h4");heading.textContent=t(side);daily.append(heading);
      const mode=source[side+"Mode"];
      setting(side+"Mode","select","off","time","sun","reverseSun","angle","lux","hybrid","solar","timeSolar");
      if(["time","hybrid","timeSolar"].includes(mode)){
        if(mode==="time")setting(side+"Time","time");else rangePair(daily,source,side,"",t,true);
        setting(side+"Clock","entity","input_datetime");
      }
      if(["sun","reverseSun"].includes(mode))setting(side+"Offset","number",-120,120,1);
      if(["angle","hybrid"].includes(mode)){setting(side+"Angle","number",-12,90,.1);setting(side+"AngleHelper","entity","input_number");}
      if(["solar","timeSolar"].includes(mode)){
        setting(side+"Axes","select","az","el","both");
        for(const axis of ["az","el"])if([axis,"both"].includes(source[side+"Axes"]))rangePair(daily,source,side,axis,t);
      }
      if(mode==="lux"){setting(side+"Sensor","entity","sensor");setting(side+"Lux","number",0,1000000,1);setting(side+"LuxHelper","entity","input_number");}
    }
    add("holidayEntity","entity","binary_sensor");
    if (r.holidayEntity) {
      add("holidayInvert","checkbox");add("holidayPolicy","select","skip","weekday","weekend","custom");
      if (r.holidayPolicy==="custom") {add("holidayOpenTime","time");add("holidayCloseTime","time");add("holidayShade","checkbox");}
    }
    }
    if(this.view !== "schedule") {
    add("shade","checkbox");
    const overrides=r.appearance||={};
    const display={show_buttons:true,...this.displayConfig,...overrides};
    field(this.hass,group,display,"show_buttons",["checkbox"],(key,value)=>{overrides[key]=value;});
    appearanceFields(this.hass,group,display,(key,value)=>{
      overrides[key]=value;
      this.dispatchEvent(new CustomEvent("appearance-preview",{detail:{...overrides}}));
    });
    section("shading");
    if (r.shade) {
      add("shadeMode","select","combined","legacy");
      if(r.shadeMode==="combined"){
        for(const axis of ["az","el"]){add(axis+"Entity","entity","sensor","sun");if(r[axis+"Entity"])rangePair(group,r,"",axis,t);}
        add("tempEntity","entity","sensor","weather");if(r.tempEntity)add("tempLimit","number",-80,80,.1);
      }else{
      add("tempEntity","entity","sensor","weather"); add("tempLimit","number",-80,80,0.1);
      {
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
    submit.title=t("apply");submit.textContent = t("apply"); submit.disabled=!this.canSave;group.append(submit);
    if(this.notice)form.querySelector("output").textContent=this.notice;
    form.onsubmit = e => {e.preventDefault(); this.save(form);};
  }
}
customElements.define("modern-shutter-lab-rule-form",ShutterRules);
