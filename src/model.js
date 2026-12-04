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
  for(const key of ["presence","person","vacation","pause","pauseOn"])delete rules[key];
  return rules;
}
export const tracksShading = rules => rules.shade && ["azimuth","independent"].includes(rules.shadeMode) && rules.shadeExit === "position";
export const markerId = cover => "input_boolean.msc_shade_" + cover.split(".")[1];
export const automationId = cover => "msc_v1_" + cover.split(".")[1];
export const ownedState = (hass, cover) => Object.values(hass.states).find(s =>
  s?.entity_id?.startsWith("automation.") && cover && s.attributes.id === automationId(cover));
const translator = hass => {
  const lang = (hass?.locale?.language || hass?.language || navigator.language).split("-")[0];
  return key => (MESSAGES[lang] || MESSAGES.en)[key] ?? MESSAGES.en[key] ?? key;
};
export const validEntity = (id, domains) => typeof id === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id) && domains.includes(id.split(".")[0]);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// The named, storage-backed HA helper restores its last state after a restart.
export async function ensureShadeMarker(hass, cover, t) {
  const entity = markerId(cover), key = entity.split(".")[1];
  const name = t("markerName") + " " + cover.split(".")[1];
  const items = await hass.callWS({type:"input_boolean/list"});
  const current = items.find(item => item.id === key);
  const verify = async () => {
    const entry = await hass.callWS({type:"config/entity_registry/get",entity_id:entity});
    if (entry.platform !== "input_boolean" || entry.unique_id !== key) throw Error(t("markerConflict") + " " + entity);
  };
  if (current?.name === name) return verify();
  if (current || hass.states[entity]) throw Error(t("markerConflict") + " " + entity);
  const created = await hass.callWS({type:"input_boolean/create",name,icon:"mdi:window-shutter"});
  if (created.id !== key) {
    await hass.callWS({type:"input_boolean/delete",input_boolean_id:created.id});
    throw Error(t("markerConflict") + " " + entity);
  }
  await verify();
}
