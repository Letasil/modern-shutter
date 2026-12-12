import {normalizeRules, validEntity} from "./daily-model.js";
const timeString = minutes => [Math.floor(minutes/60),minutes%60].map(n=>String(n).padStart(2,"0")).join(":");
const timeMinutes = value => {
  const [hours,minutes]=value.split(":").map(Number);
  return hours*60+minutes;
};
export function dayTimes(r,index) {
  const day=r.week[index];
  if(index>0 && day.previous)return dayTimes(r,index-1);
  return {...Object.fromEntries(Object.entries(r).filter(([key])=>/^(open|close)[A-Z]/.test(key))),openEnd:"23:59",closeEnd:"23:59",...day};
}
export function compile(cover,options,t){
  const r=normalizeRules(options), triggers=[], choices={};
  const check=(ok,key)=>{if(!ok)throw Error(t("invalid")+" · "+t(key));};
  const num=(v,min,max,key)=>{check(v!=="" && v!=null && Number.isFinite(+v)&&+v>=min&&+v<=max,key);return +v;};
  const clock=(v,key)=>{check(/^([01]\d|2[0-3]):[0-5]\d$/.test(v),key);return v;};
  const entity=(id,domains,key)=>{check(validEntity(id,domains),key);return "'"+id+"'";};
  entity(cover,["cover"],"entity");
  const template=s=>"{{ "+s+" }}";
  const add=(id,inputs,conditions,service,data={})=>{
    triggers.push(...inputs.map(trigger=>({...trigger,id})));
    choices[id]={when:template(conditions.map(x=>"("+x+")").join(" and ")||"true"),service,data};
  };
  const timeTrigger=at=>({trigger:"time",at});
  const edge=expr=>({trigger:"template",value_template:template(expr)});
  const gates=["has_value('"+cover+"')"];
  const holiday=r.holidayEntity?"(now().weekday()<5 and is_state("+entity(r.holidayEntity,["binary_sensor"],"holidayEntity")+",'"+(r.holidayInvert?"off":"on")+"'))":"false";
  check(Array.isArray(r.days)&&r.days.every(n=>Number.isInteger(n)&&n>=0&&n<=6),"days");
  const weekend=[5,6].find(i=>r.days.includes(i))??-1;
  const weekday=r.holidayPolicy==="weekend"?"("+weekend+" if "+holiday+" else now().weekday())":"now().weekday()";
  if(r.holidayPolicy==="skip")gates.push("not "+holiday);
  const sunAttr=(axis,id)=>{
    const source=entity(id,["sun","sensor"],axis+"Entity");
    return id.startsWith("sun.")?"state_attr("+source+",'"+(axis==="az"?"azimuth":"elevation")+"')":"states("+source+")";
  };
  const between=(axis,raw,a,b)=>{
    const min=axis==="az"?0:-90,max=axis==="az"?360:90;
    a=num(a,min,max,axis+"Start");b=num(b,min,max,axis+"End");check(a<b,axis+"End");
    return {valid:"is_number("+raw+")",match:"("+a+" <= ("+raw+"|float(0)) <= "+b+")"};
  };
  const solar=(side,day)=>["az","el"].filter(axis=>[axis,"both"].includes(day[side+"Axes"])).map(axis=>{
    const cap=side+axis[0].toUpperCase()+axis.slice(1);
    const v=between(axis,sunAttr(axis,"sun.sun"),day[cap+"Start"],day[cap+"End"]);
    return "("+v.valid+" and "+v.match+")";
  }).join(" and ");
  if(r.enabled)for(const side of ["open","close"]){
    const service=side+"_cover",isOpen=side==="open";
    if(r.holidayEntity && r.holidayPolicy==="custom")add(side+"_holiday",[timeTrigger(clock(r[isOpen?"holidayOpenTime":"holidayCloseTime"],side+"Time")+":00")],[...gates,holiday],service);
    for(const i of r.days){
      const day=dayTimes(r,i),checks=[...gates,weekday+" == "+i],inputs=[];
      const mode=day[side+"Mode"];
      if(mode==="off")continue;
      if(r.holidayPolicy==="custom")checks.push("not "+holiday);
      if(["time","hybrid","timeSolar"].includes(mode)){
        const helper=day[side+"Clock"],start=clock(day[side+"Time"],side+"Time");
        if(helper)entity(helper,["input_datetime"],side+"Clock");
        inputs.push(timeTrigger(helper || start+":00"));
        if(mode!=="time"){
          const end=clock(day[side+"End"],side+"Time");
          check(start<=end,side+"Time");
          const lower=helper?"states('"+helper+"')[:5]":"'"+start+"'";
          checks.push(lower+" <= now().strftime('%H:%M') <= '"+end+"'");
          if(helper)checks.push("has_value('"+helper+"')");
        }
      }
      if(["solar","timeSolar"].includes(mode)){const test=solar(side,day);check(test,side+"Axes");inputs.push(edge(test));checks.push(test);}
      if(["angle","lux","hybrid"].includes(mode)){
        const lux=mode==="lux", key=side+(lux?"Lux":"Angle"),helper=day[key+"Helper"];
        const raw=lux?"states("+entity(day[side+"Sensor"],["sensor"],side+"Sensor")+")":sunAttr("el","sun.sun");
        const limit=helper?"states("+entity(helper,["input_number"],key+"Helper")+")":String(num(day[key],lux?0:-12,lux?1000000:90,key));
        const test="is_number("+raw+") and is_number("+limit+") and ("+raw+"|float(0)) "+(isOpen?">=":"<=")+" ("+limit+"|float(0))";
        inputs.push(edge(test));checks.push(test);
      }
      if(["sun","reverseSun"].includes(mode))inputs.push({trigger:"sun",event:isOpen===(mode==="sun")?"sunrise":"sunset",offset:num(day[side+"Offset"],-120,120,side+"Offset")*60});
      check(inputs.length,side+"Mode");add(side+"_"+i,inputs,checks,service);
    }
  }
  if(r.shade){
    const terms=[];
    const azimuth=r.shadeMode!=="legacy" && r.azEntity
      ? between("az",sunAttr("az",r.azEntity),r.azStart,r.azEnd) : null;
    if(r.shadeMode!=="legacy" && r.elEntity)
      terms.push(between("el",sunAttr("el",r.elEntity),r.elStart,r.elEnd));
    const tempEntity=r.tempEntity || r.appearance?.weather_entity;
    if(tempEntity){
      const id=entity(tempEntity,["sensor","weather"],"tempEntity"), weather=tempEntity.startsWith("weather.");
      const raw=weather?"state_attr("+id+",'temperature')":"states("+id+")";
      const unit="state_attr("+id+",'"+(weather?"temperature_unit":"unit_of_measurement")+"')";
      terms.push({valid:"is_number("+raw+")",match:"((("+raw+"|float(0))-32)*5/9 if "+unit+" == '°F' else ("+raw+"|float(0))) > "+num(r.tempLimit,-80,80,"tempLimit")});
    }
    if(r.shadeMode==="legacy"){
      const raw=sunAttr("el","sun.sun");terms.push({valid:"is_number("+raw+")",match:"("+raw+"|float(0)) > "+num(r.altitude,-12,90,"altitude")});
      if(r.luxEntity){const lux="states("+entity(r.luxEntity,["sensor"],"luxEntity")+")";terms.push({valid:"is_number("+lux+")",match:"("+lux+"|float(0)) > "+num(r.luxLimit,0,1000000,"luxLimit")});}
    }
    if(azimuth || terms.length){
      const start=["is_state('sun.sun','above_horizon')"];
      if(azimuth)start.push(azimuth.valid,azimuth.match);
      else start.push("("+terms.map(v=>v.valid).join(" or ")+")");
      for(const {valid,match} of terms)start.push("(not "+valid+" or ("+match+"))");
      const entry=start.join(" and ");
      const shadeGates=[...gates, r.holidayPolicy==="custom"?"("+String(!!r.holidayShade).toLowerCase()+" if "+holiday+" else true)":"true"];
      add("shade",[edge(entry)],[...shadeGates,entry],"set_cover_position",{position:num(r.target,0,100,"target")});
      const end=[{trigger:"state",entity_id:"sun.sun",from:"above_horizon",to:"below_horizon"}];
      if(azimuth)end.push(edge(azimuth.valid+" and not "+azimuth.match));
      const move=r.shadeExit==="position";
      add("shade_end",end,[],move?"set_cover_position":null,move?{position:num(r.exitPosition,0,100,"exitPosition")}:{});
    }
  }
  return {triggers,choices};
}
