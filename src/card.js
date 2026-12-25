const weatherObserver=typeof IntersectionObserver==="function" ? new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.toggleAttribute("data-weather-offscreen",!entry.isIntersecting);
}) : null;

class ModernShutterCard extends HTMLElement {
  static getConfigElement() { return document.createElement("modern-shutter-editor"); }
  static getStubConfig(hass) {
    const covers = Object.values(hass?.states || {}).filter(s => s.entity_id.startsWith("cover."));
    const usable = covers.filter(s => !["unknown","unavailable"].includes(s.state));
    const selected = usable.find(s => Number.isFinite(s.attributes.current_position)) || usable[0] || covers[0];
    return {entity:selected?.entity_id || ""};
  }
  set preview(value){this.toggleAttribute("preview",!!value);}
  connectedCallback(){
    weatherObserver?.observe(this);
    for(let node=this.parentNode;node;node=node.parentNode||node.host){
      if(["hui-card-preview","hui-card-picker"].includes(node.localName) || node.hasAttribute?.("preview")){this.setAttribute("preview","");break;}
    }
    this.update();
  }
  disconnectedCallback(){weatherObserver?.unobserve(this);}
  getGridOptions() { return {columns:6, min_columns:3, rows:"auto"}; }
  feedback(kind) {
    this.dispatchEvent(new CustomEvent("haptic",{detail:kind,bubbles:true,composed:true}));
  }
  constructor() { super(); this.attachShadow({mode:"open"}); }
  getCardSize() { return Math.ceil(this.offsetHeight / 50) || 5; }
  setConfig(config) {
    this.resetActivation();
    this.draftAppearance=null;this.baseConfig={...config};this.appearanceRequested=false;this.ruleActive=undefined;this.rulesEnabled=false;
    this.config = this.displayConfig(config); this.last = null; this.built = false; this.autoId = undefined;
    this.update();
  }
  displayConfig(config){
    const normalized={...config};
    if(typeof normalized.temperature==="string" && normalized.temperature.startsWith("weather.")){
      normalized.weather_entity ||= normalized.temperature;
      normalized.weather_temperature_metric=true;
      delete normalized.temperature;
    }
    return {show_presets:true,window_background:config.backgroundImage?"customImage":"weather",...normalized};
  }
  set hass(value) { this._hass = value; this.update(); }
  resetActivation(){
    clearTimeout(this.activation?.timer);
    this.activation=null;
  }
  showConflict(automation){
    const notice=this.shadowRoot.querySelector(".automation-conflict");
    if(!notice)return;
    const visible=this.rulesEnabled && automation?.state==="off" && this._hass.user?.is_admin===true;
    if(!visible || this.activation?.id!==automation.entity_id)this.resetActivation();
    notice.hidden=!visible;
    const button=notice.querySelector("button");
    button.hidden=!visible || this.hasAttribute("preview") || !this._hass.callService;
    const pending=this.activation?.pending===true;
    button.disabled=pending;
    const t=translator(this._hass);
    const label=t(pending?"enablingAutomation":"enableAutomation");
    if(button.textContent!==label)button.textContent=label;
    notice.querySelector("small").hidden=!this.activation?.failed;
  }
  async enableAutomation(){
    const current=()=>ownedState(this._hass,this.config.entity);
    const target=current();
    if(!this.isConnected || this.hasAttribute("preview") || !this.rulesEnabled || !this._hass.user?.is_admin ||
       this.activation?.pending || target?.state!=="off" || !this._hass.callService)return;
    const action=this.activation={id:target.entity_id,pending:true};
    this.showConflict(target);
    this.feedback("selection");
    const fail=()=>{
      if(this.activation!==action)return;
      clearTimeout(action.timer);
      action.pending=false;
      action.failed=true;
      this.showConflict(current());
    };
    action.timer=setTimeout(fail,10000);
    try{
      // A concurrent migration can reload the automation. Recheck ownership afterwards.
      if(this.migration)await this.migration;
      const live=current();
      if(this.activation!==action || !action.pending)return;
      if(!this.isConnected || this.hasAttribute("preview") || !this.rulesEnabled || !this._hass.user?.is_admin ||
         live?.state!=="off" || live.entity_id!==action.id){fail();return;}
      await activateNative(this._hass,this.config.entity,action.id,translator(this._hass),()=>{
        const latest=current();
        return this.activation===action && action.pending && this.isConnected && !this.hasAttribute("preview") &&
          this._hass.user?.is_admin && this.rulesEnabled && latest?.entity_id===action.id && latest.state==="off";
      });
      // Only a state update from HA confirms success.
    }catch{fail();}
  }
  showUpgradeWarning(){
    const output=this.shadowRoot.querySelector("output");
    if(output && this.upgradeWarning)output.textContent=this.upgradeWarning;
  }
  async loadAppearance(config){
    this.appearanceRequested=true;
    try{
      if(!this._hass.user?.is_admin || !this._hass.callApi)return;
      const guard=config.block_close_if_open===true && !this.hasAttribute("preview");
      if(guard && this.migration)await this.migration;
      if(this.baseConfig!==config)return;
      const saved=await readNative(this._hass,config.entity,translator(this._hass));
      if(this.baseConfig!==config)return;
      if(guard)await syncNativeGuard(this._hass,config,saved,translator(this._hass));
      if(saved && this.baseConfig===config){
        const rules=displayedRules(saved);
        this.applyAppearance({appearance:rules.appearance,active:saved.initial_state,rulesEnabled:rules.enabled===true || rules.shade===true});
      }
    }catch{
      if(config.block_close_if_open && this.baseConfig===config){
        const status=this.shadowRoot.querySelector("output");
        if(status)status.textContent=translator(this._hass)("guardSave");
      }
    }
  }
  paintWindow(c){
    const frame=this.shadowRoot.querySelector(".shutter"),h=this._hass;
    if(!frame || !h)return;
    useColours(frame,c,h.themes?.darkMode ?? matchMedia("(prefers-color-scheme: dark)").matches);
    const image=frame.querySelector(".backdrop-image"),source=backgroundSource(c,h);
    if(image.dataset.source!==source){
      image.dataset.source=source;image.hidden=true;
      try{const url=new URL(source,document.baseURI);if(source && ["http:","https:"].includes(url.protocol)){
        image.onload=()=>{image.hidden=false;};image.onerror=()=>{image.hidden=true;};image.src=url.href;
      }else image.removeAttribute("src");}catch{image.removeAttribute("src");}
    }
    const animated=!!source && c.animate_background!==false;

    const scene=source?sceneFor(c,h):"";
    image.parentElement.dataset.scene=scene;
    const pane=image.parentElement;
    const weather=c.window_background==="weather"?h.states[weatherId(c,h)]?.state:"";
    pane.dataset.weather=weather||"";
    pane.dataset.motion=animated?"on":"off";
    pane.dataset.effect=({fog:"fog",hail:"hail","snowy-rainy":"sleet"})[weather]||scene;
  }
  applyAppearance(data){
    this.ruleActive=data.active;
    this.rulesEnabled=data.rulesEnabled ?? (data.active===true);
    this.showConflict(ownedState(this._hass,this.config.entity));
    const merged={...this.baseConfig,...data.appearance};
    const rootWeather=this.baseConfig.weather_entity ?? (typeof this.baseConfig.temperature==="string" && this.baseConfig.temperature.startsWith("weather.") ? this.baseConfig.temperature : undefined);
    if(rootWeather!==undefined)merged.weather_entity=rootWeather;
    if(typeof this.baseConfig.animate_background==="boolean")merged.animate_background=this.baseConfig.animate_background;
    this.config=this.displayConfig(merged);
    if(this.shadowRoot.querySelector("dialog")?.open){
      this.paintWindow({...this.config,...this.draftAppearance});
      return;
    }
    this.built=false;this.update();
  }
  group(h,c,t) {
    if(!this.built){
      this.shadowRoot.innerHTML='<style>'+styles+'</style><section class="collection"><h2></h2><div class="group-actions"></div><div class="members"></div></section>';
      const root=this.shadowRoot, members=root.querySelector(".members");
      root.querySelector("h2").textContent=c.title || c.name || "";
      members.classList.toggle("compact",!!c.compact);
      const {entities,...shared}=c;
      for(const entry of entities){
        const child=document.createElement("modern-shutter");
        child.setConfig({...shared,...(typeof entry==="string"?{entity:entry}:entry)});
        members.append(child);
      }
      if(entities.length>1 && c.show_group_controls!==false && c.show_buttons!==false){
        for(const [key,svc] of [["open","open_cover"],["stop","stop_cover"],["close","close_cover"]]){
          const button=document.createElement("button");
          const icon=document.createElement("ha-icon");
          icon.setAttribute("icon","mdi:"+({open:"chevron-up",stop:"stop",close:"chevron-down"})[key]);
          button.append(icon);
          if(c.labels!==false)button.append(document.createTextNode(t(key)));
          button.title=t("group")+" · "+t(key);button.setAttribute("aria-label",button.title);button.dataset.action=svc;
          button.onclick=()=>{for(const child of members.children)child.shadowRoot.querySelector('[data-svc="'+svc+'"]')?.click();};
          root.querySelector(".group-actions").append(button);
        }
      }
      this.built=true;
    }
    const cards=[...this.shadowRoot.querySelectorAll("modern-shutter")];
    for(const child of cards)child.hass=h;
    for(const btn of this.shadowRoot.querySelectorAll("[data-action]"))
      btn.disabled=!cards.some(child=>!child.shadowRoot.querySelector('[data-svc="'+btn.dataset.action+'"]').disabled);
  }
  async command(service,data={}) {
    const status = this.shadowRoot.querySelector("output");
    status.textContent = "";
    const c=this.config;
    if(c.invert_position) {
      if(service==="set_cover_position")data={...data,position:100-data.position};
      else service=({open_cover:"close_cover",close_cover:"open_cover"})[service] || service;
    }
    if(!permitsCoverCommand(c,this._hass.states,service,data.position)){
      status.textContent=translator(this._hass)("protect_window");this.paint(this.current);return;
    }
    this.feedback("light");
    try { await this._hass.callService("cover",service,{entity_id:this.config.entity,...data}); }
    catch { status.textContent = translator(this._hass)("error"); this.paint(this.current); }
  }
  build(t) {
    const root = this.shadowRoot;
    this.drag = null;
    const c=this.config;
    const presets=(c.show_presets??Array.isArray(c.presets))?presetSlots(c).filter(slot=>slot.enabled):[];
    const combined=c.show_buttons!==false && presets.length>0;
    root.innerHTML = `<style>${styles}</style><ha-card><main><header><div class="icon-reading"><ha-icon></ha-icon><bdi class="amount"></bdi></div><h2></h2><span class="window-status" hidden></span>
      <div class="menu-tools">${[["schedule","clock-outline"],["settings","cog-outline"]].map(([key,icon])=>`<button class="tool" data-menu="${key}" aria-label="${esc(t(key))}" title="${esc(t(key))}"><ha-icon aria-hidden="true" icon="mdi:${icon}"></ha-icon></button>`).join("")}</div></header>
      <div class="automation-conflict" role="status" hidden><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 21h20L12 3ZM12 10v4m0 3v.2"/></svg><span>${esc(t("automationConflict"))}</span>
        <button type="button" hidden title="${esc(t("enableAutomation"))}"></button>
        <small hidden>${esc(t("activationFailed"))}</small></div>
      <div class="stage"><div class="shutter" role="slider" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(t("position"))}"><div class="pane"><img class="backdrop-image" alt="" hidden><span class="weather-layer weather-back" aria-hidden="true"></span><span class="weather-layer weather-front" aria-hidden="true"></span></div><div class="roller-head"></div><div class="slats"></div></div></div><div class="extras"></div>
      <div class="state"></div><output role="status"></output><div class="controls">${[["open","chevron-up","open_cover"],["stop","stop","stop_cover"],["close","chevron-down","close_cover"]].map(([key,icon,svc])=>`<button data-svc="${svc}" title="${esc(t(key))}" aria-label="${esc(t(key))}"><ha-icon icon="mdi:${icon}"></ha-icon>${combined || c.labels===false?"":esc(t(key))}</button>`).join("")}</div></main></ha-card>
      <dialog><header><h2></h2><button class="tool" title="${esc(t("dismiss"))}" aria-label="${esc(t("dismiss"))}"><ha-icon icon="mdi:close"></ha-icon></button></header><div class="metrics"></div><section></section></dialog>`;
    root.querySelector(".automation-conflict button").onclick=()=>this.enableAutomation();
    const extras=root.querySelector(".extras");
    if(c.show_buttons!==false && (combined || ["left","right"].includes(c.buttons_position))){
      const stage=root.querySelector(".stage"),rail=document.createElement("div");
      rail.className="travel-rail";rail.append(...root.querySelectorAll("[data-svc]"));
      stage.prepend(rail);stage.classList.add("with-favorites");stage.dataset.rail=c.buttons_position==="right"?"right":"left";
    }
    if(presets.length){
      for(const preset of presets){
        if(!Number.isInteger(preset.position)||preset.position<0||preset.position>100)continue;
        const btn=document.createElement("button");btn.textContent=preset.label || new Intl.NumberFormat(this._hass.language,{style:"percent"}).format(preset.position/100);
        btn.title=t("position")+" "+btn.textContent;btn.dataset.preset=preset.position;
        btn.onclick=()=>this.command("set_cover_position",{position:preset.position});extras.append(btn);
      }
    }
    const tilt=document.createElement("input");tilt.type="range";tilt.min=0;tilt.max=100;tilt.className="tilt";tilt.title=t("tilt");tilt.setAttribute("aria-label",t("tilt"));
    tilt.onchange=()=>this.command("set_cover_tilt_position",{tilt_position:tilt.valueAsNumber});extras.append(tilt);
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
        const panel=document.createElement("modern-shutter-rule-form");section.append(panel);
        panel.displayConfig=this.config;
        panel.animationInDashboard=typeof this.baseConfig.animate_background==="boolean";
        let saved;
        panel.addEventListener("appearance-preview",event=>{
          this.draftAppearance=event.detail;
          this.paintWindow({...this.config,...event.detail});
        });
        panel.addEventListener("rules-saved",event=>{
          saved=event.detail;
          if(!dialog.open)this.applyAppearance(saved);
        });
        dialog.addEventListener("close",()=>{
          this.draftAppearance=null;
          if(saved)this.applyAppearance(saved);
          else this.paintWindow(this.config);
        },{once:true});
        panel.setup(this._hass,this.config.entity,view);
      } else section.textContent=t("chooseCover");
      dialog.showModal();
    };
    const graphic=root.querySelector(".shutter");
    const enabled=()=>graphic.getAttribute("aria-disabled")==="false";
    const target=e=>{
      const rect=graphic.getBoundingClientRect();
      const x=(e.clientX-rect.left)/rect.width;
      const ratio=({curtain:Math.abs(2*x-1),curtain_left:1-x,curtain_right:x})[graphic.dataset.type] ?? (rect.bottom-e.clientY)/rect.height;
      return Math.max(0,Math.min(100,Math.round(100*ratio)));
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
    root.querySelectorAll("[data-svc]").forEach(b=>b.hidden=c.show_buttons===false);
    this.built = true;
  }
  paint(value) {
    const graphic=this.shadowRoot.querySelector(".shutter");
    graphic.closest("main").classList.toggle("dragging",!!this.drag);
    graphic.toggleAttribute("data-unknown",value==null);
    graphic.style.setProperty("--opening",(value??50)+"%");
    this.shadowRoot.querySelector(".amount").textContent=value==null?"":new Intl.NumberFormat(this.lang,{style:"percent"}).format(value/100);
    if(value==null)graphic.removeAttribute("aria-valuenow");else graphic.setAttribute("aria-valuenow",value);
  }
  update() {
    const h = this._hass,c = this.config;
    if (!h || !c) return;
    if(this.isConnected && !this.hasAttribute("preview") && h.user?.is_admin && h.connection &&
      this.upgradeConnection!==h.connection && (c.entity || c.entities?.length)){
      this.upgradeConnection=h.connection;
      this.migration=upgradeOnce(h,translator(h),VERSION);
      this.migration?.then(({failed})=>{
        if(failed.length && this.isConnected && this.upgradeConnection===h.connection){
          this.upgradeWarning=translator(h)("upgradeFailed")+" "+failed.join(", ");
          this.showUpgradeWarning();
        }
      });
    }
    if(this.isConnected && !this.appearanceRequested && c.entity && !c.entities)this.loadAppearance(this.baseConfig);
    const lang = h.locale?.language || h.language;
    const t = translator(h);
    const redraw = !this.built || this.lang !== lang;
    this.dir=c.rtl===true || (c.rtl!==false && /^(ar|he|fa|ur)/.test(lang))?"rtl":"ltr";
    if(Array.isArray(c.entities) && c.entities.length){
      if(redraw)this.built=false;this.lang=lang;this.group(h,c,t);return;
    }
    if (redraw) { this.build(t); this.lang = lang; this.showUpgradeWarning(); }
    this.toggleAttribute("data-example",!c.entity);
    const state = h.states[c.entity], a = state?.attributes || {};
    const automation=ownedState(h,c.entity);
    this.showConflict(automation);
    const auto=automation || (this.ruleActive==null?undefined:{state:this.ruleActive?"on":"off"});
    const weatherId=c.weather_entity || (c.window_background==="weather" && Object.keys(h.states).find(id=>id.startsWith("weather.")));
    const weatherState=h.states[weatherId];
    const temperatureState=h.states[c.temperature] || (c.weather_temperature_metric ? weatherState : undefined);
    const watched = [state,auto,h.states[c.sunEntity],temperatureState,h.states[c.illuminance],h.states[c.window_sensor],h.states["sun.sun"],weatherState,h.themes?.darkMode];
    if (!redraw && this.last && watched.every((value,i)=>value===this.last[i])) return;
    this.last = watched;
    const root = this.shadowRoot, q = selector => root.querySelector(selector);
    q("h2").textContent = c.name || a.friendly_name || c.entity || t("entity");
    q("header ha-icon").setAttribute("icon",c.icon || a.icon || "mdi:window-shutter");
    const sample=!c.entity;
    q(".state").textContent=sample ? t("previewLabel") : state?.state==="open" ? "" : t("state_"+(state?.state || "unavailable"));
    this.current=sample ? 60 : Number.isFinite(a.current_position)?a.current_position:state?.state==="closed"?0:null;
    if(c.invert_position && this.current!=null)this.current=100-this.current;
    const ready=!!state && !["unknown","unavailable"].includes(state.state);
    const caps=a.supported_features||0, enabled=!!(ready && (caps&4));
    const moving=["opening","closing"].includes(state?.state);
    const windowOpen=h.states[c.window_sensor]?.state==="on";
    q(".window-status").hidden=!windowOpen;
    q(".window-status").textContent=windowOpen?t("windowOpen"):"";

    for (const [i,btn] of [...root.querySelectorAll("[data-svc]")].entries()){
      const feature=(c.invert_position?[2,8,1]:[1,8,2])[i];
      btn.disabled=!ready || !(caps & feature) || [this.current===100 && !moving,!moving,(this.current===0 && !moving)][i] || !permitsCoverCommand(c,h.states,["open_cover","stop_cover","close_cover"][c.invert_position?2-i:i]);
    }
    const type=coverType(c,a), frame=q(".shutter");frame.dataset.type=type;
    frame.dataset.grid=String(!!c.show_window_grid);
    frame.setAttribute("aria-orientation",type.startsWith("curtain")?"horizontal":"vertical");frame.title=t("position");
    frame.classList.toggle("moving",moving);this.paintWindow(this.draftAppearance?{...c,...this.draftAppearance}:c);
    q(".amount").hidden=c.show_percentage===false;
    q(".tilt").hidden=!(ready && (caps&128) && c.show_tilt!==false);
    q(".tilt").value=a.current_tilt_position??50;
    frame.style.setProperty("--tilt",String((a.current_tilt_position??50)/100));
    for(const btn of root.querySelectorAll("[data-preset]")){
      btn.disabled=!enabled || !permitsCoverCommand(c,h.states,"set_cover_position",c.invert_position?100-Number(btn.dataset.preset):Number(btn.dataset.preset));
      btn.setAttribute("aria-pressed",ready && this.current===+btn.dataset.preset);
    }
    const graphic=q(".shutter");graphic.tabIndex=enabled?0:-1;graphic.setAttribute("aria-disabled",!enabled);
    if(!enabled)this.drag=null;
    this.paint(this.drag?.value??this.current);
    const metrics = [];
    for (const [key,source] of [["sunEntity",watched[2]],["temperature",watched[3]],["illuminance",watched[4]]]) {
      if (!source) continue;
      const weather = source.entity_id.startsWith("weather."), sun = source.entity_id === "sun.sun";
      const value = weather ? source.attributes.temperature : sun ? source.attributes.elevation : source.state;
      const unit = weather ? source.attributes.temperature_unit : sun ? t("angleUnit") : source.attributes.unit_of_measurement;
      if(value==null || ["unknown","unavailable",""].includes(String(value)) || ["unknown","unavailable"].includes(source.state)) continue;
      metrics.push(t(key)+" "+value+(unit ? " "+unit : ""));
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
