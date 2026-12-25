// One pass per frontend connection. Always use persisted rules, never editor drafts.
import {automationId,ensureShadeMarker,markerId} from "./native-helpers.js";
import {validEntity} from "./daily-model.js";
import {compile} from "./daily-automation.js";
import {compile as compileClassic} from "./automation.js";
import {displayedRules,nativePolicy,protectNative,readNative,SHADING_VERSION} from "./native-storage.js";

const upgradeRuns=new WeakMap();
const executable=({triggers,conditions,actions})=>({triggers,conditions,actions});
function sameConfig(a,b){
  if(a===b)return true;
  if(!a || !b || typeof a!=="object" || typeof b!=="object" || Array.isArray(a)!==Array.isArray(b))return false;
  return Object.keys(a).length===Object.keys(b).length &&
    Object.keys(a).every(k=>Object.hasOwn(b,k) && sameConfig(a[k],b[k]));
}

// Explicit user action only. Keep the entire HA document, including unknown fields.
export async function activateNative(hass,cover,entity,t,stillCurrent){
  const id=automationId(cover);
  const check=ok=>{if(!ok)throw Error(t("conflict"));};
  check(hass.user?.is_admin && validEntity(cover,["cover"]) && validEntity(entity,["automation"]));
  const original=await readNative(hass,cover,t);
  const rules=displayedRules(original);
  check(original && (original.id==null || original.id===id) && (rules.enabled===true || rules.shade===true));
  const state=async()=>{
    const live=await hass.callApi("GET","states/"+entity);
    check(live?.entity_id===entity && live.attributes?.id===id && ["on","off"].includes(live.state));
    return live.state;
  };
  check(await state()==="off");
  if(original.initial_state!==true){
    const config={...original,initial_state:true};
    check(sameConfig(original,await readNative(hass,cover,t)) && stillCurrent());
    await hass.callApi("POST","config/automation/config/"+id,config);
    const saved=await readNative(hass,cover,t);
    check(saved && sameConfig({id,...config},{id,...saved}));
    // HA normally applies the new start state while reloading the automation.
    if(await state()==="on")return;
  }
  check(stillCurrent());
  await hass.callService("automation","turn_on",{entity_id:entity});
}

// Older cards have no version stamp. Reject extra branches, foreign services,
// edited targets and unknown trigger types before replacing generated code.
function managedLayout(config,cover,generated){
  const guard="msc_window_guard";
  const actions=config.actions?.filter(step=>step.alias!==guard);
  if(!Array.isArray(actions) || actions.length!==1 || !Array.isArray(config.triggers))return false;
  if(!config.triggers.every(tr=>tr.id===guard ||
    /^(?:(?:open|close)(?:_holiday|_\d+(?:_\d+)?)?|shade(?:_end(?:_\d+)?|_startup|_reload|_enabled)?|idle)$/.test(tr.id) &&
    ["time","sun","template","state","homeassistant","event"].includes(tr.trigger)))return false;
  // Only templates and trigger grouping changed in previous generators.
  // Never discard manually added time events, branches or service calls.
  const schedules=cfg=>cfg.triggers.filter(tr=>["time","sun"].includes(tr.trigger));
  if(!sameConfig(schedules(config),schedules(generated)))return false;
  const [action]=actions;
  if(action.stop!==undefined)return config.triggers.every(tr=>[guard,"idle"].includes(tr.id));
  if(!Array.isArray(action.choose) || action.default || config.conditions?.length!==1)return false;
  const expected=generated.actions.find(step=>step.choose)?.choose;
  if(!expected)return false;
  if(config.mode==="queued"){
    const gate=config.conditions[0];
    const checks=gate.alias===guard ? gate.conditions?.[1]?.conditions : config.conditions;
    if(checks?.length!==1 || checks[0].condition!=="or" ||
      checks[0].conditions?.length!==action.choose.length)return false;
    for(const [index,branch] of action.choose.entries()){
      const conditions=branch.conditions;
      if(!Array.isArray(conditions) || conditions.length<2 || conditions.length>3 ||
        conditions[0].condition!=="trigger" || conditions[1].condition!=="template" ||
        (conditions[2] && conditions[2].entity_id!==markerId(cover)))return false;
      const id=[conditions[0].id].flat()[0];
      // In 3.0.6 the same shade expression is used for the trigger and
      // branch. A mismatch indicates a manual edit, not an older rule.
      if(config.variables.msc_shading_version===2 && ["shade","shade_end"].includes(id)){
        const expr=config.triggers.find(tr=>tr.id===id)?.value_template;
        if(!expr || conditions[1].value_template!=="{{ ("+expr.slice(3,-3)+") }}")return false;
      }
      const next=expected.find(b=>[b.conditions[0].id].flat()[0]===id);
      if(!next)return false;
      const service=steps=>steps.filter(s=>s.action?.startsWith("cover."));
      if(!sameConfig(service(branch.sequence),service(next.sequence)))return false;
      const gateConditions=checks[0].conditions[index].conditions;
      if(!sameConfig(gateConditions,conditions) && !sameConfig(gateConditions,conditions.slice(0,2)))return false;
    }
  }
  const check=steps=>steps.every(step=>{
    if(step.alias===guard)return step.condition==="template";
    if(step.if)return step.if.length===1 && step.if[0].condition==="template" && !step.else && check(step.then);
    if(step.condition==="template")return true;
    if(["input_boolean.turn_on","input_boolean.turn_off"].includes(step.action))return step.target?.entity_id===markerId(cover);
    return ["cover.open_cover","cover.close_cover","cover.set_cover_position"].includes(step.action) &&
      step.target?.entity_id===cover;
  });
  return action.choose.every(branch=>check(branch.sequence));
}

function prepareUpgrade(original,cover,t,version){
  const {msc_rules:rules,msc_window_guard:sensor,msc_generator_version:previous,
    msc_shading_version:revision}=original.variables;
  if(previous===version)return;
  if(previous!=null){
    if(!/^\d+\.\d+\.\d+$/.test(previous))throw Error(t("conflict"));
    const old=previous.split(".").map(Number), next=version.split(".").map(Number);
    const diff=old.findIndex((v,i)=>v!==next[i]);
    if(diff<0 || old[diff]>next[diff])return;
  }
  if(revision>SHADING_VERSION || (original.id!=null && original.id!==automationId(cover)) ||
    (sensor!=null && !validEntity(sensor,["binary_sensor"])))throw Error(t("conflict"));
  let generated,needsMarker;
  if(original.mode==="restart" && !rules.week){
    // Retain pre-weekly independent ranges, including north-crossing azimuth.
    generated=compileClassic(cover,rules,t);
    needsMarker=generated.actions.some(step=>step.choose?.some(b=>b.sequence.some(s=>s.target?.entity_id===markerId(cover))));
  }else{
    if(original.mode!=="queued" || (rules.week!=null && !Array.isArray(rules.week)) ||
      (rules.shade && !["combined","legacy"].includes(rules.shadeMode)))throw Error(t("conflict"));
    const plan=compile(cover,rules,t);
    generated=nativePolicy(cover,rules,plan,t);
    needsMarker=!!plan.choices.shade;
  }
  if(generated.actions[0].stop!==undefined){
    const idle=original.actions?.find(step=>step.stop!==undefined);
    if(idle)generated.actions[0].stop=idle.stop;
  }
  protectNative(generated,cover,sensor??null);
  if(sameConfig(executable(original),executable(generated)))return;
  if(!managedLayout(original,cover,generated))throw Error(t("conflict"));
  // Never replace settings with defaults materialized by the compiler.
  const config={...original,...executable(generated),variables:{...original.variables,
    msc_shading_version:SHADING_VERSION,msc_generator_version:version}};
  return {config,needsMarker};
}

export async function upgradeNative(hass,t,version){
  const result={updated:[],failed:[]};
  if(!hass.user?.is_admin)return result;
  const ids=new Map();
  function add(id,entity){
    if(typeof id==="string" && /^msc_v1_[a-z0-9_]+$/.test(id))ids.set("cover."+id.slice(7),entity);
  }
  try{
    for(const entry of await hass.callWS({type:"config/entity_registry/list"})){
      if(entry.platform==="automation" && entry.entity_id.startsWith("automation."))add(entry.unique_id,entry.entity_id);
    }
  }catch{result.failed.push("config/entity_registry/list");}
  for(const [entity,state] of Object.entries(hass.states)){
    if(entity.startsWith("automation."))add(state.attributes?.id,entity);
  }
  for(const [cover,entity] of ids){
    try{
      const original=await readNative(hass,cover,t);
      if(!original)continue;
      const update=prepareUpgrade(original,cover,t,version);
      if(!update)continue;
      if(update.needsMarker)await ensureShadeMarker(hass,cover,t);
      if(!sameConfig(original,await readNative(hass,cover,t)))throw Error(t("conflict"));
      // Reload applies initial_state immediately. Read the actual HA switch
      // just before writing, even when the card's state snapshot is older.
      if(hass.states[entity]){
        const live=await hass.callApi("GET","states/"+entity);
        if(live?.attributes?.id!==automationId(cover) || live.attributes.current>0 ||
          !["on","off"].includes(live.state))throw Error(t("conflict"));
        const on=live.state==="on";
        if(typeof original.initial_state==="boolean" && original.initial_state!==on){
          update.config.variables.msc_previous_initial_state=original.initial_state;
          update.config.initial_state=on;
        }
      }
      await hass.callApi("POST","config/automation/config/"+automationId(cover),update.config);
      const saved=await readNative(hass,cover,t);
      if(!saved || !sameConfig({...update.config,id:automationId(cover)},{...saved,id:saved.id??automationId(cover)}))
        throw Error(t("conflict"));
      result.updated.push(cover);
    }catch{result.failed.push(cover);}
  }
  return result;
}

export function upgradeOnce(hass,t,version){
  const connection=hass.connection;
  if(!connection || !hass.user?.is_admin || !hass.callApi || !hass.callWS)return;
  if(!upgradeRuns.has(connection)){
    const run=()=>upgradeNative(hass,t,version);
    const locks=globalThis.navigator?.locks;
    const job=locks ? locks.request("modern-shutter-upgrade",run) : run();
    upgradeRuns.set(connection,job.catch(()=>({updated:[],failed:["Modern Shutter"]})));
  }
  return upgradeRuns.get(connection);
}
