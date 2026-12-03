class ModernShutterEditor extends HTMLElement {
  constructor() { super(); this.attachShadow({mode:"open"}); }
  setConfig(config) {
    const changed = JSON.stringify(config) !== JSON.stringify(this.config);
    this.config = {...config};
    if (changed) this.draw();
  }
  set hass(value) {
    const changed = !this._hass || (this._hass.locale?.language || this._hass.language) !== (value.locale?.language || value.language);
    this._hass = value;
    if (changed) this.draw();
  }
  draw() {
    const h = this._hass, c = this.config;
    if (!h || !c) return;
    this.shadowRoot.innerHTML = '<style>'+styles+'</style><div class="editor"></div><section class="editor-panels"></section>';
    const box = this.shadowRoot.querySelector(".editor"), t = translator(h);
    const update = (key,value) => {
      this.config = {...this.config,[key]:value};
      this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));
      if (key === "entity") this.draw();
    };
    const specs = {entity:["entity","cover"],name:["text"],icon:["text"],sunEntity:["entity","sun","sensor"],
      temperature:["entity","weather","sensor"],illuminance:["entity","sensor"],showAuto:["checkbox"]};
    for (const [key,spec] of Object.entries(specs)) field(h,box,{showAuto:true,...c},key,spec,update);
    const options=document.createElement("details"), summary=document.createElement("summary");
    summary.textContent=t("settings");options.append(summary);box.append(options);
    const appearance={cover_type:["select","auto","shutter","curtain","curtain_left","curtain_right","roller","venetian"],
      labels:["checkbox"],show_window_grid:["checkbox"],show_percentage:["checkbox"],invert_position:["checkbox"],
      buttons_position:["select","auto","left","right"],window_background:["select","off","weather","auto","sunny","sky","cloudy","rainy","snowy","sea","sunset","mountains","night"],
      animate_background:["checkbox"],weather_entity:["entity","weather"],window_sensor:["entity","binary_sensor"],
      block_close_if_open:["checkbox"],compact:["checkbox"],show_group_controls:["checkbox"],show_presets:["checkbox"]};
    const values={cover_type:"auto",labels:true,show_percentage:true,animate_background:true,show_group_controls:true,buttons_position:"auto",window_background:"off",...c};
    for(const [key,spec] of Object.entries(appearance))field(h,options,values,key,spec,update);
    for(const theme of ["light","dark"])for(const key of ["slats_color","fabric_color","frame_color"])
      field(h,options,c,key+"_"+theme,["color"],update);
    const listEditor=(key,title,initial,fields,newEntry)=>{
      const section=document.createElement("details"), heading=document.createElement("summary");
      heading.textContent=t(title);section.append(heading);options.append(section);
      const list=document.createElement("div");section.append(list);
      let entries=initial.map(x=>({...x})),dragIndex=null;
      const button=(label,action,parent)=>{
        const el=document.createElement("button");el.type="button";el.textContent=t(label);el.title=t(label);
        el.onclick=action;parent.append(el);
      };
      const save=()=>update(key,entries.map(x=>({...x})));
      const move=(from,to)=>{if(from==null || from===to || to<0 || to>=entries.length)return;entries.splice(to,0,entries.splice(from,1)[0]);save();render();};
      const render=()=>{
        list.replaceChildren();
        entries.forEach((entry,index)=>{
          const row=document.createElement("fieldset");list.append(row);
          const handle=document.createElement("button");handle.type="button";handle.draggable=true;handle.textContent="↕";
          handle.title=t(title);handle.setAttribute("aria-label",t(title));row.append(handle);
          handle.ondragstart=e=>{dragIndex=index;e.dataTransfer.setData("text/plain",String(index));};
          handle.ondragend=()=>{dragIndex=null;};
          handle.onkeydown=e=>{if(["ArrowUp","ArrowDown"].includes(e.key)){e.preventDefault();move(index,index+(e.key==="ArrowUp"?-1:1));}};
          row.ondragover=e=>e.preventDefault();row.ondrop=e=>{e.preventDefault();move(dragIndex,index);dragIndex=null;};
          for(const [name,spec] of Object.entries(fields))
            field(h,row,entry,name,spec,(k,v)=>{entry[k==="name" && key==="presets"?"label":k]=v;save();});
          button("remove",()=>{entries.splice(index,1);save();render();},row);
        });
      };
      render();button("add",()=>{entries.push({...newEntry});save();render();},section);
    };
    listEditor("presets","presets",(c.presets || [0,15,50,100].map(position=>({position}))).map(x=>({...x,name:x.label})),
      {name:["text"],position:["number",0,100,1]},{position:50});
    listEditor("entities","group",(c.entities || (c.entity?[{entity:c.entity}]:[])).map(x=>typeof x==="string"?{entity:x}:x),
      {entity:["entity","cover"],name:["text"],cover_type:appearance.cover_type,window_sensor:appearance.window_sensor,
       block_close_if_open:["checkbox"],invert_position:["checkbox"]},{entity:""});
    for (const view of ["schedule","settings"]) {
      const details=document.createElement("details"), summary=document.createElement("summary");
      summary.textContent=t(view);details.append(summary);details.dataset.view=view;
      this.shadowRoot.querySelector(".editor-panels").append(details);
      if (view==="settings") field(h,details,c,"backgroundImage",["text"],update);
      details.ontoggle=()=>{
        if (!details.open || details.querySelector("modern-shutter-rule-form")) return;
        if (validEntity(c.entity,["cover"])) {
          const panel=document.createElement("modern-shutter-rule-form");details.append(panel);panel.setup(this._hass,c.entity,view);
        } else if (!details.querySelector("p")) {
          const message=document.createElement("p");message.textContent=t("chooseCover");details.append(message);
        }
      };
    }
  }
}
customElements.define("modern-shutter-editor",ModernShutterEditor);
