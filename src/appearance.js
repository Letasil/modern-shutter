// Named scenes load only when a background has been selected.
const photos = {
  sunrise:"1470252649378-9c29740c9fa8", sunny:"1500530855697-b586d89ba3ee", sky:"1501630834273-4b5604d2ee31",
  cloudy:"1534088568595-a066f410bcda", rainy:"1515266591878-f93e32bc5937",
  snowy:"1483664852095-d6cc6870702d", sunset:"1472120435266-53107fd0c44a",
  sea:"1507525428034-b723cf961d3e", mountains:"1464822759023-fed622ff2c3b",
  night:"1475274047050-1d0c0975c63e"
};
function backgroundSource(c, h) {
  if(c.backgroundImage) return c.backgroundImage;
  let scene=c.window_background;
  if(!scene || scene==="off")return "";
  if(scene==="weather" || scene==="auto"){
    const sun=h.states["sun.sun"], angle=sun?.attributes.elevation;
    const weather=scene==="weather"?h.states[c.weather_entity || Object.keys(h.states).find(id=>id.startsWith("weather."))]?.state:"";
    const hasWeather=weather && !["unknown","unavailable","exceptional"].includes(weather);
    const hasSun=sun && ["above_horizon","below_horizon"].includes(sun.state);
    if(!hasWeather && !hasSun)return "";
    if(/snow|hail/.test(weather))scene="snowy";
    else if(/rain|pouring|lightning/.test(weather))scene="rainy";
    else if(/cloud|fog|wind/.test(weather))scene="cloudy";
    else if(Number.isFinite(angle) && angle>=-6 && angle<=6)scene=sun.attributes.rising?"sunrise":"sunset";
    else scene=sun?.state==="below_horizon" || weather==="clear-night"?"night":"sunny";
  }
  return photos[scene] ? "https://images.unsplash.com/photo-"+photos[scene]+"?auto=format&fit=crop&w=960&q=80" : scene;
}
function coverType(config, attrs){
  if(config.cover_type && config.cover_type!=="auto")return config.cover_type;
  return ({curtain:"curtain",blind:"venetian",shade:"roller"})[attrs.device_class] || "shutter";
}
const palette={wood:"#a57750",sage:"#97a58d",burgundy:"#804453"};
function useColours(element,config,dark){
  for(const key of ["slats_color","fabric_color","frame_color"]){
    const value=config[key+(dark?"_dark":"_light")] || config[key] || (key==="slats_color" && config.color);
    const color=palette[value] || value;
    if(color && CSS.supports("color",color))element.style.setProperty("--"+key,color);
    else element.style.removeProperty("--"+key);
  }
}
