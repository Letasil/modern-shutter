import test from "node:test";
import assert from "node:assert/strict";
import {activateNative} from "../src/native-upgrade.js";

function fixture(){
  const entity="automation.renamed",cover="cover.west",id="msc_v1_west";
  const config={id,alias:"West",initial_state:false,mode:"queued",description:"Original",
    triggers:[],actions:[{stop:"Saved"}],variables:{msc_schema:1,msc_cover:cover,
      msc_previous_initial_state:false,msc_rules:{schema:1,week:[],enabled:false,shade:true,appearance:{color:"sage"}}}};
  const live={entity_id:entity,state:"off",attributes:{id}};
  const posts=[],calls=[];
  const hass={user:{is_admin:true},callService:async(...args)=>calls.push(args),callApi:async(method,path,data)=>{
    if(path==="states/"+entity)return structuredClone(live);
    assert.equal(path,"config/automation/config/"+id);
    if(method==="POST"){posts.push(data);Object.assign(config,data);live.state="on";}
    return structuredClone(config);
  }};
  return {config,live,hass,posts,calls,run:(current=()=>true)=>activateNative(hass,cover,entity,k=>k,current)};
}

test("persistent activation changes only initial_state and respects HA reload",async()=>{
  for(const initial of [false,undefined]){
    const f=fixture();
    if(initial===undefined)delete f.config.initial_state;
    const before=structuredClone(f.config);
    await f.run();
    assert.deepEqual(f.posts,[{...before,initial_state:true}]);
    assert.deepEqual(f.calls,[]);
    f.live.state="off";
    await f.run();
    assert.equal(f.posts.length,1);
    assert.deepEqual(f.calls,[["automation","turn_on",{entity_id:f.live.entity_id}]]);
  }
});

test("persistent activation rejects stale, inactive, foreign and unavailable targets",async()=>{
  for(const change of [f=>f.config.id="other",f=>f.live.attributes.id="other",f=>f.config.variables.msc_cover="cover.east",
    f=>f.live.state="unavailable",f=>f.hass.user.is_admin=false,f=>f.config.variables.msc_rules.shade=false]){
    const f=fixture();change(f);
    await assert.rejects(f.run());
    assert.deepEqual([f.posts,f.calls],[[],[]]);
  }
  const f=fixture();
  await assert.rejects(f.run(()=>false));
  assert.deepEqual([f.posts,f.calls],[[],[]]);
});

test("concurrent edit or denied write cannot silently degrade to temporary activation",async()=>{
  for(const deny of [true,false]){
    const f=fixture(),api=f.hass.callApi;
    f.hass.callApi=async(method,path,data)=>{
      if(method==="POST")throw Error("denied");
      if(!deny && path.startsWith("states/"))f.config.alias="Changed";
      return api(method,path,data);
    };
    await assert.rejects(f.run());
    assert.deepEqual([f.posts,f.calls],[[],[]]);
  }
});
