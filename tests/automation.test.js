import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import {compile} from "../src/automation.js";
import {defaults, ensureShadeMarker, normalizeRules} from "../src/model.js";

const build = (data = {}) => compile("cover.office", {enabled:true,...data}, key=>key);
for (const side of ["open","close"]) {
  for (const mode of ["off","sun","reverseSun","angle","time","lux","hybrid"]) {
    test(side+" / "+mode, () => {
      const a = build({[side+"Mode"]:mode,[side+"Sensor"]:"sensor.light",[side+"Offset"]:-120});
      const triggers = a.triggers.filter(t=>t.id===side);
      assert.equal(triggers.length,mode==="off"?0:mode==="hybrid"?2:1);
      if (mode === "sun" || mode === "reverseSun") {
        assert.equal(triggers[0].offset,-7200);
        assert.equal(triggers[0].event,(side==="open") === (mode==="sun") ? "sunrise":"sunset");
      }
      const choice = a.actions[0].choose?.find(c=>c.sequence[0].action === "cover."+side+"_cover");
      if (mode !== "off") assert.deepEqual(choice.sequence[0].target,{entity_id:"cover.office"});
      if (mode === "hybrid") {
        assert.match(choice.conditions,/strftime/);
        assert.match(choice.conditions,/ and .*elevation/);
        assert.deepEqual(triggers.map(t=>t.trigger),["time","template"]);
      }
    });
  }
}
test("day, presence, vacation, holiday and manual gates",()=>{
  const a=build({days:[1,4],holiday:true,holidayEntity:"binary_sensor.holiday",vacation:"input_boolean.vacation",presence:"away",person:"group.family",pause:"midnight"});
  const cond=a.conditions[0].value_template;
  assert.ok(cond.includes("[1,4]") && cond.includes("binary_sensor.holiday"));
  assert.doesNotMatch(JSON.stringify(a),/input_boolean.vacation|group.family|context.user_id/);
});
test("shading uses three strict thresholds and an explicit position",()=>{
  const a=build({shade:true,tempEntity:"weather.home",luxEntity:"sensor.light"});
  const expr=a.triggers.find(t=>t.id==="shade").value_template;
  for(const token of ["temperature_unit","°F","elevation","sensor.light","is_number"]) assert.ok(expr.includes(token));
  assert.equal(expr.split(" > ").length-1,3);
  assert.equal(a.actions[0].choose.at(-1).sequence[0].data.position,70);
});
test("the shared weather entity is used unless a temperature sensor is selected",()=>{
  const forecast=build({shade:true,shadeMode:"legacy",appearance:{weather_entity:"weather.home"},luxEntity:"sensor.light"});
  const forecastExpr=forecast.triggers.find(t=>t.id==="shade").value_template;
  assert.ok(forecastExpr.includes("state_attr('weather.home','temperature')"));
  const sensor=build({shade:true,shadeMode:"legacy",tempEntity:"sensor.outdoor",appearance:{weather_entity:"weather.home"},luxEntity:"sensor.light"});
  const sensorExpr=sensor.triggers.find(t=>t.id==="shade").value_template;
  assert.ok(sensorExpr.includes("states('sensor.outdoor')"));
  assert.ok(!sensorExpr.includes("weather.home"));
});
test("helpers, empty weekdays and disabled schedules",()=>{
  const a=build({openMode:"hybrid",days:[],openClock:"input_datetime.clock",openAngleHelper:"input_number.angle"});
  assert.equal(a.triggers[0].at,"input_datetime.clock");
  assert.match(a.triggers[1].value_template,/input_number.angle/);
  assert.match(a.conditions[0].value_template,/weekday\(\) in \[\]/);
  const off=build({...defaults,pause:"0"});
  assert.equal(off.initial_state,false);
  assert.equal(off.triggers[0].id,"idle");
});
test("invalid data is rejected before any write",()=>{
  for (const opts of [{schema:2},{openMode:"sun",openOffset:121},{closeMode:"time",closeTime:"25:99"},
    {openMode:"angle",openAngle:-13},{openMode:"lux",openSensor:"sensor.bad' %}"},
    {days:[7]},{shade:true,tempEntity:"weather.home",luxEntity:"sensor.lux",target:101}]) assert.throws(()=>build(opts));
});
test("distribution, manifest, translations and repeat registration",()=>{
  const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
  const pkg=JSON.parse(read("package.json")), hacs=JSON.parse(read("hacs.json"));
  const js=read("dist/"+hacs.filename);
  assert.equal(hacs.name,"Modern Shutter "+pkg.version);
  assert.ok(js.includes("v"+pkg.version+" | MIT"));
  const registered=new Map();
  const ctx=vm.createContext({HTMLElement:class {},navigator:{language:"de"},window:{},
    customElements:{get:k=>registered.get(k),define:(k,v)=>{assert.ok(!registered.has(k));registered.set(k,v);}}});
  vm.runInContext(js,ctx);vm.runInContext(js,ctx);
  assert.equal(registered.size,3);
  assert.equal(ctx.window.customCards.length,1);
  const en=JSON.parse(read("translations/en.json")),de=JSON.parse(read("translations/de.json"));
  assert.deepEqual(Object.keys(en).sort(),Object.keys(de).sort());
});

const azimuth = {shade:true,shadeMode:"azimuth",tempEntity:"sensor.outdoor",shadeExit:"position"};
test("new and previously deployed shading policies keep their respective defaults",()=>{
  assert.equal(normalizeRules().shadeMode,"azimuth");
  assert.equal(normalizeRules({shade:true}).shadeMode,"legacy");
  assert.equal(normalizeRules(azimuth).shadeMode,"azimuth");
});
test("azimuth start ignores lux and elevation and marks only after sending the cover command",()=>{
  const policy = build(azimuth);
  const start = policy.triggers.find(t=>t.id==="shade").value_template;
  assert.match(start,/azimuth/); assert.doesNotMatch(start,/lux|elevation/);
  const sequence = policy.actions[0].choose.find(c=>c.conditions.includes("trigger.id == 'shade'")).sequence;
  assert.deepEqual(sequence.slice(0,2).map(s=>s.action),["cover.set_cover_position","input_boolean.turn_on"]);
  const end = policy.actions[0].choose.find(c=>c.conditions.includes("trigger.id == 'shade_end'"));
  assert.match(end.conditions,/is_state\('input_boolean.msc_shade_office','on'\)/);
  assert.equal(end.sequence[0].then[0].data.position,100);
});
test("hold needs no state helper or exit trigger",()=>{
  const policy = build({...azimuth,shadeExit:"hold"});
  assert.ok(!JSON.stringify(policy).includes("input_boolean.msc_shade_office"));
  assert.ok(!policy.triggers.some(t=>t.id==="shade_end"));
});
test("invalid azimuth and target values",()=>{
  for (const bad of [{azStart:0,azEnd:360},{azStart:45,azEnd:45},{azStart:-1},{azEnd:361},
    {shadeExit:"return"},{target:1.5},{exitPosition:101},{exitPosition:0.5}]) assert.throws(()=>build({...azimuth,...bad}));
});
test("scheduled movements cancel pending return",()=>{
  const policy=build({...azimuth,openMode:"time"});
  assert.ok(!policy.triggers.some(t=>["manual","motion"].includes(t.id)));
  const scheduled=policy.actions[0].choose.find(c=>c.sequence[0].action==="cover.open_cover");
  assert.equal(scheduled.sequence[1].action,"input_boolean.turn_off");
});
test("marker creation is idempotent and refuses occupied entity IDs",async()=>{
  const key="msc_shade_office", id="input_boolean."+key, items=[], calls=[];
  const hass={states:{},callWS:async request=>{
    calls.push(request.type);
    if(request.type==="input_boolean/list")return items;
    if(request.type==="config/entity_registry/get")return {platform:"input_boolean",unique_id:key};
    items.push({id:key,name:request.name});return items[0];
  }};
  await ensureShadeMarker(hass,"cover.office",k=>k);
  await ensureShadeMarker(hass,"cover.office",k=>k);
  assert.equal(calls.filter(c=>c==="input_boolean/create").length,1);
  items.length=0;hass.states[id]={state:"on"};
  await assert.rejects(ensureShadeMarker(hass,"cover.office",k=>k),/markerConflict/);
});
for(const side of ["open","close"]) {
  for(const mode of ["solar","timeSolar"]) {
    for(const axes of ["az","el","both"]) {
      test([side,mode,axes].join(" / "),()=>{
        const a=build({[side+"Mode"]:mode,[side+"Axes"]:axes});
        const list=a.triggers.filter(tr=>tr.id===side);
        const expr=list.find(tr=>tr.trigger==="template").value_template;
        assert.equal(expr.includes("azimuth"),axes!=="el");
        assert.equal(expr.includes("elevation"),axes!=="az");
        assert.equal(list.some(tr=>tr.trigger==="time"),mode==="timeSolar");
        assert.match(expr,/has_value\('sun.sun'\)/);
      });
    }
  }
}
test("elevation bounds are strict in configuration and inclusive in operation",()=>{
  const rule={shade:true,shadeMode:"azimuth",axes:"el",tempEntity:"sensor.outdoor"};
  for(const values of [{elStart:15,elEnd:15},{elStart:45,elEnd:15},{elStart:-91},{elEnd:91}])assert.throws(()=>build({...rule,...values}));
  assert.doesNotThrow(()=>build({...rule,elStart:-90,elEnd:90,azStart:0,azEnd:0}));
});

test("independent shading compiles every nonempty subset of three optional inputs",()=>{
  for(let mask=0;mask<8;mask++){
    const a=build({shade:true,shadeMode:"independent",shadeExit:"position",
      azEntity:mask&1?"sensor.az":"",elEntity:mask&2?"sensor.el":"",tempEntity:mask&4?"sensor.temp":""});
    const expr=a.triggers.filter(x=>x.id==="shade").map(x=>x.value_template).join(" ");
    for(const [i,name] of ["sensor.az","sensor.el","sensor.temp"].entries())assert.equal(expr.includes(name),!!(mask&(1<<i)));
    if(!mask)assert.equal(expr,"");
    const end=a.actions[0].choose.find(x=>x.conditions.includes("shade_end"));
    assert.equal(end.sequence[1].action,"input_boolean.turn_off");
  }
});
test("custom weekday holiday has separate trips and a shading gate",()=>{
  const a=build({holiday:true,holidayEntity:"binary_sensor.holiday",holidayPolicy:"custom",holidayShade:false,shade:true,shadeMode:"independent",azEntity:"sun.sun",pause:"47"});
  assert.deepEqual(a.triggers.filter(x=>x.id.endsWith("_holiday")).map(x=>x.at),["21:00:00","09:00:00"]);
  assert.match(a.actions[0].choose.find(x=>x.conditions.includes("== 'shade'")).conditions,/weekday\(\) < 5/);
  assert.throws(()=>build({shade:true,shadeMode:"independent",tempEntity:"sensor.t",tempStart:30,tempEnd:20}));
});
