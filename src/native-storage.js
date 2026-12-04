// The regular HACS card owns the same per-cover automation as earlier releases.
import {automationId,markerId,ensureShadeMarker} from "./native-helpers.js";
import {dayTimes} from "../lab/src/automation.js";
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
  const target={entity_id:cover},tracked=!!plan.choices.shade_end?.service;
  const mark=active=>({action:"input_boolean.turn_"+(active?"on":"off"),target:{entity_id:marker}});
  const choices=[];
  for(const [id,choice] of Object.entries(plan.choices)){
    if(!choice.service)continue;
    const conditions=[{condition:"trigger",id}, {condition:"template",value_template:choice.when}];
    if(tracked && ["shade","shade_end"].includes(id))conditions.push({condition:"state",entity_id:marker,state:id==="shade"?"off":"on"});
    const sequence=[{action:"cover."+choice.service,target,data:choice.data}];
    if(tracked)sequence.push(mark(id==="shade"));
    choices.push({conditions,sequence});
  }
  return {alias:t("automationName")+" · "+cover,description:t("managed"),mode:"queued",initial_state:!!(rules.enabled||rules.shade),
    variables:{msc_schema:1,msc_cover:cover,msc_rules:rules},triggers:plan.triggers.length?plan.triggers:[{trigger:"homeassistant",event:"start",id:"idle"}],
    conditions:choices.length?[{condition:"or",conditions:choices.map(choice=>({condition:"and",conditions:choice.conditions}))}]:[],
    actions:choices.length?[{choose:choices}]:[{stop:t("off")}]};
}
export function ruleSignature(rules){
  const data=structuredClone(rules);
  delete data.appearance;
  // Drawing a weekday tab materializes its inherited defaults.
  data.week=data.week.map((day,i)=>({...dayTimes(data,i),previous:!!day.previous}));
  return JSON.stringify(data);
}
export async function saveNative(panel,plan){
  const {hass,cover,rules,t,original}=panel;
  if(JSON.stringify(await readNative(hass,cover,t))!==JSON.stringify(original))throw Error(t("conflict"));
  let config;
  if(original && ruleSignature(rules)===panel.initialRules){
    config=structuredClone(original);
    config.variables.msc_rules.appearance=rules.appearance || {};
  }else{
    config=nativePolicy(cover,rules,plan,t);
    if(plan.choices.shade_end?.service)await ensureShadeMarker(hass,cover,t);
  }
  await hass.callApi("POST","config/automation/config/"+automationId(cover),config);
  panel.original=await readNative(hass,cover,t);
  panel.initialRules=ruleSignature(rules);
}
