import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import {compile,dayTimes} from "../src/daily-automation.js";
import {normalizeRules} from "../src/daily-model.js";
const build=rules=>compile("cover.test",rules,k=>k);
test("shading combines the selected sources and ends on azimuth exit or sunset",()=>{
  for(let mask=0;mask<8;mask++){
    const plan=build({shade:true,azEntity:mask&1?"sensor.az":"",elEntity:mask&2?"sensor.el":"",tempEntity:mask&4?"sensor.temp":""});
    assert.equal(plan.triggers.length,mask?5:0);
    if(!mask)continue;
    const when=plan.triggers[0].value_template;
    for(const [i,name] of ["sensor.az","sensor.el","sensor.temp"].entries())assert.equal(when.includes(name),!!(mask&(1<<i)));
    assert.match(when,/is_state\('sun.sun','above_horizon'\)/);
    assert.equal(new Set(plan.triggers.map(tr=>tr.id)).size,plan.triggers.length);
    assert.doesNotMatch(when,/not is_number/);
    const end=plan.triggers.find(t=>t.id==="shade_end").value_template;
    assert.ok(end.includes("below_horizon"));
    assert.equal(end.includes("sensor.az"),!!(mask&1));
    assert.doesNotMatch(end,/sensor.temp|sensor.el/);
    for(const id of ["shade","shade_end"]){
      assert.deepEqual(plan.choices[id].ids,[id,"shade_startup","shade_reload","shade_enabled"]);
      assert.equal(plan.choices[id].when,"{{ ("+plan.triggers.find(t=>t.id===id).value_template.slice(3,-3)+") }}");
    }
    assert.equal(plan.choices.shade_end.service,null);
  }
  assert.equal(build({shade:true,tempEntity:"sensor.t",shadeExit:"position"}).choices.shade_end.service,"set_cover_position");
});
test("one shared weather entity feeds shading; a selected sensor takes precedence",()=>{
  const legacy=normalizeRules({shade:true,tempEntity:"weather.home"});
  assert.equal(legacy.tempEntity,undefined);
  assert.equal(legacy.appearance.weather_entity,"weather.home");
  const shared=build({shade:true,appearance:{weather_entity:"weather.home"}});
  const weatherExpr=shared.triggers.find(t=>t.id==="shade").value_template;
  assert.ok(weatherExpr.includes("state_attr('weather.home','temperature')"));
  assert.ok(weatherExpr.includes("temperature_unit"));
  const sensor=build({shade:true,tempEntity:"sensor.outdoor",appearance:{weather_entity:"weather.home"}});
  const sensorExpr=sensor.triggers.find(t=>t.id==="shade").value_template;
  assert.ok(sensorExpr.includes("states('sensor.outdoor')"));
  assert.ok(!sensorExpr.includes("weather.home"));
});
test("daily inheritance, Monday boundary, time windows and arbitrary times",()=>{
  const week=[{previous:true,openTime:"06:30",openEnd:"08:12"},{previous:true},{previous:true},{openTime:"09:00",openEnd:"12:00"}];
  const r=normalizeRules({enabled:true,openMode:"timeSolar",week});
  assert.equal(dayTimes(r,0).openTime,"06:30");
  const plan=build(r);
  for(const [day,start,end] of [[0,"06:30","08:12"],[1,"06:30","08:12"],[2,"06:30","08:12"],[3,"09:00","12:00"],[4,"07:00","23:59"]]){
    assert.equal(plan.triggers.find(t=>t.id==="open_"+day).at,start+":00");
    assert.ok(plan.choices["open_"+day].when.includes(end));
  }
  assert.throws(()=>build({...r,week:[{openTime:"17:00",openEnd:"16:00"}]}));
});
test("schedule and shading run separately, without manual pause or foreign helper",()=>{
  for(const enabled of [false,true])for(const shade of [false,true]){
    const p=build({enabled,shade,openMode:"time",tempEntity:"sensor.t"});
    assert.equal(Boolean(p.choices.open_0),enabled);assert.equal(Boolean(p.choices.shade),shade);
    assert.doesNotMatch(JSON.stringify(p),/input_boolean\.msc(?!_shade_test)|call_service|manual|delay/);
  }
});
test("a configured holiday sensor activates the rule, supporting off as holiday",()=>{
  for(const invert of [true,false]){
    const p=build({enabled:true,openMode:"time",holidayEntity:"binary_sensor.workday",holidayInvert:invert,holidayPolicy:"custom"});
    assert.ok(p.choices.open_holiday.when.includes("'"+(invert?"off":"on")+"'"));
  }
  assert.equal(build({enabled:true,holidayPolicy:"custom",openMode:"time"}).choices.open_holiday,undefined);
});
test("all nine local catalogs and isolated custom elements",()=>{
  const catalogs=["de","en","ar","tr","es","fr","pl","nl","ru"].map(lang=>JSON.parse(readFileSync(new URL("../translations/"+lang+".json",import.meta.url))));
  for(const c of catalogs){assert.deepEqual(Object.keys(c).sort(),Object.keys(catalogs[0]).sort());assert.ok(c.combined && c.guardSave && c.burgundy);}
  const elements=new Map(),window={};
  const source=readFileSync(new URL("../dist/modern-shutter.js",import.meta.url),"utf8");
  const ctx=vm.createContext({customElements:{get:k=>elements.get(k),define:(k,v)=>{assert.ok(!elements.has(k));elements.set(k,v)}},window,HTMLElement:class{},navigator:{language:"de"}});
  vm.runInContext(source,ctx);vm.runInContext(source,ctx);
  assert.equal(elements.size,3);assert.equal(window.customCards.length,1);assert.equal(window.customCards[0].type,"modern-shutter");
  assert.doesNotMatch(source,/modern[-_]shutter[-_]lab|Modern Shutter Lab/i);
});
test("range thumbs stop at their neighbour and update the blue track endpoints",()=>{
  class Element{
    constructor(){this.children=[];this.style={setProperty:(name,value)=>this.style[name]=value};}
    append(...elements){this.children.push(...elements);}
    setAttribute(k,v){this[k]=v;}
    get valueAsNumber(){return Number(this.value);}
  }
  const code=readFileSync(new URL("../editor/form.js",import.meta.url),"utf8").split("class ShutterRules")[0];
  const ctx=vm.createContext({document:{createElement:()=>new Element()}});
  vm.runInContext(code,ctx);
  const parent=new Element(),r={azStart:180,azEnd:240};
  ctx.rangePair(parent,r,"","az",k=>k);
  const track=parent.children[0].children[1],[low,high]=track.children;
  low.value=290;low.oninput();assert.equal(r.azStart,239.9);
  high.value=120;high.oninput();assert.equal(r.azEnd,240);
  assert.ok(parseFloat(track.style["--hi"])>parseFloat(track.style["--lo"]));
});
test("day tooltips and translated selections are present in every language",()=>{
  for(const lang of ["de","en","ar","tr","es","fr","pl","nl","ru"]){
    const c=JSON.parse(readFileSync(new URL("../translations/"+lang+".json",import.meta.url)));
    for(let i=0;i<7;i++)assert.ok(c["weekdayLong"+i]);
    for(const key of ["show_buttons","windowStart","windowEnd","previous","holidayInvert","combined","inherit","guardSave"])assert.ok(c[key]);
  }
});
test("weekday modes stay independent and can inherit from the preceding day",()=>{
  const plan=build({enabled:true,week:[{openMode:"time",openTime:"06:30"},{openMode:"off",closeMode:"time",closeTime:"22:00"},{previous:true}]});
  assert.ok(plan.choices.open_0);assert.equal(plan.choices.open_1,undefined);
  assert.equal(plan.triggers.find(t=>t.id==="close_2").at,"22:00:00");assert.equal(plan.choices.close_3,undefined);
});
test("four independently switchable favourite positions",async()=>{
  const {presetSlots}=await import("../src/daily-model.js");
  assert.deepEqual(presetSlots({}).map(s=>s.position),[0,10,50,100]);
  const slots=presetSlots({presets:[{position:12,label:"A"},{position:88,enabled:false}]});
  assert.deepEqual(slots.filter(s=>s.enabled).map(s=>s.position),[12]);assert.equal(slots[1].position,88);
});
test("clock and settings share the card header with the cover icon",()=>{
  const js=readFileSync(new URL("../dist/modern-shutter.js",import.meta.url),"utf8");
  const header=js.match(/<main><header>([\s\S]*?)<\/header>/)[1];
  assert.ok(header.includes('class="icon-reading"'));assert.ok(header.includes('class="menu-tools"'));
  assert.ok(header.includes('clock-outline') && header.includes('cog-outline'));
});
test("weather reads the selected live state even when a forecast exists",()=>{
  const code=readFileSync(new URL("../src/appearance.js",import.meta.url),"utf8"),ctx=vm.createContext({});
  vm.runInContext(code,ctx);
  const c={window_background:"weather",weather_entity:"weather.b"},h={states:{
    "weather.a":{state:"snowy"},"weather.b":{state:"sunny",attributes:{forecast:[{condition:"rainy"}]}}}};
  const fixed=scene=>ctx.backgroundSource({window_background:scene},h,"rainy");


  assert.equal(ctx.backgroundSource(c,h),fixed("sunny"));
  assert.equal(new Set(["forest","lake","waterfall","desert","sunrise"].map(fixed)).size,5);
  h.states["weather.b"].state="clear-night";assert.equal(ctx.backgroundSource(c,h),fixed("night"));
  h.states["weather.b"].state="unavailable";assert.equal(ctx.backgroundSource(c,h),"");
  assert.equal(fixed("customImage"),"");
});
