const solarDefaults = {axes:"az",azStart:140,azEnd:240,elStart:15,elEnd:45};
export const defaults = {
  ...Object.fromEntries(["open","close"].flatMap(side=>Object.entries(solarDefaults).map(([k,v])=>[side+k[0].toUpperCase()+k.slice(1),v]))),
  ...solarDefaults,
  tempStart:24, tempEnd:28, holidayPolicy:"skip", holidayOpenTime:"09:00", holidayCloseTime:"21:00", holidayShade:true,
  schema: 1, enabled: false, days: [0,1,2,3,4,5,6],
  shadeMode: "azimuth", azStart: 140, azEnd: 240, shadeExit: "hold", exitPosition: 100,
  holiday: false, shade: false, tempLimit: 26, luxLimit: 10000, altitude: 20, target: 70,
  openMode: "off", closeMode: "off", openTime: "07:00", closeTime: "20:00",
  openAngle: 5, closeAngle: 0, openOffset: 0, closeOffset: 0, openLux: 150, closeLux: 30
};
export function normalizeRules(saved = {}) {
  const rules = {...defaults,...saved};
  if (saved.shade && !saved.shadeMode) rules.shadeMode = "legacy";
  if(typeof rules.tempEntity==="string" && rules.tempEntity.startsWith("weather.")){
    rules.appearance={...(rules.appearance||{}),weather_entity:rules.appearance?.weather_entity || rules.tempEntity};
    delete rules.tempEntity;
  }
  for(const key of ["presence","person","vacation","pause","pauseOn"])delete rules[key];
  return rules;
}
export const tracksShading = rules => rules.shade && ["azimuth","independent"].includes(rules.shadeMode) && rules.shadeExit === "position";
export {markerId,automationId,ownedState,ensureShadeMarker} from "./native-helpers.js";
const translator = hass => {
  const lang = (hass?.locale?.language || hass?.language || navigator.language).split("-")[0];
  return key => (MESSAGES[lang] || MESSAGES.en)[key] ?? MESSAGES.en[key] ?? key;
};
export const validEntity = (id, domains) => typeof id === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id) && domains.includes(id.split(".")[0]);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

