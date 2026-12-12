const puppeteer = require("puppeteer-core");
const mdi = require("@mdi/js");
const fs = require("node:fs");
(async()=>{
 const browser = await puppeteer.launch({executablePath:process.env.CHROME_BIN || "/usr/bin/google-chrome",args:["--no-sandbox"]});
 try {
  const page = await browser.newPage();
  await page.setViewport({width:516,height:900,deviceScaleFactor:1.5});
  await page.setContent('<meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;font:16px Arial,sans-serif}#frame{padding:20px;background:linear-gradient(140deg,#dce2ed,#eeeef3);--primary-text-color:#252b35;--secondary-text-color:#4f665c;--card-background-color:#f5f7fb;color:var(--primary-text-color)}#frame.dark{color-scheme:dark;background:linear-gradient(130deg,#252d39,#131e27);--primary-text-color:#edf7f1;--secondary-text-color:#c1d6cb;--card-background-color:#1c2128;--msc-accent:#89b7eb}modern-shutter-editor{background:var(--card-background-color);padding:14px;border-radius:16px}</style><div id="frame"></div>');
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
  await page.setViewport({width:1280,height:640,deviceScaleFactor:1});
  await page.evaluate(()=>{
    document.body.style.margin="0";
    const frame=document.querySelector("#frame");
    frame.style.cssText="box-sizing:border-box;width:1280px;height:640px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:center;align-items:center;padding:24px 80px;gap:40px";
    frame.className="dark";
    const second=document.createElement("modern-shutter");
    const id="cover.jalousie",sensor="binary_sensor.fenster";
    second.setConfig({entity:id,name:"Jalousie",icon:"mdi:window-shutter",window_sensor:sensor,show_presets:true,cover_type:"venetian"});
    second.hass={language:"de",states:{[id]:{entity_id:id,state:"open",attributes:{current_position:35,current_tilt_position:70,supported_features:143}},[sensor]:{entity_id:sensor,state:"on",attributes:{}}}};
    frame.replaceChildren(card,second);
    for(const element of [card,second]){
      const rect=element.getBoundingClientRect();
      if(rect.top<0||rect.bottom>640)throw Error("Preview crop");
    }
  });
  const preview=folder+"/github-preview.png";
  await page.screenshot({path:preview});
  const previewPage=await browser.newPage();
  await previewPage.setViewport({width:390,height:844,deviceScaleFactor:1,isMobile:true,hasTouch:true});
  if(process.env.MSC_WEATHER_ASSETS){
    await previewPage.setRequestInterception(true);
    previewPage.on("request",request=>{
      const url=new URL(request.url());
      const photo=require("node:path").basename(url.pathname);
      if(url.hostname==="images.unsplash.com" && /^photo-[a-z0-9-]+$/.test(photo)){
        return request.respond({contentType:"image/jpeg",body:fs.readFileSync(require("node:path").join(process.env.MSC_WEATHER_ASSETS,photo))});
      }
      return request.continue();
    });
  }
  const fixture=fs.readFileSync("dist/vorschau.html","utf8");
  await previewPage.setContent(fixture,{waitUntil:"domcontentloaded"});
  await previewPage.waitForFunction(()=>document.querySelector("modern-shutter")?.shadowRoot.querySelector('.pane[data-effect="rainy"]'));
  const demo=await previewPage.$("modern-shutter");
  await demo.screenshot({path:folder+"/card-preview.png"});
  for(const [weather,duration,count] of [["rainy",50,13],["snowy",100,26]]){
    await previewPage.evaluate(weather=>{
      h.states["weather.demo"]={...h.states["weather.demo"],state:weather};
      card.hass=h;
    },weather);
    await previewPage.waitForFunction(()=>{
      const photo=card.shadowRoot.querySelector(".backdrop-image");
      return !photo.hidden && photo.complete && photo.naturalWidth>0;
    });
    const frames=fs.mkdtempSync(require("node:path").join(require("node:os").tmpdir(),"msc-weather-"));
    try {
      for(let i=0;i<count;i++){
        await previewPage.evaluate(ms=>{
          for(const animation of card.shadowRoot.getAnimations({subtree:true})){
            animation.pause();
            animation.currentTime=ms;
          }
        },i*duration);
        await demo.screenshot({path:frames+"/"+String(i).padStart(2,"0")+".png"});
      }
      require("node:child_process").execFileSync("python3",["-c",
        `from PIL import Image
import glob, sys
frames = [Image.open(path).convert("RGB") for path in sorted(glob.glob(sys.argv[1] + "/*.png"))]
width, height = frames[0].size
montage = Image.new("RGB", (width, height * len(frames)))
for index, frame in enumerate(frames):
    montage.paste(frame, (0, index * height))
palette = montage.quantize(colors=256)
indexed = [frame.quantize(palette=palette, dither=Image.Dither.NONE) for frame in frames]
indexed[0].save(sys.argv[2], save_all=True, append_images=indexed[1:], duration=int(sys.argv[3]), loop=0)
assert Image.open(sys.argv[2]).n_frames == len(frames)`,
        frames,folder+"/weather-"+weather+".gif",String(duration)]);
    } finally {fs.rmSync(frames,{recursive:true});}
  }
  const data=fs.readFileSync(preview);
  if(data.length>=1000000||data.readUInt32BE(16)!==1280||data.readUInt32BE(20)!==640)throw Error("Preview dimensions or size");
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
