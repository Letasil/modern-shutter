const puppeteer = require("puppeteer-core");
const mdi = require("@mdi/js");
const fs = require("node:fs");
(async()=>{
 const browser = await puppeteer.launch({executablePath:"/usr/bin/google-chrome",args:["--no-sandbox"]});
 try {
  const page = await browser.newPage();
  await page.setViewport({width:516,height:900,deviceScaleFactor:1.5});
  await page.setContent('<meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;font:16px Arial,sans-serif}#frame{padding:20px;background:linear-gradient(140deg,#d9eae2,#f0eddc);--primary-text-color:#19332c;--secondary-text-color:#4f665c;--card-background-color:#f5faf6;color:var(--primary-text-color)}#frame.dark{color-scheme:dark;background:linear-gradient(130deg,#1c3733,#131e27);--primary-text-color:#edf7f1;--secondary-text-color:#c1d6cb;--card-background-color:#243531;--msc-accent:#80c4a5}modern-shutter-editor{background:var(--card-background-color);padding:14px;border-radius:16px}</style><div id="frame"></div>');
  await page.evaluate(paths=>{
    customElements.define("ha-icon",class extends HTMLElement{
      static get observedAttributes(){return ["icon"]}
      constructor(){super();this.attachShadow({mode:"open"})}
      attributeChangedCallback(_,old,value){this.shadowRoot.innerHTML='<style>:host{display:inline-flex;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px)}</style><svg viewBox="0 0 24 24" fill="currentColor"><path d="'+paths[value]+'"/></svg>'}
    })
  },{"mdi:cog-outline":mdi.mdiCogOutline,"mdi:clock-outline":mdi.mdiClockOutline,"mdi:close":mdi.mdiClose,"mdi:window-shutter":mdi.mdiWindowShutter,"mdi:chevron-up":mdi.mdiChevronUp,"mdi:chevron-down":mdi.mdiChevronDown,"mdi:stop":mdi.mdiStop});
  await page.addScriptTag({path:"dist/modern-shutter.js"});
  await page.evaluate(()=>{
   const id="cover.wohnzimmer";
   const state=(entity_id,state,attributes={})=>({entity_id,state,attributes});
   const config={entity:id,name:"Wohnzimmer",icon:"mdi:window-shutter",temperature:"sensor.aussentemperatur",illuminance:"sensor.helligkeit"};
   const h={language:"de",user:{is_admin:true},states:Object.fromEntries([
     state(id,"open",{current_position:65,supported_features:15}),
     state(config.temperature,"23,5",{unit_of_measurement:"°C"}),state(config.illuminance,"8400",{unit_of_measurement:"lx"}),
     state("automation.modern_shutter_cover_wohnzimmer","on",{id:"msc_v1_wohnzimmer"})
   ].map(s=>[s.entity_id,s])),callApi:async()=>({variables:{msc_schema:1,msc_cover:id,msc_rules:{schema:1,enabled:true,openMode:"sun",openOffset:15,closeMode:"sun",closeOffset:-10,days:[0,1,2,3,4]}}})};
   window.card=document.createElement("modern-shutter");card.setConfig(config);card.hass=h;
   window.editor=card.constructor.getConfigElement();editor.setConfig(config);editor.hass=h;
   document.querySelector("#frame").append(card);
  });
  const folder="docs/screenshots";fs.mkdirSync(folder,{recursive:true});
  const frame=await page.$("#frame");
  for(const mode of ["light","dark"]){
    await page.evaluate(mode=>document.querySelector("#frame").classList.toggle("dark",mode==="dark"),mode);
    await frame.screenshot({path:folder+"/dashboard-"+mode+".png"});
  }
  await page.evaluate(()=>{document.querySelector("#frame").className="";card.shadowRoot.querySelector('[data-menu="schedule"]').click()});
  await page.waitForFunction(()=>card.shadowRoot.querySelector("modern-shutter-rule-form")?.shadowRoot.querySelector(".days"));
  const dialog=await page.evaluateHandle(()=>card.shadowRoot.querySelector("dialog"));
  await dialog.asElement().screenshot({path:folder+"/automation.png"});
  await page.evaluate(()=>card.shadowRoot.querySelector("dialog").close());
  await page.evaluate(()=>document.querySelector("#frame").replaceChildren(editor));
  await frame.screenshot({path:folder+"/editor.png"});
  await page.evaluate(()=>{
    const frame=document.querySelector("#frame");
    const preview=document.createElement("modern-shutter");
    const hass={states:{},language:"de",user:{is_admin:true}};
    preview.setConfig(preview.constructor.getStubConfig(hass));preview.hass=hass;
    frame.style.cssText="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:12px";
    frame.replaceChildren(card,preview);
  });
  await frame.screenshot({path:folder+"/columns-preview.png"});
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
