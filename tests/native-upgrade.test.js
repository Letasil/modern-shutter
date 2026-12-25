import test from "node:test";
import assert from "node:assert/strict";
import {compile} from "../src/daily-automation.js";
import {normalizeRules} from "../src/daily-model.js";
import {nativePolicy,protectNative} from "../src/native-storage.js";
import {upgradeNative,upgradeOnce} from "../src/native-upgrade.js";

const t=k=>k, version="3.1.0";
function fixture(names){
  const configs={},states={},registry=[],posts=[],helpers=[];
  for(const name of names){
    const cover="cover."+name,id="msc_v1_"+name,entity="automation.renamed_"+name;
    const rules=normalizeRules({enabled:true,shade:true,tempEntity:"sensor."+name,azEntity:"sun.sun",
      target:38+registry.length,shadeExit:"position",exitPosition:93,openMode:"time",openTime:"06:28",
      holidayEntity:"binary_sensor.work",holidayInvert:true,holidayPolicy:"custom",
      week:[{openTime:"08:11"},{previous:true}],appearance:{rollo_color:"sage",presets:[{position:19}]},
      extension:{untouched:[1,null,"custom"]}});
    const config=nativePolicy(cover,rules,compile(cover,rules,t),t);
    config.id=id;
    config.alias="Personal "+name;
    config.description="My notes";
    config.trace={stored_traces:11};
    config.variables.extra={preserve:true};
    config.variables.msc_shading_version=1;
    // Simulate an outdated generated shade trigger.
    config.triggers.find(tr=>tr.id==="shade").value_template="{{ false }}";
    protectNative(config,cover,"binary_sensor."+name);
    configs[id]=config;
    registry.push({platform:"automation",unique_id:id,entity_id:entity});
    states[entity]={state:"on",attributes:{id,current:0}};
  }
  const hass={states,user:{is_admin:true},connection:{},
    async callApi(method,path,body){
      const id=path.split("/").pop();
      if(path.startsWith("states/"))return structuredClone(states[id]);
      if(method==="POST"){posts.push(id);configs[id]=structuredClone(body);}
      return structuredClone(configs[id]);
    },
    async callWS(msg){
      if(msg.type==="config/entity_registry/list")return registry;
      if(msg.type==="input_boolean/list")return helpers;
      if(msg.type==="input_boolean/create"){
        const item={id:"msc_shade_"+msg.name.split(" ").at(-1),name:msg.name};
        helpers.push(item);return item;
      }
      if(msg.type==="config/entity_registry/get")return {platform:"input_boolean",unique_id:msg.entity_id.split(".")[1]};
      throw Error(msg.type);
    }};
  return {hass,configs,states,registry,posts,helpers};
}

test("all registered and state-only covers upgrade once with every stored setting intact",async()=>{
  const {hass,configs,states,registry,posts,helpers}=fixture(["office","east","west"]);
  delete states["automation.renamed_east"];
  configs.msc_v1_east.initial_state=false;
  registry.pop();
  registry.push({platform:"automation",unique_id:"other",entity_id:"automation.other"});
  const before=structuredClone(configs);
  const a=upgradeOnce(hass,t,version);
  assert.equal(upgradeOnce(hass,t,version),a);
  assert.deepEqual((await a).failed,[]);
  assert.deepEqual(posts.sort(),Object.keys(before).sort());
  for(const [id,original] of Object.entries(before)){
    const after=structuredClone(configs[id]);
    assert.equal(after.variables.msc_generator_version,version);
    assert.equal(after.variables.msc_shading_version,2);
    assert.notEqual(after.triggers.find(tr=>tr.id==="shade").value_template,"{{ false }}");
    for(const key of ["triggers","conditions","actions"])delete original[key];
    for(const key of ["msc_generator_version","msc_shading_version"])delete after.variables[key];
    delete original.variables.msc_shading_version;
    for(const [key,value] of Object.entries(original))assert.deepEqual(after[key],value);
  }
  assert.equal(helpers.length,3);
  assert.deepEqual(await upgradeNative(hass,t,"3.2.0"),{updated:[],failed:[]});
  assert.deepEqual(await upgradeNative(hass,t,version),{updated:[],failed:[]});
  assert.equal(posts.length,3);
});
test("conflicts, busy automation, wrong owner, future schema and failed saves are isolated",async()=>{
  const {hass,configs,states,posts}=fixture(["busy","disabled","foreign","schema","newer","race","fail","manual","ok"]);
  states["automation.renamed_busy"].attributes.current=1;
  states["automation.renamed_disabled"].state="off";
  configs.msc_v1_foreign.variables.msc_cover="cover.other";
  configs.msc_v1_schema.variables.msc_schema=2;
  configs.msc_v1_newer.variables.msc_generator_version="3.10.0";
  configs.msc_v1_manual.actions.push({action:"light.turn_on"});
  const call=hass.callApi;
  let reads=0;
  hass.callApi=async(method,path,body)=>{
    if(path.endsWith("_race") && ++reads===2)configs.msc_v1_race.variables.msc_rules.target=23;
    if(path.endsWith("_fail") && method==="POST")throw Error("offline");
    return call(method,path,body);
  };
  const report=await upgradeNative(hass,t,version);
  assert.deepEqual(posts,["msc_v1_disabled","msc_v1_ok"]);
  assert.equal(configs.msc_v1_disabled.initial_state,false);
  assert.equal(report.failed.length,6);
  assert.equal(configs.msc_v1_race.variables.msc_rules.target,23);
});
test("non-admin sessions never scan or modify anything",async()=>{
  const {hass,posts}=fixture(["office"]);
  hass.user.is_admin=false;
  hass.callWS=()=>assert.fail();
  assert.equal(upgradeOnce(hass,t,version),undefined);
  assert.deepEqual(await upgradeNative(hass,t,version),{updated:[],failed:[]});
  assert.equal(posts.length,0);
});
test("an isolated manual change to the 3.0.6 template is preserved",async()=>{
  const {hass,configs,posts}=fixture(["office"]);
  configs.msc_v1_office.variables.msc_shading_version=2;
  const before=structuredClone(configs);
  assert.deepEqual((await upgradeNative(hass,t,version)).failed,["cover.office"]);
  assert.deepEqual(configs,before);
  assert.deepEqual(posts,[]);
});
test("nine switches stay off and one stays on across a ten-cover migration",async()=>{
  const names=Array.from({length:10},(_,i)=>"room_"+i);
  const {hass,states,configs,posts}=fixture(names);
  const before=structuredClone(configs);
  for(const name of names)states["automation.renamed_"+name].state=name==="room_3"?"on":"off";
  const report=await upgradeNative(hass,t,version);
  assert.deepEqual(report.failed,[]);
  assert.equal(posts.length,10);
  for(const id of posts){
    assert.deepEqual(configs[id].variables.msc_rules,before[id].variables.msc_rules);
    assert.equal(configs[id].initial_state,id==="msc_v1_room_3");
  }
});
