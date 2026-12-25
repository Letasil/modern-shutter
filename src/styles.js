const styles = `
:host{display:block;color:var(--primary-text-color,#222831);font:inherit;--accent:var(--msc-accent,var(--primary-color,#528ac5));--line:color-mix(in srgb,currentColor 14%,transparent);--wash:color-mix(in srgb,currentColor 5%,transparent)}
*{box-sizing:border-box}ha-card{display:block;overflow:hidden;position:relative;border:1px solid var(--line);border-radius:26px;
background:radial-gradient(ellipse at 95% 0%,color-mix(in srgb,var(--accent) 22%,transparent),transparent 63%),linear-gradient(135deg,#ffffff12,transparent),color-mix(in srgb,var(--ha-card-background,var(--card-background-color,#f4f6fa)) 83%,transparent);
backdrop-filter:blur(14px) saturate(135%);-webkit-backdrop-filter:blur(14px) saturate(135%);box-shadow:inset 0 1px 0 #ffffff45,0 8px 24px #071c1718;color:inherit}
main{padding:clamp(16px,5%,26px)}header,.hero,.controls,.position,summary,.toggle{display:flex;align-items:center;gap:10px}
header ha-icon{color:var(--accent)}h2{font-size:1.08rem;line-height:1.3;margin:0;overflow-wrap:anywhere}
.hero{justify-content:space-between;min-height:112px}.reading{font-size:clamp(2.6rem,12cqw,4rem);line-height:1;letter-spacing:-.06em;font-weight:500;font-variant-numeric:tabular-nums}.reading small{font-size:.42em;letter-spacing:0;margin-left:.15em}
.automation-conflict button,.automation-conflict small{grid-column:1/-1;min-width:0;white-space:normal;overflow-wrap:anywhere;font-size:inherit}
.automation-conflict button{background:linear-gradient(145deg,#ffffff22,#ffffff08),#ed9b291a;border-color:#e89a3870;font-weight:600;min-height:44px}
.automation-conflict{display:grid;grid-template-columns:20px minmax(0,1fr);align-items:center;gap:8px;margin:10px 0;padding:9px 11px;border:1px solid #e89a3866;background:linear-gradient(135deg,#ffbf5029,#ed912015);border-radius:14px;box-shadow:inset 0 1px #ffffff20;backdrop-filter:blur(10px);font-size:.84rem;line-height:1.4;overflow-wrap:anywhere;text-align:start}
.automation-conflict svg{flex:none;width:20px;height:20px;color:color-mix(in srgb,#ed9b29 75%,currentColor)}
.state,output,p,.version{font-size:.84rem;color:var(--secondary-text-color,inherit)}.state{margin-top:.45rem}
.window{position:relative;width:66px;height:79px;border:3px solid color-mix(in srgb,var(--accent) 58%,transparent);border-radius:10px;overflow:hidden;background:linear-gradient(145deg,#bce5d777,#fff2);box-shadow:0 5px 14px #1233,inset 0 0 0 2px #fff4}
.window:before{content:'';position:absolute;inset:0 48%;background:#ffffff80}.blind{position:absolute;inset:0 0 auto;height:calc(100% - var(--opening,0%));min-height:6px;background:repeating-linear-gradient(to bottom,var(--accent) 0 4px,color-mix(in srgb,var(--accent) 65%,white) 4px 6px);border-bottom:2px solid var(--accent);transition:height .35s}
.controls{gap:6px}.controls button{flex:1;min-width:0;display:grid;place-items:center;gap:2px;font-size:.78rem}.controls ha-icon{--mdc-icon-size:19px}
button,select,input{font:inherit;color:inherit}button,select,input:not([type=checkbox]):not([type=range]){border:1px solid var(--line);border-radius:11px;background:var(--wash);padding:8px 10px}button{cursor:pointer;min-height:42px;box-shadow:inset 0 1px #ffffff24}button:hover:enabled{background:color-mix(in srgb,var(--accent) 15%,transparent)}button:disabled,input:disabled{opacity:.45;cursor:default}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}input[type=range],input[type=checkbox]{accent-color:var(--accent)}.position{margin-top:14px}.position input[type=range]{flex:1;min-width:0}.position input[type=number]{width:5em;text-align:center}.metrics{display:flex;flex-wrap:wrap;gap:6px}.metrics span{padding:4px 9px;font-size:.74rem;border-radius:999px;background:var(--wash);margin-top:10px}
details{border-top:1px solid var(--line);padding:0 16px}summary{cursor:pointer;min-height:48px;font-size:.89rem;font-weight:550;list-style:none}summary::-webkit-details-marker{display:none}summary:before{content:'▸';color:var(--accent)}details[open]>summary:before{content:'▾'}.version{margin-left:auto;font-size:.69rem;font-weight:400}
fieldset{border:0;padding:0;margin:0;min-width:0}h4{margin:18px 0 8px;font-size:1rem}.field{display:grid;gap:4px;margin:10px 0;font-size:.9rem}.field input,.field select,.field ha-entity-picker{width:100%;min-width:0}.field option{background:var(--card-background-color,Canvas);color:var(--primary-text-color,CanvasText)}
.toggle{display:flex;justify-content:space-between}.toggle input{width:20px;height:20px}.days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}.days button{padding:4px 0}.days button[aria-pressed=true],.apply{background:color-mix(in srgb,var(--accent) 27%,transparent)}.apply{width:100%;margin:15px 0 5px}output:not(:empty){display:block;padding:9px 0}.editor{padding:4px 8px}form{padding:0 0 12px}

@media(prefers-reduced-motion:reduce){.blind{transition:none}}

.entity-dropdown{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px}
.entity-dropdown>button{width:44px;min-height:44px;padding:0}
.entity-dropdown>[role=listbox]{grid-column:1/-1;max-block-size:12rem;overflow:auto;overscroll-behavior:contain}
.entity-dropdown [role=option]{display:block;width:100%;min-height:44px;text-align:start;padding:6px 10px;overflow-wrap:anywhere;backdrop-filter:none}
.entity-dropdown [role=option]:is([data-active],[aria-selected=true]){background:color-mix(in srgb,var(--accent) 25%,transparent)}

[hidden]{display:none!important}header h2{flex:1}.tool{display:grid;place-items:center;min-height:38px;min-width:38px;padding:5px;border-radius:8px;--mdc-icon-size:19px}
.shutter[data-unknown] .slats{visibility:hidden}.controls{direction:ltr}.menu-tools{display:flex;gap:3px;align-self:end;margin-inline-start:3px}.controls .menu-tools .tool{width:36px;height:40px;min-width:0;min-height:0;flex:none;padding:0;border-radius:12px;--mdc-icon-size:18px}.controls>[data-svc]{padding-inline:3px}.controls{justify-content:flex-end}
ha-card{container-type:inline-size;isolation:isolate}main{position:relative}
.backdrop-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.34;pointer-events:none}
.stage{display:grid;place-items:center;padding:clamp(20px,7cqw,30px) 0 17px}
.shutter{position:relative;width:min(78%,272px);aspect-ratio:1.04;touch-action:none;user-select:none;cursor:ns-resize;
  border:solid #aab4b4;border-width:2px 4px 5px;border-radius:2px 2px 4px 4px;
  background:linear-gradient(125deg,#75808e33,#d7dde84a 52%,#65717e26);
  box-shadow:inset 2px 0 2px #20343055,inset -2px 0 2px #20343044,0 6px 12px #20363226}
.roller-head{position:absolute;z-index:3;inset:-9px -8px auto;height:clamp(12px,4cqw,19px);border:1px solid #939f9e;border-radius:3px 3px 4px 4px;
  background:linear-gradient(#fbfcfc,#e6ebeb 48%,#b4bdbd 73%,#e0e5e5 82%,#879393);box-shadow:0 2px 3px #16252544}
.slats{position:absolute;z-index:1;inset:0 0 auto;height:calc(100% - var(--opening,50%));min-height:4px;
  background:repeating-linear-gradient(0deg,#869592 0 1px,#c3cecb 1px 5px,#e6eceb 6px 7px);border-bottom:3px solid #8e9b99;box-shadow:0 2px 4px #20332f38}
.icon-reading{display:grid;justify-items:center;align-content:center;gap:2px;flex:0 0 auto;min-width:42px}.icon-reading ha-icon{display:block}.amount{display:inline-flex;align-items:center;justify-content:center;min-height:17px;padding:1px 5px;border-radius:999px;background:color-mix(in srgb,var(--card-background-color,#f7f8fb) 86%,transparent);font-size:.68rem;line-height:1;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}.amount:empty,.state:empty{display:none}.state{margin:0 0 8px}.shutter[aria-disabled=true]{cursor:default}
button,.editor-panels summary{border:1px solid color-mix(in srgb,currentColor 16%,transparent);border-top-color:#ffffff69;
  background:linear-gradient(155deg,#ffffff38,transparent 58%),color-mix(in srgb,var(--accent) 10%,transparent);
  -webkit-backdrop-filter:blur(10px) saturate(135%);backdrop-filter:blur(10px) saturate(135%);
  box-shadow:inset 0 1px 0 #ffffff66,inset 0 -1px 0 #152b2114,0 3px 8px #13281e16}
.controls{flex-wrap:wrap;align-items:stretch}.controls .menu-tools{align-self:stretch}.controls .menu-tools .tool{display:grid;place-items:center;width:42px;height:42px;min-height:42px;padding:0;align-self:end}
.editor-panels details{border:0;padding:0;margin:8px 0}.editor-panels summary{border-radius:12px;padding:0 12px}
@container(max-width:450px){.controls>[data-svc]{flex:1 1 26%}.controls .menu-tools{flex:1 0 100%;justify-content:flex-end;margin:0}}
@container(max-width:250px){main{padding:10px}.controls{gap:4px}.controls button{font-size:.7rem;overflow-wrap:anywhere}.shutter{width:80%}}
dialog{box-sizing:border-box;width:min(92vw,480px);max-height:82dvh;margin:auto;padding:16px;border:1px solid var(--line);border-radius:22px;color:inherit;background:color-mix(in srgb,var(--card-background-color,#f4f6fa) 92%,transparent);backdrop-filter:blur(16px);box-shadow:0 18px 60px #10281f40}dialog::backdrop{background:#10241d66;backdrop-filter:blur(3px)}dialog .metrics{margin-bottom:8px}dialog header{justify-content:space-between}
.range-pair{margin:12px 0;font-size:.88rem}.range-track{position:relative;height:34px;direction:ltr;margin:0 8px}.range-track:before{content:"";position:absolute;inset:15px 0 auto;height:4px;border-radius:4px;background:var(--line)}.range-track input{position:absolute;inset:0;width:100%;margin:0;appearance:none;background:transparent;pointer-events:none}.range-track input::-webkit-slider-thumb{appearance:none;pointer-events:auto;background:var(--accent);width:20px;height:20px;border-radius:50%;border:2px solid Canvas;cursor:grab}.range-track input::-moz-range-thumb{pointer-events:auto;background:var(--accent);width:18px;height:18px;border-radius:50%;border:2px solid Canvas;cursor:grab}.range-track input:focus{z-index:1}.field bdi{float:inline-end;font-variant-numeric:tabular-nums}

ha-card{background:linear-gradient(145deg,#ffffff22,#ffffff07 54%),color-mix(in srgb,var(--ha-card-background,var(--card-background-color,#f4f6fa)) 90%,transparent)}
.icon-reading{inline-size:42px}.icon-reading .amount{transform-origin:center}.dragging .icon-reading .amount{transform:scale(1.45)}
.window-status{font-size:.75rem;color:var(--secondary-text-color);overflow-wrap:anywhere}
.controls .menu-tools{padding-inline-start:5px}.controls button,.controls .menu-tools .tool,.group-actions button{height:46px;border-radius:12px}.group-actions button{display:grid;place-items:center;gap:2px;color:var(--accent)}.group-actions button:disabled{color:var(--secondary-text-color)}
.controls>[data-svc]{height:46px;color:var(--accent)}.controls button:disabled,.extras button:disabled{color:var(--secondary-text-color,#90959b);filter:grayscale(1)}
button{transition:background .18s,box-shadow .18s,transform .12s}button:enabled:hover{transform:translateY(-1px)}button:enabled:active{transform:scale(.97)}
.shutter{border-color:var(--frame_color,#aeb4bb)}.roller-head{border-color:var(--frame_color,#aeb4bb)}
.slats{--slat:var(--slats_color,#bdc3ca);background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--slat) 70%,black) 0 1px,var(--slat) 1px 5px,color-mix(in srgb,var(--slat) 70%,white) 6px 7px);border-color:var(--slat);transition:height .25s,width .25s}
.dragging .slats{transition:none}.shutter[data-grid=true]:before{content:"";position:absolute;inset:0 49%;background:var(--frame_color,#aeb4bb)}
.shutter[data-type=roller] .slats{background:linear-gradient(90deg,#ffffff24,transparent,#0001),var(--fabric_color,var(--slats_color,#afb5c0))}
.shutter[data-type=venetian] .slats{background-size:100% 8px;opacity:calc(.5 + .5 * var(--tilt))}
.shutter[data-type^=curtain]{cursor:ew-resize}.shutter[data-type^=curtain] .slats{inset:0 auto 0 0;height:100%;width:calc(100% - var(--opening));min-height:0;border:0;background:repeating-linear-gradient(90deg,transparent 0 5px,#0003 10px,transparent 16px),var(--fabric_color,var(--slats_color,#adb4c1))}
.shutter[data-type=curtain_right] .slats{left:auto;right:0}.shutter[data-type=curtain] .slats{width:100%;clip-path:polygon(0 0,calc(50% - var(--opening)/2) 0,calc(50% - var(--opening)/2) 100%,calc(50% + var(--opening)/2) 100%,calc(50% + var(--opening)/2) 0,100% 0,100% 100%,0 100%)}
.extras,.group-actions{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.extras:has(:not([hidden])){margin-bottom:10px}.tilt{width:100%}.members{display:grid;gap:10px}.members.compact{grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr))}.collection h2:empty,.group-actions:empty{display:none}.collection h2,.group-actions{margin-bottom:8px}

@media(prefers-reduced-motion:no-preference){.shutter.moving .roller-head{box-shadow:0 2px 6px var(--accent)}}

.pane[data-scene=sunny],.pane[data-scene=desert]{background:radial-gradient(circle at 73% 24%,#fff5b4 0 5%,transparent 14%),linear-gradient(165deg,#679bd0,#c2e6ee 66%,#d5bb94)}
.pane[data-scene=night]{background:linear-gradient(165deg,#13182f,#24375b 64%,#465275)}
.pane[data-scene=rainy],.pane[data-scene=cloudy]{background:radial-gradient(ellipse at 24% 14%,#a3afbf,transparent 58%),linear-gradient(155deg,#465260,#748493 70%,#56695f)}
.pane[data-scene=snowy],.pane[data-scene=mountains]{background:linear-gradient(152deg,#8091a6,#dbe4ed 60%,#a2b7c8)}
.pane[data-scene=sky]{background:linear-gradient(170deg,#6092c0,#c9e6ef)}
.pane[data-scene=sunrise],.pane[data-scene=sunset]{background:linear-gradient(165deg,#67749c,#f6ba99 62%,#8d7783)}
.pane[data-scene=forest]{background:linear-gradient(154deg,#80977a,#3a624e 60%,#31473c)}
.pane[data-scene=sea],.pane[data-scene=lake],.pane[data-scene=waterfall]{background:linear-gradient(170deg,#a5c9d4,#8cc2c5 54%,#538994 60%,#3f6b83)}

.pane{position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit}.pane .backdrop-image{opacity:1}.shutter[data-grid=true]:before{z-index:1}.slats{z-index:2}
/* Keep the animations on two bounded layers over the stationary photo. */
.weather-layer{display:none;position:absolute;inset:0;pointer-events:none;z-index:1}
.pane:is([data-effect=rainy],[data-effect=snowy],[data-effect=night],[data-effect=cloudy],[data-effect=sky],[data-effect=fog],[data-effect=hail],[data-effect=sleet]) .weather-front,
.pane:is([data-effect=snowy],[data-effect=sleet],[data-effect=night]) .weather-back{display:block}
.pane:is([data-effect=rainy],[data-effect=sleet]) .weather-front{
 inset:-67px 0 0;
 background-image:radial-gradient(ellipse 1px 5px at 9% 15%,#deefffd6 40%,transparent 100%),
   radial-gradient(ellipse 1px 6px at 45% 36%,#deefffac 40%,transparent 100%),
   radial-gradient(ellipse .8px 4px at 83% 57%,#fffa 40%,transparent 100%),
   radial-gradient(ellipse .6px 3px at 63% 86%,#fff7 40%,transparent 100%);
 background-size:73px 67px;
 animation:pane-rain .65s linear infinite
}
.pane[data-weather=pouring] .weather-front{background-size:49px 67px;animation-duration:.42s}
.pane:is([data-effect=snowy],[data-effect=sleet],[data-effect=hail]){
 --flakes:radial-gradient(circle at 8% 12%,#fff 1px,transparent 2.2px),radial-gradient(circle at 71% 67%,#ffffffe0 1.6px,transparent 2.5px),radial-gradient(circle at 41% 42%,#fff9 .7px,transparent 1.4px)
}
.pane:is([data-effect=snowy],[data-effect=hail]) .weather-front{
 inset:-77px 0 0 -5px;background-image:var(--flakes);background-size:61px 77px;animation:pane-snow 2.6s linear infinite
}
.pane:is([data-effect=snowy],[data-effect=sleet]) .weather-back{
 inset:-83px -8px 0 0;background-image:var(--flakes);background-size:88px 83px;opacity:.62;animation:pane-flurries 4.1s linear infinite
}
.pane[data-effect=night] .weather-layer{
 background:radial-gradient(circle at 25% 35%,#fff 1px,transparent 2px) 0 0/67px 71px;
 animation:pane-glow 2.8s ease-in-out infinite alternate
}
.pane[data-effect=night] .weather-back{background-position:27px 19px;background-size:89px 81px;animation-duration:1.9s;animation-delay:-.8s}
.pane:is([data-effect=cloudy],[data-effect=sky],[data-effect=fog]) .weather-front{
 inset:0 -240px 0 0;
 background-image:radial-gradient(ellipse 52px 15% at 25% 34%,#f1f5fadd,transparent),
   radial-gradient(ellipse 32px 19% at 24% 26%,#f5f8fcd9,transparent),
   radial-gradient(ellipse 35px 13% at 37% 36%,#f4f6fcab,transparent),
   radial-gradient(ellipse 41px 13% at 73% 61%,#e0e7f2c2,transparent),
   radial-gradient(ellipse 28px 17% at 77% 55%,#f9fcffb0,transparent);
 background-repeat:repeat-x;background-size:240px 85%;background-position:left 20%;
 animation:pane-clouds 34s linear infinite
}
.pane[data-weather=partlycloudy] .weather-front{opacity:.68}
.pane:is([data-weather=windy],[data-weather=windy-variant]) .weather-front{animation-duration:17s}
.pane[data-effect=fog] .weather-front{background-size:240px 135%;opacity:.8}
.pane[data-weather=fog]{background:linear-gradient(#c0c6cb,#a4adb3)}
.pane[data-weather=fog] img{opacity:.28}
.pane:is([data-weather=lightning],[data-weather=lightning-rainy],[data-weather=pouring]) img{filter:brightness(.72)}
:host([data-weather-offscreen]) .weather-layer,.pane[data-motion=off] .weather-layer{animation-play-state:paused}
@keyframes pane-glow{from{opacity:.13}to{opacity:.9}}
@keyframes pane-rain{to{transform:translate3d(0,67px,0)}}
@keyframes pane-snow{50%{transform:translate3d(5px,38.5px,0)}to{transform:translate3d(0,77px,0)}}
@keyframes pane-flurries{50%{transform:translate3d(-8px,41.5px,0)}to{transform:translate3d(0,83px,0)}}
@keyframes pane-clouds{to{transform:translate3d(-240px,0,0)}}

@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important}}

.pane{position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit}.pane .backdrop-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:1;transform:none}.shutter[data-grid=true]:before{z-index:1}.slats{z-index:2}

button,.controls button,.controls .menu-tools .tool,dialog .tool,.days button,button.apply,summary{
 border-radius:12px;min-height:38px;border:1px solid color-mix(in srgb,currentColor 18%,transparent);
 border-top-color:#ffffff69;background:linear-gradient(155deg,#ffffff32,transparent 58%),color-mix(in srgb,var(--card-background-color,#39414b) 63%,transparent);
 box-shadow:inset 0 1px 0 #ffffff46,inset 0 -1px 0 #0002,0 3px 8px #0002;backdrop-filter:blur(10px) saturate(135%)}
.days button[aria-pressed=true],button.apply,summary:hover,details[open]>summary{color:var(--msc-active,#ff813e);background:linear-gradient(150deg,#ffffff24,transparent),color-mix(in srgb,var(--msc-active,#ff813e) 10%,var(--card-background-color,#30363d))}
.range-track:before{background:linear-gradient(to right,var(--line) 0 var(--lo),#248be8 var(--lo) var(--hi),var(--line) var(--hi) 100%)}
.menu-tools{margin-inline-start:auto}.controls:has([data-svc][hidden]) .menu-tools{justify-content:flex-end}

.days.day-tabs button[aria-pressed]{color:inherit;background:linear-gradient(155deg,#ffffff32,transparent 58%),var(--wash)}
.days.day-tabs button.scheduled{color:var(--msc-active,#ff813e);background:linear-gradient(155deg,#ffffff32,transparent 58%),color-mix(in srgb,var(--msc-active,#ff813e) 12%,transparent)}
.days.day-tabs button[aria-pressed=true]{outline:1px solid currentColor;outline-offset:-3px}
.stage.with-favorites{grid-template-columns:clamp(34px,11cqw,46px) minmax(0,272px);justify-content:center;align-items:center;gap:clamp(8px,3cqw,20px)}
.stage.with-favorites[data-rail=right]{grid-template-columns:minmax(0,272px) clamp(34px,11cqw,46px)}.stage[data-rail=right] .travel-rail{grid-column:2;grid-row:1}.stage[data-rail=right] .shutter{grid-column:1;grid-row:1}
.stage.with-favorites .shutter{width:100%}.travel-rail{display:grid;gap:6px;justify-self:stretch}.travel-rail button{display:grid;place-items:center;width:100%;height:42px;padding:0;color:var(--accent)}
.travel-rail button:disabled{color:var(--secondary-text-color);filter:grayscale(1)}
.extras>[data-preset]{flex:1 1 0;min-width:0;padding:4px;overflow-wrap:anywhere}.extras>[aria-pressed=true]{background:var(--accent);color:var(--text-primary-color,#fff)}
.extras .tilt{flex-basis:100%}

main>header{align-items:flex-start;flex-wrap:wrap;column-gap:8px}
main>header>.icon-reading{flex:none}main>header>h2{min-width:0;flex:1 1 4ch;align-self:center}
main>header>.menu-tools{display:flex;flex:0 0 auto;align-self:flex-start;gap:4px;padding:0;margin-inline-start:auto}
main>header>.menu-tools>.tool{border-radius:8px;min-width:0;display:grid;place-items:center;min-height:32px;width:32px;height:32px;padding:0;color:var(--accent)}
main>header>.window-status:not([hidden]){order:1;flex-basis:100%}
.controls:has(>[data-svc][hidden]):not(:has(>[data-svc]:not([hidden]))),.controls:empty{display:none}
@container(max-width:220px){main>header{column-gap:3px}main>header>.menu-tools{gap:2px}main>header>.menu-tools>.tool{width:26px;height:28px;min-height:28px}main>header>h2{flex-basis:0}}
:host(:is([preview],[data-example])){inline-size:100%;max-inline-size:340px;min-inline-size:0;margin-inline:auto;box-sizing:border-box}
:host(:is([preview],[data-example])) main{padding:clamp(8px,3cqw,14px)}
:host(:is([preview],[data-example])) .stage{padding:14px 0 8px}
:host(:is([preview],[data-example])) .shutter{inline-size:min(90%,178px)}
:host(:is([preview],[data-example])) .stage.with-favorites{grid-template-columns:32px minmax(0,178px);gap:8px}
:host(:is([preview],[data-example])) .stage.with-favorites[data-rail=right]{grid-template-columns:minmax(0,178px) 32px}
:host(:is([preview],[data-example])) .stage.with-favorites .shutter{inline-size:100%}
:host(:is([preview],[data-example])) .travel-rail button{height:32px;min-height:32px}
`;
