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
