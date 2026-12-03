import { normalizeRules, validEntity, tracksShading, markerId } from "./model.js";
// Compile a bounded set of validated inputs into HA's native automation schema.
export function compile(cover, options, t) {
  const r = normalizeRules(options);
  const requireValue = (ok, key) => { if (!ok) throw Error(t("invalid") + " · " + t(key)); };
  const entity = (value, domains, key) => {
    requireValue(validEntity(value, domains), key);
    return "'" + value + "'";
  };
  const number = (value, min, max, key) => {
    requireValue(value !== "" && value != null && Number.isFinite(+value) && +value >= min && +value <= max, key);
    return +value;
  };
  const c = entity(cover, ["cover"], "entity");
  requireValue(r.schema === 1, "schema");
  requireValue(Array.isArray(r.days) && r.days.every(d => Number.isInteger(d) && d >= 0 && d <= 6), "days");
  const triggers = [], choices = [];
  const template = expr => "{{ " + expr + " }}";
  const days = "[" + r.days.join(",") + "]";
  const weekday = "now().weekday()";
  const holiday = r.holiday && r.holidayEntity ? "("+weekday+" < 5 and is_state("+entity(r.holidayEntity,["binary_sensor"],"holidayEntity")+", 'on'))" : "false";
  requireValue(["skip","weekday","weekend","custom"].includes(r.holidayPolicy),"holidayPolicy");
  const regular = weekday+" in "+days;
  const holidayDay = {skip:"false",weekday:regular,weekend:"(5 in "+days+" or 6 in "+days+")",custom:"true"}[r.holidayPolicy];
  const gate = [r.enabled ? "true" : "false", "has_value(" + c + ")", "("+holidayDay+" if "+holiday+" else "+regular+")"];
  if (r.holiday && r.holidayEntity && r.holidayPolicy === "skip") gate.push("not is_state('"+r.holidayEntity+"', 'on')");
  if (r.vacation) gate.push("is_state(" + entity(r.vacation, ["input_boolean","binary_sensor"], "vacation") + ", 'off')");
  requireValue(["always","home","away"].includes(r.presence), "presence");
  if (r.presence !== "always") {
    const id = entity(r.person, ["group","person","binary_sensor"], "person");
    gate.push("has_value(" + id + ")");
    gate.push("states(" + id + ") " + (r.presence === "away" ? "not " : "") + "in ['home','on']");
  }
  const solar = "state_attr('sun.sun','elevation')";
  function compare(left, sign, right) {
    return "(is_number(" + left + ") and is_number(" + right + ") and (" + left + "|float(0)) " + sign + " (" + right + "|float(0)))";
  }
  function solarRange(side = "") {
    const key = name => side ? side + name[0].toUpperCase() + name.slice(1) : name;
    const axes = r[key("axes")], valid = [], inside = [];
    requireValue(["az","el","both"].includes(axes),"axes");
    for (const axis of ["az","el"]) {
      if (axes !== axis && axes !== "both") continue;
      const isAz = axis === "az", min = isAz ? 0 : -90, max = isAz ? 360 : 90;
      const raw = "state_attr('sun.sun','"+(isAz ? "azimuth" : "elevation")+"')";
      valid.push("is_number("+raw+") and "+min+" <= ("+raw+"|float(0)) <= "+max);
      let start = number(r[key(axis+"Start")],min,max,axis+"Start");
      let end = number(r[key(axis+"End")],min,max,axis+"End");
      if (isAz) { start %= 360; end %= 360; }
      requireValue(isAz ? start !== end : start < end,axis+"End");
      const angle = isAz ? "(("+raw+"|float(0)) % 360)" : "("+raw+"|float(0))";
      inside.push("("+angle+" >= "+start+(start < end ? " and " : " or ")+angle+" <= "+end+")");
    }
    const available = "has_value('sun.sun') and "+valid.join(" and "), match = "("+inside.join(" and ")+")";
    return {entry:available+" and "+match, exit:available+" and not "+match};
  }
  const addChoice = (id, checks, action, data = {}) => choices.push({
    conditions: template(["trigger.id == '" + id + "'", ...checks].join(" and ")),
    sequence: [{ action: "cover." + action, target: { entity_id: cover }, data }]
  });
  for (const side of ["close","open"]) {
    const isOpen = side === "open", mode = r[side+"Mode"], checks = [];
    const sign = isOpen ? ">=" : "<=";
    requireValue(["off","time","sun","reverseSun","angle","lux","hybrid","solar","timeSolar"].includes(mode), side+"Mode");
    if (r.holiday && r.holidayEntity && r.holidayPolicy === "custom") {
      const time = r[isOpen ? "holidayOpenTime" : "holidayCloseTime"];
      requireValue(/^([01]\d|2[0-3]):[0-5]\d$/.test(time),side+"Time");
      triggers.push({trigger:"time",at:time+":00",id:side+"_holiday"});
      addChoice(side+"_holiday",[holiday],isOpen ? "open_cover" : "close_cover");
      checks.push("not "+holiday);
    }
    if (mode === "off") continue;
    if (["time","hybrid","timeSolar"].includes(mode)) {
      const helper = r[side+"Clock"];
      const time = r[side+"Time"];
      if (helper) entity(helper, ["input_datetime"], side+"Clock");
      else requireValue(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(time), side+"Time");
      triggers.push({trigger:"time", at:helper || (time.length === 5 ? time+":00" : time), id:side});
      if (["hybrid","timeSolar"].includes(mode)) {
        const clock = helper ? "states('" + helper + "')[:8]" : "'" + (time.length === 5 ? time+":00" : time) + "'";
        checks.push("now().strftime('%H:%M:%S') >= " + clock);
        if (helper) checks.push("has_value('" + helper + "')");
      }
    }
    if (mode === "sun" || mode === "reverseSun") {
      const offset = number(r[side+"Offset"], -120,120,side+"Offset");
      triggers.push({trigger:"sun",event:(isOpen === (mode === "sun")) ? "sunrise" : "sunset",offset:offset*60,id:side});
    }
    if (mode === "angle" || mode === "hybrid" || mode === "lux") {
      const lux = mode === "lux", key = side + (lux ? "Lux" : "Angle");
      const source = lux ? "states(" + entity(r[side+"Sensor"], ["sensor"], side+"Sensor") + ")" : solar;
      const helper = r[key+"Helper"];
      const threshold = helper ? "states(" + entity(helper, ["input_number"],key+"Helper") + ")" :
        String(number(r[key], lux ? 0 : -12, lux ? 1000000 : 90,key));
      const condition = compare(source,sign,threshold);
      triggers.push({trigger:"template",value_template:template(condition),id:side});
      checks.push(condition);
    }
    if (["solar","timeSolar"].includes(mode)) {
      const match = solarRange(side).entry;
      triggers.push({trigger:"template",value_template:template(match),id:side});
      checks.push(match);
    }
    addChoice(side, checks, isOpen ? "open_cover" : "close_cover");
  }
  const tracked = tracksShading(r);
  const marker = markerId(cover);
  const mark = active => ({action:"input_boolean.turn_" + (active ? "on" : "off"), target:{entity_id:marker}});
  let exitAllowed = "false";
  if (tracked) {
    // A scheduled open/close supersedes the previous shading cycle.
    for (const choice of choices) choice.sequence.push(mark(false));
  }
  if (r.shade) {
    requireValue(["azimuth","legacy","independent"].includes(r.shadeMode),"shadeMode");
    requireValue(["hold","position"].includes(r.shadeExit),"shadeExit");
    const conditions = [], exits = [];
    let outside;
    const independent = r.shadeMode === "independent";
    if (r.tempEntity || r.shadeMode === "legacy") {
      const temp = entity(r.tempEntity,["sensor","weather"],"tempEntity");
      const weather = r.tempEntity.startsWith("weather.");
      const raw = weather ? "state_attr("+temp+",'temperature')" : "states("+temp+")";
      const unit = "state_attr("+temp+",'"+(weather?"temperature_unit":"unit_of_measurement")+"')";
      const value = "(("+raw+"|float(0) - 32) * 5/9 if "+unit+" == '°F' else "+raw+")";
      const valid = "has_value("+temp+") and is_number("+raw+")";
      if (independent) {
        const lo = number(r.tempStart,-80,80,"tempStart"), hi = number(r.tempEnd,-80,80,"tempEnd");
        requireValue(lo < hi,"tempEnd");
        const match = "("+lo+" <= ("+value+"|float(0)) <= "+hi+")";
        conditions.push("("+valid+" and "+match+")"); exits.push("("+valid+" and not "+match+")");
      } else conditions.push(valid,compare(value,">",number(r.tempLimit,-80,80,"tempLimit")));
    }
    if (independent) {
      for (const axis of ["az","el"]) {
        const id = r[axis+"Entity"];
        if (!id) continue;
        const isAz = axis === "az", name = isAz ? "azimuth" : "elevation";
        const source = entity(id,["sun","sensor"],axis+"Entity");
        const raw = id.startsWith("sun.") ? "state_attr("+source+",'"+name+"')" : "states("+source+")";
        const low=isAz?0:-90, high=isAz?360:90;
        let a=number(r[axis+"Start"],low,high,axis+"Start"), b=number(r[axis+"End"],low,high,axis+"End");
        if(isAz){a%=360;b%=360;}
        requireValue(isAz?a!==b:a<b,axis+"End");
        const n="(("+raw+"|float(0))"+(isAz?" % 360":"")+")";
        const valid="has_value("+source+") and is_number("+raw+") and "+low+" <= ("+raw+"|float(0)) <= "+high;
        const match="("+n+" >= "+a+(a<b?" and ":" or ")+n+" <= "+b+")";
        conditions.push("("+valid+" and "+match+")"); exits.push("("+valid+" and not "+match+")");
      }
      outside="("+exits.join(" or ")+") and not ("+conditions.join(" or ")+")";
      if (!conditions.length) outside="false";
    } else if (r.shadeMode === "legacy") {
      conditions.push(compare("states("+entity(r.luxEntity,["sensor"],"luxEntity")+")",">",number(r.luxLimit,0,1000000,"luxLimit")),
        compare(solar,">",number(r.altitude,-12,90,"altitude")));
    } else {
      const range=solarRange(); conditions.push(range.entry);outside=range.exit;
    }
    const shadeCondition = "("+(conditions.join(independent?" or ":" and ")||"false")+")";
    const holidayShade = r.holidayPolicy === "custom" && !r.holidayShade ? "not "+holiday : "true";
    for(const entry of independent?conditions:[shadeCondition])
      triggers.push({trigger:"template",value_template:template(entry),id:"shade"});
    const target = number(r.target,0,100,"target");
    requireValue(Number.isInteger(target),"target");
    addChoice("shade", [holidayShade,shadeCondition,...(tracked ? ["is_state('"+marker+"','off')"] : [])], "set_cover_position", {position:target});
    if (tracked) {
      choices.at(-1).sequence.push(mark(true));
      const position = number(r.exitPosition,0,100,"exitPosition");
      requireValue(Number.isInteger(position),"exitPosition");
      const pendingOutside = "is_state('"+marker+"','on') and has_value("+c+") and "+outside;
      if(independent){
        // Each source leaving its own range is an end event. A source already
        // outside when another source starts shading must not immediately end it.
        const endTests=[];
        exits.forEach((exit,index)=>{
          const id="shade_end_"+index;
          triggers.push({trigger:"template",value_template:template(exit),id});
          endTests.push("(trigger.id == '"+id+"' and "+exit+")");
        });
        triggers.push({trigger:"homeassistant",event:"start",id:"shade_end"});
        exitAllowed="(is_state('"+marker+"','on') and has_value("+c+") and ("+
          ["(trigger.id == 'shade_end' and "+outside+")",...endTests].join(" or ")+"))";
      }else{
        for (const trigger of [{trigger:"template",value_template:template(pendingOutside)}, {trigger:"homeassistant",event:"start"}])
          triggers.push({...trigger,id:"shade_end"});
        exitAllowed = "(trigger.id == 'shade_end' and "+pendingOutside+")";
      }
      choices.push({conditions:template(exitAllowed),sequence:[
        {if:[{condition:"template",value_template:template([...gate,holidayShade].join(" and "))}],
          then:[{action:"cover.set_cover_position",target:{entity_id:cover},data:{position}}]},
        mark(false)
      ]});
    }
  }
  requireValue((r.pause === "midnight" || /^\d{1,4}$/.test(r.pause) && +r.pause <= 1440), "pause");
  const manual = "trigger.id in ['manual','motion']";
  if (r.pause !== "0") {
    triggers.push({trigger:"event",event_type:"call_service",event_data:{domain:"cover"},id:"manual"},
      {trigger:"state",entity_id:cover,id:"motion"});
    const seconds = r.pause === "midnight" ? template("((today_at('00:00') + timedelta(days=1)) - now()).total_seconds()|round(0,'ceil')|int") : Number(r.pause)*60;
    choices.unshift({conditions:template(manual),sequence:[...(tracked ? [mark(false)] : []),{delay:{seconds}}]});
  }
  // A disabled or empty policy still needs a syntactically valid trigger and action.
  if (!triggers.length) triggers.push({trigger:"homeassistant",event:"start",id:"idle"});
  const moving = "trigger.from_state is not none and trigger.to_state is not none and trigger.from_state.state not in ['unknown','unavailable'] and trigger.to_state.state in ['opening','closing','open','closed'] and (trigger.from_state.state != trigger.to_state.state or trigger.from_state.attributes.get('current_position') != trigger.to_state.attributes.get('current_position'))";
  const explicit = "trigger.id == 'manual' and trigger.event.context.user_id is not none and trigger.event.data.service in ['open_cover','close_cover','stop_cover','toggle','set_cover_position'] and "+c+" in ([trigger.event.data.service_data.get('entity_id')] if trigger.event.data.service_data.get('entity_id') is string else trigger.event.data.service_data.get('entity_id',[]) or [])";
  const physical = "trigger.id == 'motion' and "+moving+" and trigger.to_state.context.parent_id is none and (trigger.to_state.context.user_id is not none or this.attributes.current == 0)";
  // A short guard after automatic travel absorbs uncorrelated device position reports.
  for (const choice of choices.filter(x => (x.sequence[0].action?.startsWith("cover.") || x.sequence[0].if) && r.pause !== "0")) {
    choice.sequence.push({delay:{seconds:2}}, {wait_template:template("states("+c+") not in ['opening','closing']"),timeout:"00:03:00",continue_on_timeout:true}, {delay:{seconds:1}});
  }
  const allowed = exitAllowed + " or (" + explicit + ") or (" + physical + ") or (" + gate.join(" and ") +
    " and not (" + manual + ") and this.attributes.current == 0 and trigger.id != 'idle' and not trigger.id.startswith('shade_end'))";
  return {alias:t("automationName")+" · "+cover, description:t("managed"),mode:"restart",initial_state:r.enabled,variables:{msc_schema:1,msc_cover:cover,msc_rules:r},
    triggers, conditions:[{condition:"template",value_template:template(allowed)}], actions:choices.length?[{choose:choices}]:[{stop:t("off")}]};
}
