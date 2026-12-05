// Write a disposable HA configuration for Core's own configuration checker.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { compile } from "../src/automation.js";

import {compile as compileDaily} from "../src/daily-automation.js";
import {normalizeRules as dailyRules} from "../src/daily-model.js";
import {nativePolicy,protectNative} from "../src/native-storage.js";

const folder = process.argv[2];
if (!folder) throw Error("Supply an empty test configuration directory");
mkdirSync(folder, { recursive: true });
const modes = ["time", "sun", "angle", "lux", "hybrid", "off"];
const automations = modes.map((mode,index) => ({
  id: "msc_fixture_" + index,
  ...compile("cover.fixture_" + index, {
    enabled:true, openMode:mode, closeMode:mode, openSensor:"sensor.lux", closeSensor:"sensor.lux",
    shade:true, tempEntity:"weather.home", luxEntity:"sensor.lux", pause:"midnight",
    holiday:true, holidayEntity:"binary_sensor.holiday", presence:"home", person:"group.family"
  }, key=>key)
}));
const feature = (id, overrides) => ({
  id, ...compile("cover."+id, {
    enabled:true, shade:true, shadeMode:"azimuth", tempEntity:"sensor.outdoor",
    shadeExit:"position", azStart:140, azEnd:240, target:65, exitPosition:90, pause:"0", ...overrides
  }, k=>k)
});
automations.push(feature("independent",{shadeMode:"independent",tempEntity:"sensor.band",azEntity:"sensor.azimuth",elEntity:"sensor.missing"}),feature("holiday",{holiday:true,holidayEntity:"binary_sensor.holiday",holidayPolicy:"custom",holidayShade:false,shadeMode:"independent"}),feature("combined",{axes:"both"}),feature("elevation",{axes:"el"}),feature("scheduled_open",{shade:false,openMode:"solar",openAxes:"both"}),feature("scheduled_close",{shade:false,closeMode:"timeSolar",closeTime:"00:00",closeAxes:"el"}),feature("tracked",{}),feature("north",{azStart:310,azEnd:45}),
  feature("hold",{shadeExit:"hold"}),feature("reverse",{shade:false,openMode:"reverseSun",closeMode:"reverseSun"}));
for(const holidayPolicy of ["weekday","weekend","custom","skip"]){
  automations.push(feature("calendar_"+holidayPolicy,{shade:false,holiday:true,holidayEntity:"binary_sensor.holiday",
    holidayPolicy,days:[3],openMode:"time",openTime:"07:00"}));
}
const upgraded=dailyRules({enabled:true,openMode:"time",shade:true,shadeExit:"position",tempEntity:"sensor.daily_temperature",target:42,exitPosition:88});
automations.push({id:"daily",...nativePolicy("cover.daily",upgraded,compileDaily("cover.daily",upgraded,k=>k),k=>k)});
const guarded=nativePolicy("cover.guard",upgraded,compileDaily("cover.guard",upgraded,k=>k),k=>k);
for(const service of ["open_cover","close_cover"]){
  guarded.triggers.push({trigger:"event",event_type:"guard_test_"+service,id:service});
  const conditions=[{condition:"trigger",id:service}];
  guarded.conditions[0].conditions.push({condition:"and",conditions});
  guarded.actions[0].choose.push({conditions,sequence:[{action:"cover."+service,target:{entity_id:"cover.guard"}}]});
}
protectNative(guarded,"cover.guard","binary_sensor.guard");
automations.push({id:"guard",...guarded});
writeFileSync(join(folder,"configuration.yaml"),JSON.stringify({sun:{},automation:automations}),{flag:"wx"});
