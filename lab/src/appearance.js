// Named scenes load only when a background has been selected.
const photos = {
  sunrise:"1470252649378-9c29740c9fa8", sunny:"1500530855697-b586d89ba3ee", sky:"1501630834273-4b5604d2ee31",
  cloudy:"1534088568595-a066f410bcda", rainy:"1515266591878-f93e32bc5937",
  snowy:"1483664852095-d6cc6870702d", sunset:"1472120435266-53107fd0c44a",
  sea:"1507525428034-b723cf961d3e", mountains:"1464822759023-fed622ff2c3b",
  forest:"1448375240586-882707db888b", lake:"1470770841072-f978cf4d019e",
  desert:"1509316785289-025f5b846b35", waterfall:"1432405972618-c60b0225b8f9",
  night:"1475274047050-1d0c0975c63e"
};
const sceneOptions=["off","weather","auto",...Object.keys(photos)];
function weatherId(c,h){
  return c.weather_entity || Object.keys(h.states).find(id=>id.startsWith("weather."));
}

function sceneFor(c,h){
  const mode=c.window_background;
  if(mode==="weather"){
    const state=h.states[weatherId(c,h)]?.state;
    const conditions={sunny:"sunny","clear-night":"night",rainy:"rainy",pouring:"rainy",lightning:"rainy","lightning-rainy":"rainy",snowy:"snowy","snowy-rainy":"snowy",hail:"snowy",cloudy:"cloudy",partlycloudy:"cloudy",fog:"cloudy",windy:"cloudy","windy-variant":"cloudy"};
    return Object.hasOwn(conditions,state)?conditions[state]:"";
  }
  if(mode==="auto"){
    const sun=h.states["sun.sun"];
    if(!["above_horizon","below_horizon"].includes(sun?.state))return "";
    const angle=sun.attributes?.elevation;
    if(Number.isFinite(angle) && Math.abs(angle)<=6)return sun.attributes.rising?"sunrise":"sunset";
    return sun.state==="below_horizon"?"night":"sunny";
  }
  if(c.backgroundImage && (!mode || mode==="customImage"))return "customImage";
  return mode && mode!=="off" && mode!=="customImage"?mode:"";
}
function backgroundSource(c,h){
  const scene=sceneFor(c,h);
  if(scene==="customImage")return c.backgroundImage;
  return Object.hasOwn(photos,scene)?"https://images.unsplash.com/photo-"+photos[scene]+"?auto=format&fit=crop&w=960&q=80":scene;
}
function coverType(config, attrs){
  if(config.cover_type && config.cover_type!=="auto")return config.cover_type;
  return ({curtain:"curtain",blind:"venetian",shade:"roller"})[attrs.device_class] || "shutter";
}
const palette={wood:"#a57750",sage:"#97a58d",burgundy:"#804453"};
function useColours(element,config,dark){
  for(const key of ["slats_color","fabric_color","frame_color"]){
    const value=(config.rollo_color!=="auto" && config.rollo_color) || config[key+(dark?"_dark":"_light")] || config[key] || (key==="slats_color" && config.color);
    const color=palette[value] || value;
    if(color && CSS.supports("color",color))element.style.setProperty("--"+key,color);
    else element.style.removeProperty("--"+key);
  }
}
