import test from "node:test";
import assert from "node:assert/strict";
import {normalizeRules} from "../src/daily-model.js";
import {compile,dayTimes} from "../src/daily-automation.js";
import {displayedRules,nativePolicy,readNative,ruleSignature,saveNative} from "../src/native-storage.js";

const cover="cover.office",t=k=>k;
test("appearance edits preserve deployed 2.3.0 automation conditions and triggers",async()=>{
  let original={variables:{msc_schema:1,msc_cover:cover,msc_rules:{schema:1,enabled:true,shade:true,shadeMode:"independent"}},triggers:[{trigger:"time",at:"08:00"}],actions:[{stop:"old"}]};
  const hass={callApi:async(method,path,body)=>{
    assert.equal(path,"config/automation/config/msc_v1_office");
    if(method==="POST")original=structuredClone(body);
    return structuredClone(original);
  }};
  const rules=normalizeRules(displayedRules(original));
  const panel={cover,t,hass,rules,original:structuredClone(original),initialRules:ruleSignature(rules)};
  Object.assign(rules.week[0],dayTimes(rules,0));
  rules.appearance={rollo_color:"sage"};
  await saveNative(panel,null);
  assert.deepEqual(original.actions,[{stop:"old"}]);
  assert.equal(original.variables.msc_rules.shadeMode,"independent");
  assert.equal(original.variables.msc_rules.appearance.rollo_color,"sage");
  original.actions=[];
  await assert.rejects(saveNative(panel,null),/conflict/);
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
