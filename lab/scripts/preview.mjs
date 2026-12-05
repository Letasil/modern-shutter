import {readFileSync,writeFileSync} from "node:fs";
const production=process.argv.includes("--production");
const tag=production?"modern-shutter":"modern-shutter-lab";
const js=readFileSync(production?"../dist/modern-shutter.js":"dist/modern-shutter-lab.js","utf8");
const {title}=JSON.parse(readFileSync("translations/de.json"));
writeFileSync(production?"../dist/vorschau.html":"dist/vorschau.html",`<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<style>html{color-scheme:dark;background:#161b20;color:#e4e6eb;font:16px system-ui}body{margin:0;padding:clamp(8px,3vw,20px);min-height:80vh}${tag}{display:block;width:min(100%,340px);margin:auto;--card-background-color:#22282c;--primary-text-color:#edf0f4;--secondary-text-color:#b4bdc5;--primary-color:#16a5db}ha-icon{display:inline-grid;place-items:center}</style>
<script>${js.replace(/<\/script/gi,"<\\/script")}</script><${tag} preview></${tag}><script>
customElements.define("ha-icon",class extends HTMLElement{
 static get observedAttributes(){return ["icon"]}
 attributeChangedCallback(){this.textContent=({"mdi:window-shutter":"▤","mdi:chevron-up":"⌃","mdi:chevron-down":"⌄","mdi:clock-outline":"◷","mdi:cog-outline":"⚙","mdi:stop":"■","mdi:close":"×"})[this.getAttribute("icon")]||"▤"}
});
const card=document.querySelector("${tag}"),id="cover.demo";
const samplestate=(entity_id,state,attributes={})=>({entity_id,state,attributes});
const h={language:navigator.language,locale:{language:navigator.language},user:{is_admin:true},themes:{darkMode:true},states:{
 [id]:samplestate(id,"open",{friendly_name:"${production?"Modern Shutter":"Modern Shutter Lab"}",current_position:65,supported_features:15}),
 "sensor.azimuth":samplestate("sensor.azimuth","200"),"sensor.elevation":samplestate("sensor.elevation","25"),
 "sensor.temperature":samplestate("sensor.temperature","28"),"binary_sensor.workday":samplestate("binary_sensor.workday","on"),
 "weather.demo":samplestate("weather.demo","rainy",{supported_features:2}),
 "sun.sun":samplestate("sun.sun","above_horizon",{azimuth:200,elevation:25})}};
let rules={shade:true,shadeMode:"combined",azEntity:"sensor.azimuth",elEntity:"sensor.elevation",tempEntity:"sensor.temperature",enabled:true,days:[0,1,2,3,4],openMode:"timeSolar"},revision=0;
const helpers=[];
h.callWS=async m=>{
 if(m.type==="input_boolean/list")return helpers;
 if(m.type==="input_boolean/create"){const item={id:"msc_shade_demo",name:m.name};helpers.push(item);return item}
 if(m.type==="config/entity_registry/get")return {platform:"input_boolean",unique_id:"msc_shade_demo"};
 if(m.type.endsWith("/save")){rules=structuredClone(m.rules);revision++}return m.type.endsWith("/appearance")?{appearance:rules.appearance||{},active:rules.shade||rules.enabled}:{rules:structuredClone(rules),revision}};
let nativeConfig={variables:{msc_schema:1,msc_cover:id,msc_rules:{schema:1,...rules,week:Array.from({length:7},()=>({}))}},initial_state:true};
h.callApi=async(method,path,value)=>{if(method==="POST")nativeConfig=structuredClone(value);return structuredClone(nativeConfig)};
h.callService=async(domain,svc,data)=>{const a=h.states[id].attributes,p=data.position??({open_cover:100,close_cover:0})[svc]??a.current_position;h.states[id]=samplestate(id,p?"open":"closed",{...a,current_position:p});card.hass=h};
card.setConfig({entity:id,...(${production} ? {} : {lab_id:"preview"}),show_presets:true,window_background:"weather",weather_entity:"weather.demo"});card.hass=h;
</script></html>`);
