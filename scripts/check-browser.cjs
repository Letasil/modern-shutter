// Exercise the shipped bundle in Chromium against a synthetic HA connection.
const assert = require("node:assert/strict");
const modulePath=process.env.MSC_TEST_MODULE || "dist/modern-shutter.js";
const puppeteer = require("puppeteer-core");
(async () => {
  const browser = await puppeteer.launch({ executablePath:process.env.CHROME_BIN || "/usr/bin/google-chrome", args:["--no-sandbox"] });
  try {
    const page = await browser.newPage();
    await page.setViewport({width:360,height:780,isMobile:true,hasTouch:true});
    await page.setContent('<meta name="viewport" content="width=device-width"><modern-shutter></modern-shutter>');
    await page.evaluate(()=>{const base=document.createElement("base");base.href="https://ha.example/";document.head.append(base);});
    await page.addScriptTag({path:modulePath});
    const result = await page.evaluate(async () => {
      const id="cover.office", marker="msc_shade_office", calls=[], errors=[];
      window.addEventListener("error",e=>errors.push(e.message));
      let config, created;
      const h={language:"de",user:{is_admin:true},states:{
        [id]:{entity_id:id,state:"open",attributes:{current_position:65,supported_features:15}},
        "sensor.outdoor":{entity_id:"sensor.outdoor",state:"29",attributes:{}},
        "sun.sun":{entity_id:"sun.sun",state:"above_horizon",attributes:{azimuth:180}},
        "weather.home":{entity_id:"weather.home",state:"sunny",attributes:{temperature:22,temperature_unit:"°C"}}
      }, callService:(...args)=>calls.push(args),
        callApi:async(method,path,body)=>{
          if(method==="POST"){config=body;return;}
          if(!config)throw {status_code:404};return config;
        },callWS:async req=>{
          if(req.type==="input_boolean/list")return created?[created]:[];
          if(req.type==="config/entity_registry/get") return {unique_id:marker,platform:"input_boolean"};
          return created={id:marker,name:req.name};
        }};
      const probe=document.createElement("modern-shutter");
      probe.setAttribute("preview","");
      document.body.append(probe);
      let startOn=false,writes=0;
      let flags={enabled:true,shade:false};
      const check=(state,expected,owner="msc_v1_office")=>{
        const states={...h.states};
        if(state)states["automation.renamed"]={entity_id:"automation.renamed",state,attributes:{id:owner}};
        probe.hass={...h,states,callApi:async (method,path,data)=>{
          if(path.startsWith("states/"))return states[path.slice(7)];
          if(method==="POST"){writes++;startOn=data.initial_state;return;}
          return {initial_state:startOn,variables:{msc_schema:1,msc_cover:id,msc_rules:{schema:1,week:[],...flags}}};
        }};
        const notice=probe.shadowRoot.querySelector(".automation-conflict");
        if(expected!==undefined && (notice.hidden===expected || !notice.textContent.includes("Regeln aktiv")))throw Error("Automation warning: "+state);
      };
      for(flags of [{enabled:true},{shade:true},{enabled:true,shade:true},{enabled:false,shade:false}]){
        probe.setConfig({entity:id,showAuto:false});
        check("off");
        await new Promise(resolve=>setTimeout(resolve,0));
        check("off",!!(flags.enabled||flags.shade));
        check("on",false);check("off",false,"msc_v1_other");
        check("unavailable",false);check("unknown",false);check(null,false);
      }
      flags={enabled:true};
      probe.setConfig({entity:id});
      check("off");
      await new Promise(resolve=>setTimeout(resolve,0));
      const notice=probe.shadowRoot.querySelector(".automation-conflict"),enable=notice.querySelector("button");
      if(!enable.hidden)throw Error("Live action available in preview");
      probe.removeAttribute("preview");
      check("off",true);
      if(enable.hidden || enable.disabled)throw Error("Missing activation button");
      enable.click();enable.click();
      await new Promise(resolve=>setTimeout(resolve,0));
      if(!startOn || writes!==1)throw Error("Start state not persisted");
      if(!enable.disabled || notice.hidden || JSON.stringify(calls)!==JSON.stringify([["automation","turn_on",{entity_id:"automation.renamed"}]]))throw Error("Wrong target or duplicate activation");
      calls.length=0;
      check("on",false);check("off",true);
      probe.hass={...probe._hass,callService:async()=>{throw Error("denied")}};
      enable.click();
      await new Promise(resolve=>setTimeout(resolve,0));
      if(notice.hidden || notice.querySelector("small").hidden || enable.disabled)throw Error("No retry after failure");
      check("off",true);
      enable.click();
      await new Promise(resolve=>setTimeout(resolve,0));
      if(writes!==1)throw Error("Redundant configuration write");
      check("on",false);
      if(calls.length!==1 || !notice.querySelector("small").hidden)throw Error("Retry failed");
      calls.length=0;
      check("off",false,"msc_v1_other");
      enable.click();
      if(calls.length)throw Error("Unrelated automation changed");
      probe.remove();
      const card=document.querySelector("modern-shutter");
      card.setConfig({entity:id});card.hass=h;
      const root=card.shadowRoot;
      for(const button of root.querySelectorAll("[data-menu]")){
        if(button.textContent.trim() || !button.querySelector("ha-icon") || !button.getAttribute("aria-label"))throw Error("Expected an accessible icon-only menu button");
      }
      if(root.querySelectorAll("main>header [data-menu]").length!==2 || root.querySelectorAll(".travel-rail [data-svc]").length!==3 || root.querySelectorAll(".extras [data-preset]").length!==4)throw Error("Standard card differs from preview");
      root.querySelector('[data-svc="open_cover"]').click();
      window.card=card;window.commands=calls;
      root.querySelector('[data-menu="settings"]').click();
      const until=async fn=>{for(let i=0;i<100;i++){if(fn())return;await new Promise(r=>setTimeout(r,20));}throw Error("Form timeout")};
      await until(()=>root.querySelector("modern-shutter-rule-form")?.shadowRoot.querySelector("form"));
      const panel=root.querySelector("modern-shutter-rule-form").shadowRoot;
      const get = label=>panel.querySelector('[aria-label="'+label+'"]');
      function edit(label,value){const el=get(label);el.value=value;el.dispatchEvent(new Event("input"));el.dispatchEvent(new Event("change"));}
      function choose(root,label,value){
        const dropdown=root.querySelector('input[aria-label="'+label+'"]').closest(".entity-dropdown");
        dropdown.querySelector("button").click();
        dropdown.querySelector('[data-entity="'+value+'"]').click();
      }
      function options(root,label){
        const dropdown=root.querySelector('input[aria-label="'+label+'"]').closest(".entity-dropdown");
        const toggle=dropdown.querySelector("button");
        toggle.click();
        const entities=[...dropdown.querySelectorAll("[data-entity]")].map(x=>x.dataset.entity).filter(Boolean);
        toggle.click();
        return entities;
      }
      get("Beschattung aktiviert").click();
      edit("Beschattung nach","combined");
      if(get("Sonnenhöhe über (°)") || get("Helligkeitssensor"))throw Error("Unexpected azimuth inputs");
      choose(panel,"Außentemperaturquelle","sensor.outdoor");
      choose(panel,"Azimutquelle","sun.sun");
      edit("Nach Verlassen des Sonnenbereichs","position");edit("Endposition (% offen)","85");
      panel.querySelector(".apply").click();
      await until(()=>panel.querySelector("output").textContent);
      if(!config)throw Error(panel.querySelector("output").textContent);
      const editor=card.constructor.getConfigElement();editor.setConfig({entity:id,temperature:"sensor.outdoor",weather_entity:"weather.home"});editor.hass=h;document.body.append(editor);
      editor.shadowRoot.querySelector('[data-view="settings"]').open=true;
      await until(()=>editor.shadowRoot.querySelector("modern-shutter-rule-form")?.shadowRoot.querySelector("form"));
      const reopened=editor.shadowRoot.querySelector("modern-shutter-rule-form").shadowRoot;
      const legacyEditor=card.constructor.getConfigElement();legacyEditor.setConfig({entity:id,temperature:"weather.home"});legacyEditor.hass=h;document.body.append(legacyEditor);
      return {calls,errors,helper:created.id,width:document.documentElement.scrollWidth,
        target:reopened.querySelector('[aria-label="Endposition (% offen)"]').value,rule:config.variables.msc_rules,
        weatherSelectors:editor.shadowRoot.querySelectorAll('input[aria-label="Aktuelles Wetter (Entität)"]').length,
        ruleWeatherSelectors:reopened.querySelectorAll('input[aria-label="Aktuelles Wetter (Entität)"]').length,
        temperatureDomains:options(editor.shadowRoot,"Temperatur"),
        tempDomains:options(reopened,"Außentemperaturquelle"),
        migratedWeather:legacyEditor.config.weather_entity,migratedTemperature:legacyEditor.config.temperature,
        migratedWeatherSelectors:legacyEditor.shadowRoot.querySelectorAll('input[aria-label="Aktuelles Wetter (Entität)"]').length};
    });
    // HA pickers may be registered after the editor has already been used.
    // Updating an existing control must allow returning to its original value.
    await page.evaluate(() => {
      customElements.define("ha-entity-picker",class extends HTMLElement {});
      const editor=card.constructor.getConfigElement();
      editor.setConfig({entity:"cover.office",temperature:"sensor.original"});
      editor.hass={language:"en",states:{}};
      document.body.append(editor);
      const picker=[...editor.shadowRoot.querySelectorAll("ha-entity-picker")].find(el=>el.value==="sensor.original");
      const changes=[];
      editor.addEventListener("config-changed",e=>changes.push(e.detail.config.temperature));
      for(const value of ["sensor.other","sensor.other","sensor.original",undefined,"sensor.original"]){
        picker.dispatchEvent(new CustomEvent("value-changed",{detail:{value}}));
      }
      if(changes.join("|")!=="sensor.other|sensor.original||sensor.original")throw Error("Stale HA picker value");
      editor.remove();
    });
    assert.equal(result.width,360);assert.deepEqual(result.errors,[]);
    assert.equal(result.weatherSelectors,1);assert.equal(result.ruleWeatherSelectors,0);
    assert.deepEqual(result.temperatureDomains,["sensor.outdoor"]);
    assert.deepEqual(result.tempDomains,["sensor.outdoor"]);
    assert.equal(result.migratedWeather,"weather.home");assert.equal(result.migratedTemperature,undefined);
    assert.equal(result.migratedWeatherSelectors,1);
    assert.equal(result.calls[0][1],"open_cover");
    await page.evaluate(()=>card.shadowRoot.querySelector("dialog").close());
    const rect=await page.evaluate(()=>{const r=card.shadowRoot.querySelector(".shutter").getBoundingClientRect();return {x:r.x+r.width/2,y:r.y,h:r.height}});
    const badge=()=>page.evaluate(()=>{
      const reading=card.shadowRoot.querySelector(".icon-reading"), icon=reading.querySelector("ha-icon").getBoundingClientRect();
      const b=reading.querySelector(".amount").getBoundingClientRect();
      return {x:b.x+b.width/2,y:b.y+b.height/2,h:b.height,iconX:icon.x+icon.width/2,iconBottom:icon.bottom};
    });
    const rest=await badge();
    assert.ok(Math.abs(rest.x-rest.iconX)<1 && rest.y-rest.h/2>=rest.iconBottom-1);
    await page.mouse.move(rect.x,rect.y+rect.h/3);await page.mouse.down();await page.mouse.move(rect.x,rect.y+rect.h*.6);
    assert.equal(await page.evaluate(()=>commands.length),1);
    const during=await badge();
    assert.ok(Math.abs(rest.x-during.x)<1 && Math.abs(rest.y-during.y)<1 && during.h>1.3*rest.h);
    await page.mouse.up();
    assert.deepEqual(await badge(),rest);
    assert.equal(await page.evaluate(()=>commands.at(-1)[2].position),40);
    // Real touch input goes through the same Pointer Events path.
    const client=await page.createCDPSession();
    for(const [type,frac] of [["touchStart",.2],["touchMove",.75],["touchEnd",0]]) {
      await client.send("Input.dispatchTouchEvent",{type,touchPoints:type==="touchEnd"?[]:[{x:rect.x,y:rect.y+rect.h*frac}]});
    }
    assert.equal(await page.evaluate(()=>commands.at(-1)[2].position),25);
    assert.deepEqual(await badge(),rest);
    await page.evaluate(()=>{window.feedbackEvents=[];window.addEventListener("haptic",e=>feedbackEvents.push(e.detail));});
    for(const width of [155,220,340,500]){
      await page.evaluate(w=>{card.style.width=w+"px";},width);
      const measured=await page.evaluate(()=>{
        const root=card.shadowRoot,frame=root.querySelector("ha-card").getBoundingClientRect();
        return [...root.querySelectorAll("main button:not([hidden])")].every(button=>{
          const rect=button.getBoundingClientRect();
          return rect.width>0 && rect.left>=frame.left && rect.right<=frame.right+1 && rect.bottom<=frame.bottom;
        });
      });
      assert.ok(measured,"toolbar overflow at "+width);
    }
    await page.evaluate(()=>card.shadowRoot.querySelector('[data-menu="schedule"]').click());
    await page.waitForFunction(()=>card.shadowRoot.querySelector("dialog").open && !!card.shadowRoot.querySelector("modern-shutter-rule-form")?.shadowRoot.querySelector(".days"));
    const extra=await page.evaluate(()=>{
      card.shadowRoot.querySelector("dialog").close();
      const sample=document.createElement("modern-shutter");
      const hass={states:{},language:"en",locale:{language:"fr"}};
      sample.setConfig({...sample.constructor.getStubConfig(hass),language:"de",haptic:false,backgroundImage:"/local/test.jpg"});
      document.body.append(sample);sample.hass=hass;
      return {title:sample.shadowRoot.querySelector(".state").textContent,
        example:sample.shadowRoot.querySelector(".amount").textContent,disabled:sample.shadowRoot.querySelector("[data-svc]").disabled,
        haptic:feedbackEvents.at(-1),options:sample.getGridOptions(),
        image:sample.shadowRoot.querySelector("img").getAttribute("src")};
    });
    assert.equal(extra.title,"Aperçu");assert.match(extra.example,/60/);assert.ok(extra.disabled);
    assert.equal(extra.image,"https://ha.example/local/test.jpg");assert.equal(extra.haptic,"selection");assert.equal(extra.options.rows,"auto");
    assert.equal(result.target,"85");assert.equal(result.rule.azEntity,"sun.sun");
    assert.equal(result.helper,"msc_shade_office");
    await page.setViewport({width:768,height:1024,isMobile:true,hasTouch:true});
    await page.evaluate(()=>{card.style.width="100%";});
    const tablet=await page.evaluate(()=>{
      const root=card.shadowRoot, btns=[...root.querySelectorAll("main button:not([hidden])")];
      return btns.map(b=>[b.getBoundingClientRect().height,b.title,b.getBoundingClientRect().right]);
    });
    assert.ok(tablet.every(([height,title,right])=>height>=26 && title && right<=768));
    await page.evaluate(()=>{
      const c=document.createElement("modern-shutter");document.body.append(c);
      c.setConfig({entity:"cover.shade",window_background:"weather",animate_background:true,weather_entity:"weather.home"});
      const states={"cover.shade":{entity_id:"cover.shade",state:"open",attributes:{current_position:50,supported_features:15}}};
      const image=()=>c.shadowRoot.querySelector(".backdrop-image");
      c.hass={language:"de",states};
      if(image().getAttribute("src"))throw Error("Missing sources must leave the background empty");
      const seen=new Set();
      for(const weather of ["sunny","cloudy","rainy","snowy"]){
        states["weather.home"]={entity_id:"weather.home",state:weather,attributes:{}};
        c.hass={language:"de",states};seen.add(image().src);
        if(image().parentElement.dataset.effect!==weather || !image().closest(".shutter"))throw Error("Weather effect placement");
        if(getComputedStyle(image().parentElement.querySelector(".weather-front")).animationName!==({sunny:"none",rainy:"pane-rain",cloudy:"pane-clouds",snowy:"pane-snow"})[weather])throw Error("Missing scene animation");
      }
      if(seen.size!==4 || image().parentElement.dataset.motion!=="on")throw Error("Weather photo selection");
      for(const rising of [true,false]){
        states["sun.sun"]={entity_id:"sun.sun",state:"above_horizon",attributes:{elevation:2,rising}};
        c.setConfig({entity:"cover.shade",window_background:"auto"});c.hass={language:"de",states};
        seen.add(image().src);
      }
      if(seen.size!==6)throw Error("Twilight scenes");
      c.setConfig({entity:"cover.shade",window_background:"off"});
      if(!image().hidden || image().getAttribute("src"))throw Error("Disabled backdrop");
    });
    await page.evaluate(async()=>{
      const panel=document.createElement("modern-shutter-rule-form");
      document.body.append(panel);
      const h={language:"de",user:{is_admin:true},states:{},callApi:async()=>({variables:{msc_schema:1,msc_cover:"cover.test",msc_rules:{
        schema:1,enabled:true,pause:"midnight",shade:true,shadeMode:"independent",azEntity:"sun.sun",elEntity:"sun.sun",tempEntity:"sensor.temperatur"
      }}})};
      await panel.setup(h,"cover.test","settings");
      const root=panel.shadowRoot,pairs=[...root.querySelectorAll(".range-pair")];
      if(pairs.length!==2 || root.querySelector("input[type=number]"))throw Error("Solar range pairs missing");
      if(/Bedingungen und Fahrpause|Feriensperre|Anwesenheit/.test(root.textContent))throw Error("Removed controls visible");
      for(const pair of pairs){
        const [start,end]=pair.querySelectorAll("input");
        start.value=start.max;start.dispatchEvent(new Event("input"));
        if(start.valueAsNumber>end.valueAsNumber)throw Error("Range crossed");
      }
      panel.remove();
    });
    await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
    await page.emulateMediaFeatures([{name:"prefers-reduced-motion",value:"no-preference"}]);
    await page.evaluate(()=>{
      const sample=document.createElement("modern-shutter");document.body.append(sample);
      const id="cover.motion", weather="weather.mobile";
      sample.setConfig({entity:id,weather_entity:weather,animate_background:true});
      sample.hass={language:"de",user:{is_admin:true},states:{
        [id]:{entity_id:id,state:"open",attributes:{current_position:65,supported_features:15}},
        [weather]:{entity_id:weather,state:"rainy",attributes:{}}
      },callApi:async()=>({initial_state:true,variables:{msc_schema:1,msc_cover:id,msc_rules:{schema:1,appearance:{animate_background:false}}}})};
      window.motionSample=sample;
    });
    await page.waitForFunction(()=>motionSample.ruleActive===true);
    await page.evaluate(()=>motionSample.scrollIntoView());
    const initial=await page.evaluate(()=>getComputedStyle(motionSample.shadowRoot.querySelector(".weather-front")).transform);
    await page.waitForFunction(initial=>{
      const {animationName,animationPlayState,transform}=getComputedStyle(motionSample.shadowRoot.querySelector(".weather-front"));
      return animationName==="pane-rain" && animationPlayState==="running" && transform!==initial;
    },{timeout:5000},initial);
    await page.emulateMediaFeatures([{name:"prefers-reduced-motion",value:"reduce"}]);
    assert.equal(await page.evaluate(()=>getComputedStyle(motionSample.shadowRoot.querySelector(".weather-front")).animationName),"none");
    await page.setViewport({width:1280,height:840});
    await page.setContent("<main></main>");
    await page.addScriptTag({path:modulePath});
    await page.evaluate(()=>{
      const group=document.createElement("modern-shutter"),calls=[];
      const h={language:"de",themes:{darkMode:true},states:{
        "cover.a":{entity_id:"cover.a",state:"open",attributes:{current_position:50,supported_features:143,device_class:"blind"}},
        "cover.b":{entity_id:"cover.b",state:"closed",attributes:{current_position:0,supported_features:15}},
        "binary_sensor.window":{state:"on"}},callService:(...args)=>calls.push(args)};
      group.setConfig({compact:true,labels:false,show_presets:true,slats_color_dark:"#334455",entities:[
        {entity:"cover.a",window_sensor:"binary_sensor.window",block_close_if_open:true},{entity:"cover.b",cover_type:"curtain_left"}]});
      document.body.append(group);group.hass=h;
      const [a,b]=group.shadowRoot.querySelectorAll("modern-shutter");
      if(a.shadowRoot.querySelector(".tilt").hidden || !b.shadowRoot.querySelector(".tilt").hidden)throw Error("Tilt capabilities");
      if(a.shadowRoot.querySelector(".shutter").style.getPropertyValue("--slats_color")!=="#334455")throw Error("Dark palette");
      if(a.shadowRoot.querySelector("[data-svc]").textContent.trim())throw Error("Icon only travel control");
      group.shadowRoot.querySelector('[data-action="close_cover"]').click();
      if(calls.length)throw Error("Group guard failed");
      group.shadowRoot.querySelector('[data-action="open_cover"]').click();
      if(calls.length!==2)throw Error("Group open");
      if(b.shadowRoot.querySelector(".shutter").getAttribute("aria-orientation")!=="horizontal")throw Error("Curtain drag axis");
    });
    await page.emulateMediaFeatures([{name:"prefers-reduced-motion",value:"reduce"}]);
    await page.evaluate(async()=>{
      const config={entity:"cover.parity",name:"Büro",weather_entity:"weather.home"};
      const h={language:"de",states:{"cover.parity":{state:"open",entity_id:config.entity,attributes:{current_position:65,supported_features:15}},"weather.home":{state:"rainy",attributes:{}}}};
      if(customElements.get("modern-shutter-lab") || window.customCards.some(card=>card.type.includes("lab")))throw Error("Lab registration");
      const standard=document.createElement("modern-shutter");
      standard.setConfig(config);standard.hass=h;document.body.append(standard);
      if(standard.shadowRoot.querySelector(".pane").dataset.scene!=="rainy")throw Error("Live weather missing");
      standard.remove();
    });
    await page.setRequestInterception(true);
    page.on("request",request=>{
      if(request.url()==="https://ha.example/local/window-test.svg")
        return request.respond({contentType:"image/svg+xml",body:'<svg xmlns="http://www.w3.org/2000/svg" width="12" height="8"><rect width="12" height="8" fill="green"/></svg>'});
      return request.continue();
    });
    await page.evaluate(async()=>{
      const cover="cover.look";
      let stored=null;
      const hass={language:"de",user:{is_admin:true},states:{[cover]:{entity_id:cover,state:"open",attributes:{current_position:65,supported_features:15}}},
        callApi:async(method,path,value)=>{
          if(method==="POST")stored=structuredClone(value);
          if(!stored)throw {status_code:404};
          return structuredClone(stored);
        }};
      const until=async fn=>{for(let i=0;i<200;i++){if(fn())return;await new Promise(r=>setTimeout(r,10));}throw Error("Appearance timeout");};
      const make=()=>{const c=document.createElement("modern-shutter");c.setConfig({entity:cover});document.body.append(c);c.hass=hass;return c;};
      let c=make();
      for(const [color,scene] of [["sage","night"],["burgundy","customImage"]]){
        const root=c.shadowRoot;
        root.querySelector('[data-menu="settings"]').click();
        const panel=root.querySelector("modern-shutter-rule-form").shadowRoot;
        await until(()=>panel.querySelector(".apply"));
        const change=(name,value)=>{const el=panel.querySelector('[aria-label="'+name+'"]');el.value=value;el.dispatchEvent(new Event("change"));};
        change("Rollofarbe",color);change("Fensterhintergrund",scene);
        if(scene==="customImage")change("Hintergrundbild (Bild-URL oder /local/…)","https://ha.example/local/window-test.svg");
        if(root.querySelector(".pane").dataset.scene!==scene)throw Error("Live scene");
        panel.querySelector(".apply").click();
        await until(()=>stored?.variables.msc_rules.appearance?.rollo_color===color && !panel.querySelector("fieldset").disabled);
        root.querySelector("dialog").close();c.remove();c=make();
        await until(()=>c.shadowRoot.querySelector(".pane").dataset.scene===scene);
        const frame=c.shadowRoot.querySelector(".shutter");
        if(frame.style.getPropertyValue("--slats_color")!==({sage:"#97a58d",burgundy:"#804453"})[color])throw Error("Restored shutter color");
        if(scene==="customImage")await until(()=>frame.querySelector("img").naturalWidth===12 && !frame.querySelector("img").hidden);
      }
      c.preview=true;
      const holder=document.createElement("div");document.body.append(holder);holder.append(c);
      for(const width of [180,260,700]){
        holder.style.width=width+"px";
        const box=c.getBoundingClientRect(),frame=c.shadowRoot.querySelector(".shutter").getBoundingClientRect();
        if(box.width>Math.min(width,340)+1 || frame.width>179 || frame.width<70 || c.shadowRoot.querySelector("main").scrollWidth>box.width+1)throw Error("Preview dimensions "+width);
      }
      holder.remove();
    });
    await page.emulateMediaFeatures([{name:"prefers-reduced-motion",value:"no-preference"}]);
    for(const scene of ["rainy","snowy","night","cloudy","customImage"]){
      const pane=await page.evaluateHandle(async scene=>{
        let c=document.querySelector("#motion-fixture");
        if(!c){c=document.createElement("modern-shutter");c.id="motion-fixture";document.body.replaceChildren(c);}
        c.style.cssText="display:block;width:320px";
        c.setConfig({entity:"cover.scene",window_background:scene,backgroundImage:"https://ha.example/local/window-test.svg"});
        c.hass={language:"de",states:{"cover.scene":{state:"open",attributes:{current_position:100,supported_features:15}}}};
        const pane=c.shadowRoot.querySelector(".pane");
        if(scene==="customImage")await pane.querySelector("img").decode();
        return pane;
      },scene);
      const read=()=>page.evaluate(p=>{
        const overlay=getComputedStyle(p.querySelector(".weather-front")),photo=getComputedStyle(p.querySelector("img")),rect=p.getBoundingClientRect();
        return [overlay.transform,overlay.opacity,photo.transform,rect.x,rect.y,rect.width,rect.height];
      },pane);
      const a=await read(),before=await pane.asElement().screenshot();
      await new Promise(resolve=>setTimeout(resolve,240));
      const b=await read(),after=await pane.asElement().screenshot();
      assert.deepEqual(a.slice(3),b.slice(3));
      assert.equal(a[2],"none");assert.equal(b[2],"none");
      if(scene==="customImage")assert.ok(Buffer.from(before).equals(Buffer.from(after)));
      else assert.notDeepEqual(a.slice(0,2),b.slice(0,2));
      if(scene!=="customImage")assert.ok(!Buffer.from(before).equals(Buffer.from(after)),"Identical frames for "+scene);
      await pane.dispose();
    }
    console.log("Mobile card, cover commands, shading form, save and editor reload passed");
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
