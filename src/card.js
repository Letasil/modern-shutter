class ModernShutterCard extends HTMLElement {
  static getConfigElement() { return document.createElement("modern-shutter-editor"); }
  static getStubConfig(hass) {
    const covers = Object.values(hass?.states || {}).filter(s => s.entity_id.startsWith("cover."));
    const usable = covers.filter(s => !["unknown","unavailable"].includes(s.state));
    const selected = usable.find(s => Number.isFinite(s.attributes.current_position)) || usable[0] || covers[0];
    return {entity:selected?.entity_id || ""};
  }
  getGridOptions() { return {columns:6, min_columns:3, rows:"auto"}; }
  feedback(kind) {
    this.dispatchEvent(new CustomEvent("haptic",{detail:kind,bubbles:true,composed:true}));
  }
  constructor() { super(); this.attachShadow({mode:"open"}); }
  getCardSize() { return Math.ceil(this.offsetHeight / 50) || 5; }
  setConfig(config) {
    this.config = {...config}; this.last = null; this.built = false; this.autoId = undefined;
    this.update();
  }
  set hass(value) { this._hass = value; this.update(); }
  async command(service,data={}) {
    const status = this.shadowRoot.querySelector("output");
    status.textContent = "";
    this.feedback("light");
    try { await this._hass.callService("cover",service,{entity_id:this.config.entity,...data}); }
    catch { status.textContent = translator(this._hass)("error"); this.paint(this.current); }
  }
  build(t) {
    const root = this.shadowRoot;
    this.drag = null;
    root.innerHTML = `<style>${styles}</style><ha-card><img class="backdrop-image" alt="" hidden><main><header><div class="icon-reading"><ha-icon></ha-icon><bdi class="amount"></bdi></div><h2></h2>
      </header>
      <div class="stage"><div class="shutter" role="slider" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(t("position"))}"><div class="roller-head"></div><div class="slats"></div></div></div>
      <div class="state"></div><output role="status"></output><div class="controls">${[["open","chevron-up","open_cover"],["stop","stop","stop_cover"],["close","chevron-down","close_cover"]].map(([key,icon,svc])=>`<button data-svc="${svc}"><ha-icon icon="mdi:${icon}"></ha-icon>${esc(t(key))}</button>`).join("")}<div class="menu-tools">${[["schedule","clock-outline"],["settings","cog-outline"]].map(([key,icon])=>`<button class="tool" data-menu="${key}" aria-label="${esc(t(key))}" title="${esc(t(key))}"><ha-icon aria-hidden="true" icon="mdi:${icon}"></ha-icon></button>`).join("")}</div></div></main></ha-card>
      <dialog><header><h2></h2><button class="tool" aria-label="${esc(t("dismiss"))}"><ha-icon icon="mdi:close"></ha-icon></button></header><div class="metrics"></div><section></section></dialog>`;
    const image=root.querySelector(".backdrop-image");
    if (this.config.backgroundImage) {
      try {
        const url=new URL(this.config.backgroundImage,document.baseURI);
        if (["https:","http:"].includes(url.protocol)) {
          image.onload=()=>{ image.hidden=false; };
          image.onerror=()=>{ image.hidden=true; };
          image.src=url.href;
        }
      } catch { /* An incomplete URL in the editor keeps the glass background. */ }
    }
    for (const btn of root.querySelectorAll("[data-svc]")) btn.onclick=()=>this.command(btn.dataset.svc);
    const dialog=root.querySelector("dialog");
    dialog.querySelector("button").onclick=()=>dialog.close();
    for(const btn of root.querySelectorAll("[data-menu]")) btn.onclick=()=>{
      const view=btn.dataset.menu;
      this.feedback("selection");
      dialog.querySelector("h2").textContent=t(view);
      dialog.querySelector(".metrics").hidden=view!=="settings";
      const section=dialog.querySelector("section");section.replaceChildren();
      if(validEntity(this.config.entity,["cover"])) {
        const panel=document.createElement("modern-shutter-rule-form");section.append(panel);panel.setup(this._hass,this.config.entity,view);
      } else section.textContent=t("chooseCover");
      dialog.showModal();
    };
    const graphic=root.querySelector(".shutter");
    const enabled=()=>graphic.getAttribute("aria-disabled")==="false";
    const target=e=>{
      const rect=graphic.getBoundingClientRect();
      return Math.max(0,Math.min(100,Math.round(100*(rect.bottom-e.clientY)/rect.height)));
    };
    graphic.onpointerdown=e=>{
      if(!enabled() || !e.isPrimary || e.button!==0 || this.drag) return;
      graphic.setPointerCapture(e.pointerId);
      this.drag={id:e.pointerId,value:target(e)};this.paint(this.drag.value);
    };
    graphic.onpointermove=e=>{if(this.drag?.id===e.pointerId){this.drag.value=target(e);this.paint(this.drag.value);}};
    graphic.onpointerup=e=>{
      if(this.drag?.id!==e.pointerId)return;
      const value=target(e);this.drag=null;
      if(enabled()){this.paint(value);this.command("set_cover_position",{position:value});}
    };
    graphic.onpointercancel=graphic.onlostpointercapture=e=>{
      if(this.drag?.id===e.pointerId){this.drag=null;this.paint(this.current);}
    };
    graphic.onkeydown=e=>{
      if(!enabled())return;
      const value=this.current??50;
      const keys={Home:0,End:100,ArrowUp:value+1,ArrowDown:value-1,PageUp:value+10,PageDown:value-10};
      if(!Object.hasOwn(keys,e.key))return;
      e.preventDefault();this.command("set_cover_position",{position:Math.max(0,Math.min(100,keys[e.key]))});
    };
    this.built = true;
  }
  paint(value) {
    const graphic=this.shadowRoot.querySelector(".shutter");
    graphic.toggleAttribute("data-unknown",value==null);
    graphic.style.setProperty("--opening",(value??50)+"%");
    this.shadowRoot.querySelector(".amount").textContent=value==null?"":new Intl.NumberFormat(this.lang,{style:"percent"}).format(value/100);
    if(value==null)graphic.removeAttribute("aria-valuenow");else graphic.setAttribute("aria-valuenow",value);
  }
  update() {
    const h = this._hass,c = this.config;
    if (!h || !c) return;
    const lang = h.locale?.language || h.language;
    const t = translator(h);
    const redraw = !this.built || this.lang !== lang;
    if (redraw) { this.build(t); this.lang = lang; }
    const state = h.states[c.entity], a = state?.attributes || {};
    if (validEntity(c.entity,["cover"]) && (redraw || this.registry !== h.entities || (this.autoId && !h.states[this.autoId]))) {
      this.autoId = ownedState(h,c.entity)?.entity_id;
      this.registry = h.entities;
    }
    const auto = h.states[this.autoId || ("automation.modern_shutter_"+(c.entity || "").replace(".","_"))];
    const watched = [state,auto,h.states[c.sunEntity],h.states[c.temperature],h.states[c.illuminance]];
    if (!redraw && this.last && watched.every((value,i)=>value===this.last[i])) return;
    this.last = watched;
    const root = this.shadowRoot, q = selector => root.querySelector(selector);
    q("h2").textContent = c.name || a.friendly_name || c.entity || t("entity");
    q("header ha-icon").setAttribute("icon",c.icon || a.icon || "mdi:window-shutter");
    const sample=!c.entity;
    q(".state").textContent=sample ? t("previewLabel") : state?.state==="open" ? "" : t("state_"+(state?.state || "unavailable"));
    this.current=sample ? 60 : Number.isFinite(a.current_position)?a.current_position:state?.state==="closed"?0:null;
    const ready=!!state && !["unknown","unavailable"].includes(state.state);
    const caps=a.supported_features||0, enabled=!!(ready && (caps&4));
    for (const [i,btn] of [...root.querySelectorAll("[data-svc]")].entries()) btn.disabled=!ready || !(caps & [1,8,2][i]);
    const graphic=q(".shutter");graphic.tabIndex=enabled?0:-1;graphic.setAttribute("aria-disabled",!enabled);
    if(!enabled)this.drag=null;
    this.paint(this.drag?.value??this.current);
    const metrics = [];
    for (const [key,source] of [["sunEntity",watched[2]],["temperature",watched[3]],["illuminance",watched[4]]]) {
      if (!source) continue;
      const weather = source.entity_id.startsWith("weather."), sun = source.entity_id === "sun.sun";
      const value = weather ? source.attributes.temperature : sun ? source.attributes.elevation : source.state;
      const unit = weather ? source.attributes.temperature_unit : sun ? "°" : source.attributes.unit_of_measurement;
      if(value==null || ["unknown","unavailable",""].includes(String(value)) || ["unknown","unavailable"].includes(source.state)) continue;
      metrics.push(t(key)+" "+(value ?? "—")+(unit ? " "+unit : ""));
    }
    if (c.showAuto !== false && auto && ["on","off"].includes(auto.state)) metrics.push(t("automatic")+" · "+t(auto?.state === "on" ? "active" : "off"));
    q(".metrics").innerHTML = metrics.map(x=>"<span>"+esc(x)+"</span>").join("");
  }
}
if (!customElements.get("modern-shutter")) customElements.define("modern-shutter",ModernShutterCard);
window.customCards ||= [];
if (!window.customCards.some(c=>c.type==="modern-shutter")) {
  const t = translator();
  window.customCards.push({type:"modern-shutter",name:t("title"),description:t("description"),preview:true});
}
