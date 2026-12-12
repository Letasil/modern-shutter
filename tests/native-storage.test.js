import test from "node:test";
import assert from "node:assert/strict";
import {normalizeRules} from "../src/daily-model.js";
import {compile,dayTimes} from "../src/daily-automation.js";
import {displayedRules,nativePolicy,readNative,ruleSignature,saveNative} from "../src/native-storage.js";

const cover="cover.office",t=k=>k;
test("appearance edits preserve unshaded legacy automation conditions and triggers",async()=>{
  let original={variables:{msc_schema:1,msc_cover:cover,msc_rules:{schema:1,enabled:true,shade:false,shadeMode:"independent"}},triggers:[{trigger:"time",at:"08:00"}],actions:[{stop:"old"}]};
  const hass={callApi:async(method,path,body)=>{
    assert.equal(path,"config/automation/config/msc_v1_office");
    if(method==="POST")original=structuredClone(body);
    return structuredClone(original);
  }};
  const rules=normalizeRules(displayedRules(original));
  const panel={cover,t,hass,rules,original:structuredClone(original),initialRules:ruleSignature(rules)};
  Object.assign(rules.week[0],dayTimes(rules,0));
  rules.appearance={rollo_color:"sage"};
  await saveNative(panel);
  assert.deepEqual(original.actions,[{stop:"old"}]);
  assert.equal(original.variables.msc_rules.shadeMode,"independent");
  assert.equal(original.variables.msc_rules.appearance.rollo_color,"sage");
  original.actions=[];
  await assert.rejects(saveNative(panel),/conflict/);
});
test("saving unchanged 3.0.1 shading upgrades the stored actions and keeps existing settings",async()=>{
  const rules=normalizeRules({enabled:true,shade:true,shadeExit:"hold",openMode:"time",openTime:"06:30",azEntity:"sun.sun",target:42});
  let original={initial_state:false,variables:{msc_schema:1,msc_cover:cover,msc_rules:rules},triggers:[],actions:[]};
  const helper="msc_shade_office", calls=[];
  const hass={
    callApi:async(method,path,body)=>{
      if(method==="POST")original=structuredClone(body);
      return structuredClone(original);
    },
    callWS:async ({type})=>{
      calls.push(type);
      if(type==="input_boolean/list")return [{id:helper,name:"markerName office"}];
      if(type==="config/entity_registry/get")return {unique_id:helper,platform:"input_boolean"};
      throw Error(type);
    },
  };
  const panel={cover,t,hass,rules,original:structuredClone(original),initialRules:ruleSignature(rules)};
  await saveNative(panel);
  assert.equal(original.initial_state,false);
  assert.equal(original.variables.msc_rules.target,42);
  assert.ok(original.triggers.some(x=>x.id==="open_0" && x.at==="06:30:00"));
  const choices=original.actions[0].choose;
  const choice=id=>choices.find(x=>x.conditions[0].id===id);
  assert.deepEqual(choice("shade").sequence.map(x=>x.action),["cover.set_cover_position","input_boolean.turn_on"]);
  assert.deepEqual(choice("shade_end").sequence.map(x=>x.action),["input_boolean.turn_off"]);
  assert.deepEqual(choice("open_0").sequence.map(x=>x.action),["cover.open_cover"]);
  assert.equal(choice("shade").conditions.at(-1).state,"off");
  assert.equal(choice("shade_end").conditions.at(-1).state,"on");
  assert.ok(original.conditions[0].conditions.every(x=>x.conditions.every(c=>c.condition!=="state")));
  const previousCalls=calls.length;
  assert.ok(previousCalls>0);
  await saveNative(panel);
  assert.equal(calls.length,previousCalls);
});
test("the shared weather source is part of the rule signature only when shading uses it",()=>{
  const first=normalizeRules({shade:true,appearance:{weather_entity:"weather.first"}});
  const second=normalizeRules({shade:true,appearance:{weather_entity:"weather.second"}});
  assert.notEqual(ruleSignature(first),ruleSignature(second));
  const sensor=normalizeRules({shade:true,tempEntity:"sensor.outdoor",appearance:{weather_entity:"weather.first"}});
  const changedBackground=normalizeRules({shade:true,tempEntity:"sensor.outdoor",appearance:{weather_entity:"weather.second"}});
  assert.equal(ruleSignature(sensor),ruleSignature(changedBackground));
});
test("daily native schedules and shading can be enabled separately",()=>{
  for(const enabled of [false,true])for(const shade of [false,true]){
    const rules=normalizeRules({enabled,shade,openMode:"time",tempEntity:"sensor.t",days:[0,1]});
    const result=nativePolicy(cover,rules,compile(cover,rules,t),t);
    assert.equal(result.initial_state,enabled||shade);
    assert.equal(result.triggers.some(x=>x.id==="open_0"),enabled);
    assert.equal(result.triggers.some(x=>x.id==="shade"),shade);
  }
});
test("foreign native automation is never editable",async()=>{
  await assert.rejects(readNative({callApi:async()=>({variables:{msc_schema:1,msc_cover:"cover.other"}})},cover,t),/conflict/);
});
