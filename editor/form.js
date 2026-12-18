let entityListId=0;
function insideNativeDialog(element) {
  for(let node=element;node;node=node.parentNode || node.host){
    if(node.localName==="dialog")return true;
  }
  return false;
}

function entityDropdown(hass, parent, model, key, domains, onChange, caption) {
  const control=document.createElement("div"), input=document.createElement("input");
  const toggle=document.createElement("button"), list=document.createElement("div");
  const t=translator(hass), name=t(key);
  const entities=Object.entries(hass.states).filter(([id])=>validEntity(id,domains));
  let value=model[key] || "", active=-1;
  control.className="entity-dropdown";
  input.value=value;
  input.autocomplete="off";
  input.setAttribute("role","combobox");
  input.setAttribute("aria-autocomplete","list");
  toggle.type="button";
  toggle.textContent="▾";
  toggle.setAttribute("aria-haspopup","listbox");
  list.id="msc-entities-"+ ++entityListId;
  list.setAttribute("role","listbox");
  list.setAttribute("aria-label",name);
  const expand=expanded=>{
    list.hidden=!expanded;
    for(const element of [input,toggle])element.setAttribute("aria-expanded",expanded);
    if(!expanded)input.removeAttribute("aria-activedescendant");
  };
  for(const element of [input,toggle]){
    element.setAttribute("aria-label",name);
    element.setAttribute("aria-controls",list.id);
  }
  const render=query=>{
    const search=query.trim().toLowerCase();
    active=-1;
    input.removeAttribute("aria-activedescendant");
    const choices=[["",t("off")],...entities.map(([id,state])=>[id,state.attributes?.friendly_name || id])
      .filter(([id,label])=>id.includes(search) || label.toLowerCase().includes(search))];
    list.replaceChildren(...choices.map(([id,label],index)=>{
      const option=document.createElement("button");
      option.id=list.id+"-"+index;
      option.type="button";
      option.tabIndex=-1;
      option.setAttribute("role","option");
      option.setAttribute("aria-selected",String(id===value));
      option.dataset.entity=id;
      option.textContent=label===id || !id?label:label+" · "+id;
      return option;
    }));
    expand(true);
  };
  const commit=next=>{
    expand(false);
    input.value=next;
    if(next===value)return;
    value=next;
    onChange(key,next);
  };
  const acceptText=()=>{
    const next=input.value.trim();
    commit(!next || validEntity(next,domains)?next:value);
  };
  // Keep the text field focused until the button click, including browsers
  // where clicking a button would otherwise blur to the document.
  toggle.onmousedown=event=>event.preventDefault();
  toggle.onclick=()=>{
    toggle.focus({preventScroll:true});
    if(list.hidden)render("");else acceptText();
  };
  input.onclick=()=>{if(list.hidden)render("");};
  input.onfocus=()=>render(input.value===value?"":input.value);
  input.oninput=()=>render(input.value);
  list.onmousedown=event=>{
    if(event.target.closest("[data-entity]"))event.preventDefault();
  };
  list.onclick=event=>{
    const option=event.target.closest("[data-entity]");
    if(option)commit(option.dataset.entity);
  };
  // focusout bubbles, but onfocusout is not a portable handler property.
  control.addEventListener("focusout",event=>{
    if(!control.contains(event.relatedTarget) && !list.hidden)acceptText();
  });
  control.onkeydown=event=>{
    if(event.key==="Escape" && !list.hidden){
      event.preventDefault();event.stopPropagation();commit(value);
    }else if(event.key==="ArrowDown" || event.key==="ArrowUp"){
      event.preventDefault();
      if(event.target===toggle)input.focus({preventScroll:true});
      if(list.hidden)render("");
      list.children[active]?.removeAttribute("data-active");
      if(active<0 && event.key==="ArrowUp")active=list.children.length;
      active=Math.min(list.children.length-1,Math.max(0,active+(event.key==="ArrowDown"?1:-1)));
      const option=list.children[active];
      option.setAttribute("data-active","");
      input.setAttribute("aria-activedescendant",option.id);
      option.scrollIntoView({block:"nearest"});
    }else if(event.key==="Enter" && event.target===input){
      event.preventDefault();
      if(!list.hidden && active>=0)commit(list.children[active].dataset.entity);
      else acceptText();
    }
  };
  expand(false);
  control.append(input,toggle,list);
  const field=document.createElement("div");
  field.className="field";
  field.append(caption,control);
  parent.append(field);
}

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
  // The HA combo box can place its overlay in the body, which is inert
  // while a native card dialog is modal.
  const picker = kind === "entity" && customElements.get("ha-entity-picker")
    && !insideNativeDialog(parent);
  if(kind==="entity" && !picker){
    entityDropdown(hass,parent,model,key,args,onChange,caption);
    return;
  }
  const input = document.createElement(picker ? "ha-entity-picker" : kind === "select" ? "select" : "input");
  input.setAttribute("aria-label", t(key));
  if (picker) {
    input.hass = hass;
    input.includeDomains = args;
    input.allowCustomEntity = false;
    let current = model[key] || "";
    input.value = current;
    input.addEventListener("value-changed", ev => {
      ev.stopPropagation();
      const next=ev.detail.value || "";
      if(next!==current){current=next;onChange(key,next);}
    });
  } else {
    if (kind === "select") {
      input.dataset.field=key;
      for (const value of args) input.add(new Option(t(["openMode","closeMode"].includes(key) && ["sun","reverseSun"].includes(value) ? key+(value === "sun" ? "Sun" : "ReverseSun") : key === "shadeExit" && value === "position" ? "setExit" : value), value));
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
function appearanceFields(hass,parent,config,update,{showWeatherEntity=true,showAnimation=true}={}){
  const t=translator(hass);
  field(hass,parent,{rollo_color:config.rollo_color||"auto"},"rollo_color",["select","auto",...materialOptions],update);
  const selected=config.window_background || (config.backgroundImage?"customImage":"weather");
  const imageBox=document.createElement("div");
  field(hass,parent,{window_background:selected},"window_background",["select",...sceneOptions,"customImage"],(key,value)=>{
    imageBox.hidden=value!=="customImage";update(key,value);
  });
  if(showWeatherEntity)field(hass,parent,config,"weather_entity",["entity","weather"],update);
  imageBox.hidden=selected!=="customImage";parent.append(imageBox);
  field(hass,imageBox,config,"backgroundImage",["text"],update);
  if(showAnimation)field(hass,parent,{animate_background:config.animate_background!==false},"animate_background",["checkbox"],update);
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
  async setup(hass,cover,view="settings"){
    this.view=view;this.hass=hass;this.cover=cover;this.t=translator(hass);
    if(!hass.user?.is_admin){this.message(this.t("admin"));return;}
    this.rules=normalizeRules();this.canSave=false;
    try{
      this.original=await readNative(hass,cover,this.t);
      this.rules=normalizeRules(displayedRules(this.original));
      this.initialRules=ruleSignature(this.rules);
      if(this.displayConfig && Object.hasOwn(this.displayConfig,"weather_entity")){
        this.rules.appearance={...(this.rules.appearance||{}),weather_entity:this.displayConfig.weather_entity};
      }
      this.canSave=true;
    }catch(error){this.notice=error.message||this.t("error");}
    this.draw();
  }
  message(text){this.shadowRoot.textContent=text;}
  async save(form){
    if(!this.canSave || !form.reportValidity())return;
    const status=form.querySelector("output"),fieldset=form.querySelector("fieldset");fieldset.disabled=true;
    try{
      await saveNative(this);
      status.textContent=this.t("saved");
      this.dispatchEvent(new CustomEvent("rules-saved",{detail:{appearance:this.rules.appearance||{},active:this.rules.enabled||this.rules.shade}}));
    }catch(error){status.textContent=error instanceof Error?error.message:this.t("error");}
    finally{fieldset.disabled=false;}
  }
  draw() {
    const r = this.rules, root = this.shadowRoot, t = this.t;
    const fieldKey=root.activeElement?.dataset.field;
    root.innerHTML = '<style>'+styles+'</style><form><fieldset></fieldset><output role="status"></output></form>';
    const form = root.querySelector("form"), group = root.querySelector("fieldset");
    const section = key => {
      const head = document.createElement("h4");
      head.textContent = t(key); group.append(head);
    };
    const addTo = parent => (key,...spec) => field(this.hass,parent,r,key,spec,(k,v) => {
      r[k]=v;
      form.querySelector("output").textContent = "";
      if (["axes","enabled","openAxes","closeAxes","openMode","closeMode","shade","shadeMode","shadeExit","presence","holidayPolicy"].includes(k)) this.draw();
    });
    const add=addTo(group);
    // A blur may commit typed text while the next control is being clicked.
    // Replace only the dependent fields, never the incoming click target.
    const sourceField=(key,domains,dependent)=>{
      const box=document.createElement("div");
      const refresh=()=>{
        box.replaceChildren();
        dependent(box,addTo(box));
      };
      field(this.hass,group,r,key,["entity",...domains],(k,v)=>{
        const wasSet=!!r[k];
        r[k]=v;
        form.querySelector("output").textContent="";
        if(wasSet!==!!v)refresh();
      });
      group.append(box);
      refresh();
    };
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
    sourceField("holidayEntity",["binary_sensor"],(_,option)=>{
      if(!r.holidayEntity)return;
      option("holidayInvert","checkbox");option("holidayPolicy","select","skip","weekday","weekend","custom");
      if (r.holidayPolicy==="custom") {option("holidayOpenTime","time");option("holidayCloseTime","time");option("holidayShade","checkbox");}
    });
    }
    if(this.view !== "schedule") {
    add("shade","checkbox");
    const overrides=r.appearance||={};
    const display={show_buttons:true,...this.displayConfig,...overrides};
    field(this.hass,group,display,"show_buttons",["checkbox"],(key,value)=>{overrides[key]=value;});
    appearanceFields(this.hass,group,display,(key,value)=>{
      overrides[key]=value;
      const appearance={...overrides};
      if(this.animationInDashboard)delete appearance.animate_background;
      this.dispatchEvent(new CustomEvent("appearance-preview",{detail:appearance}));
    },{showWeatherEntity:false,showAnimation:!this.animationInDashboard});
    section("shading");
    if (r.shade) {
      add("shadeMode","select","combined","legacy");
      if(r.shadeMode==="combined"){
        for(const axis of ["az","el"])sourceField(axis+"Entity",["sensor","sun"],box=>{
          if(r[axis+"Entity"])rangePair(box,r,"",axis,t);
        });
      }
      sourceField("tempEntity",["sensor"],(_,option)=>{
        if(r.tempEntity || r.appearance?.weather_entity)option("tempLimit","number",-80,80,.1);
      });
      if(r.shadeMode==="legacy"){
        add("luxEntity","entity","sensor"); add("luxLimit","number",0,1000000,1);
        add("altitude","number",-12,90,0.1);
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
    // Restore keyboard focus after a mode change rebuilds the native select.
    if(fieldKey)root.querySelector('select[data-field="'+fieldKey+'"]')?.focus({preventScroll:true});
  }
}
customElements.define("modern-shutter-rule-form",ShutterRules);
