// The regular HACS card owns the same per-cover automation as earlier releases.
import {automationId,markerId,ensureShadeMarker} from "./native-helpers.js";
import {compile,dayTimes} from "./daily-automation.js";
export const SHADING_VERSION=2;
export async function readNative(hass,cover,t){
  const path="config/automation/config/"+automationId(cover);
  let config;
  try { config=await hass.callApi("GET",path); }
  catch(error){if(error.status_code===404 || error.status===404)return null;throw error;}
  if(config?.variables?.msc_schema!==1 || config.variables.msc_cover!==cover || config.variables.msc_rules?.schema!==1)throw Error(t("conflict"));
  return config;
}
export function displayedRules(config){
  const saved=config?.variables?.msc_rules;
  if(!saved || saved.week)return saved || {};
  const rules={...saved,shade:!!(saved.enabled && saved.shade)};
  if(!saved.shadeMode && saved.shade)rules.shadeMode="legacy";
  if(!saved.holiday)delete rules.holidayEntity;
  if(saved.shadeMode==="azimuth"){
    if(["az","both"].includes(saved.axes))rules.azEntity="sun.sun";
    if(["el","both"].includes(saved.axes))rules.elEntity="sun.sun";
  }
  return rules;
}
export function nativePolicy(cover,rules,plan,t){
  const marker=markerId(cover);
  const target={entity_id:cover};
  const mark=active=>({action:"input_boolean.turn_"+(active?"on":"off"),target:{entity_id:marker}});
  const choices=[], checks=[];
  for(const [id,choice] of Object.entries(plan.choices)){
    const conditions=[{condition:"trigger",id:choice.ids?.length>1 ? choice.ids : id}, {condition:"template",value_template:choice.when}];
    checks.push({condition:"and",conditions:[...conditions]});
    const sequence=[];
    // Check the marker when the queued action runs. A trigger can arrive while a
    // preceding action is still recording its shading state.
    if(id==="shade" || id==="shade_end")conditions.push({condition:"state",entity_id:marker,state:id==="shade"?"off":"on"});
    // Consume an exit even if the cover is unavailable or the window guard blocks the move.
    if(id==="shade_end")sequence.push(mark(false));
    if(choice.service==="set_cover_position"){
      const current="state_attr('"+cover+"','current_position')";
      const features="state_attr('"+cover+"','supported_features')";
      // Unknown feedback is not 0%. Respect an explicit lack of SET_POSITION.
      const canMove=["has_value('"+cover+"')","states('"+cover+"') not in ['opening','closing']",
        "("+features+" is none or ("+features+"|int(0)|bitwise_and(4)) != 0)",
        "(not is_number("+current+") or ("+current+"|float) != "+choice.data.position+")"];
      sequence.push({condition:"template",value_template:"{{ "+canMove.join(" and ")+" }}"});
    }
    if(choice.service)sequence.push({action:"cover."+choice.service,target,data:choice.data});
    if(id==="shade")sequence.push(mark(true));
    choices.push({conditions,sequence});
  }
  return {alias:t("automationName")+" · "+cover,description:t("managed"),mode:"queued",initial_state:!!(rules.enabled||rules.shade),
    variables:{msc_schema:1,msc_cover:cover,msc_rules:rules,msc_shading_version:SHADING_VERSION,
      ...(typeof VERSION==="string"?{msc_generator_version:VERSION}:{})},triggers:plan.triggers.length?plan.triggers:[{trigger:"homeassistant",event:"start",id:"idle"}],
    conditions:checks.length?[{condition:"or",conditions:checks}]:[],
    actions:choices.length?[{choose:choices}]:[{stop:t("off")}]};
}
export function ruleSignature(rules){
  const data=structuredClone(rules);
  data.sharedWeatherEntity=data.tempEntity ? "" : data.appearance?.weather_entity || "";
  delete data.appearance;
  // Drawing a weekday tab materializes its inherited defaults.
  data.week=data.week.map((day,i)=>({...dayTimes(data,i),previous:!!day.previous}));
  return JSON.stringify(data);
}
export async function saveNative(panel){
  const {hass,cover,rules,t,original}=panel;
  if(JSON.stringify(await readNative(hass,cover,t))!==JSON.stringify(original))throw Error(t("conflict"));
  let config;
  const unchanged=original && ruleSignature(rules)===panel.initialRules;
  const upgrade=rules.shade && original?.variables.msc_shading_version!==SHADING_VERSION;
  if(unchanged && !upgrade){
    config=structuredClone(original);
    if(rules.appearance || config.variables.msc_rules.appearance)config.variables.msc_rules.appearance=rules.appearance || {};
  }else{
    const plan=compile(cover,rules,t);
    config=nativePolicy(cover,rules,plan,t);
    if(plan.choices.shade)await ensureShadeMarker(hass,cover,t);
    if(unchanged && typeof original.initial_state==="boolean")config.initial_state=original.initial_state;
  }
  const display=panel.displayConfig || {};
  let sensor=original?.variables?.msc_window_guard ?? null;
  if(display.block_close_if_open===true){
    sensor=display.window_sensor;
    if(typeof sensor!=="string" || !/^binary_sensor\.[a-z0-9_]+$/.test(sensor))throw Error(t("invalid")+" · "+t("window_sensor"));
  }else if(display.block_close_if_open===false){sensor=null;}
  if(sensor && !rules.enabled && !rules.shade && config.actions.every(step=>step.stop!==undefined || step.alias==="msc_window_guard")){
    config.initial_state=true;
  }
  protectNative(config,cover,sensor);
  await hass.callApi("POST","config/automation/config/"+automationId(cover),config);
  panel.original=await readNative(hass,cover,t);
  panel.initialRules=ruleSignature(rules);
}

// Migrate actions in place so adding a contact preserves older schedules and shading logic.
export function protectNative(config,cover,sensor){
  const tag="msc_window_guard";
  const safe="is_state(msc_window_guard,'off')";
  const current="state_attr('"+cover+"','current_position')";
  const active=sensor!==null;
  const checkSequence=steps=>{
    if(!Array.isArray(steps))return steps;
    const result=[];
    for(const step of steps){
      if(step.alias===tag)continue;
      for(const key of ["then","else","default","sequence"])if(step[key])step[key]=checkSequence(step[key]);
      for(const branch of step.choose||[])branch.sequence=checkSequence(branch.sequence);
      const service=step.action||step.service;
      if(active && ["cover.close_cover","cover.set_cover_position"].includes(service)){
        const p=step.data?.position;
        const up=service==="cover.set_cover_position" && Number.isInteger(p) && p>=0 && p<=100
          ? (p===100?"true":"(has_value('"+cover+"') and is_number("+current+") and 0 <= ("+current+"|float(-1)) <= "+p+")"):"false";
        result.push({alias:tag,condition:"template",value_template:"{{ "+safe+" or "+up+" }}"});
      }
      result.push(step);
    }
    return result;
  };
  config.actions=checkSequence(config.actions);
  config.triggers=config.triggers.filter(tr=>tr.id!==tag);
  if(config.conditions?.[0]?.alias===tag)config.conditions=config.conditions[0].conditions[1].conditions;
  delete config.variables.msc_window_guard;
  if(!active)return;
  config.variables.msc_window_guard=sensor;
  const closing="is_state('"+cover+"','closing') and not is_state('"+sensor+"','off') and (state_attr('"+cover+"','supported_features')|int(0)|bitwise_and(8)) != 0";
  config.triggers.push({trigger:"template",id:tag,value_template:"{{ "+closing+" }}"});
  const stopTrigger={condition:"trigger",id:tag};
  config.conditions=[{alias:tag,condition:"or",conditions:[stopTrigger,{condition:"and",conditions:config.conditions||[]}]}];
  config.actions.unshift({alias:tag,if:[stopTrigger],then:[
    {if:[{condition:"template",value_template:"{{ "+closing+" }}"}],then:[{action:"cover.stop_cover",target:{entity_id:cover}}]},
    {stop:tag}
  ]});
}

// Only deploy a saved dashboard configuration. The editor may render unsaved drafts.
export function dashboardUsesGuard(node,cover,sensor){
  if(!node || typeof node!=="object")return false;
  if(node.type==="custom:modern-shutter"){
    return (node.entities || [node.entity]).some(item=>{
      const c={...node,...(typeof item==="string"?{entity:item}:item)};
      return c.entity===cover && c.block_close_if_open===true && c.window_sensor===sensor;
    });
  }
  return Object.values(node).some(value=>dashboardUsesGuard(value,cover,sensor));
}
export async function syncNativeGuard(hass,c,original,t){
  if(c.block_close_if_open!==true || original?.variables?.msc_window_guard===c.window_sensor && original?.variables?.msc_window_guard)return;
  if(!/^binary_sensor\.[a-z0-9_]+$/.test(c.window_sensor||""))throw Error(t("window_sensor"));
  const path=location.pathname.split("/")[1];
  const dashboard=await hass.callWS({type:"lovelace/config",...(path && path!=="lovelace"?{url_path:path}:{})});
  if(!dashboardUsesGuard(dashboard,c.entity,c.window_sensor))return;
  const rules={schema:1,enabled:false,shade:false};
  const config=original?structuredClone(original):nativePolicy(c.entity,rules,{triggers:[],choices:{}},t);
  if(!original)config.initial_state=true;
  protectNative(config,c.entity,c.window_sensor);
  if(JSON.stringify(await readNative(hass,c.entity,t))!==JSON.stringify(original))throw Error(t("conflict"));
  await hass.callApi("POST","config/automation/config/"+automationId(c.entity),config);
}
