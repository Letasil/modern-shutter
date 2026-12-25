import { mkdirSync,readFileSync,writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const read=path=>readFileSync(path,"utf8");
const {version,name}=JSON.parse(read("package.json"));
const messages=Object.fromEntries(["de","en","es","fr","nl","pl","ru","tr","ar"].map(lang=>[lang,JSON.parse(read(`translations/${lang}.json`))]));
for(const catalog of Object.values(messages)){
  if(Object.keys(catalog).sort().join()!==Object.keys(messages.en).sort().join())throw Error("Translation keys differ");
}
const files=["src/native-helpers.js","src/native-storage.js","src/native-upgrade.js","src/daily-model.js","src/window-guard.js","src/daily-automation.js","src/styles.js","editor/form.js","editor/editor.js","src/appearance.js","src/card.js"];
const inline=path=>read(path).replace(/^import .*;$/gm,"").replace(/^export \{.*$/gm,"").replace(/^export /gm,"");
const classic="const compileClassic=(()=>{\n"+inline("src/model.js")+"\n"+inline("src/automation.js")+"\nreturn compile;})();";
const body=[classic,...files.map(inline)].join("\n");
mkdirSync("dist",{recursive:true});
writeFileSync(`dist/${name}.js`,`// Modern Shutter v${version} | MIT\n(() => {\n"use strict";\nif(customElements.get("modern-shutter"))return;\nconst VERSION=${JSON.stringify(version)};\nconst MESSAGES=${JSON.stringify(messages)};\n${body}\n})();\n`);
writeFileSync("hacs.json",JSON.stringify({name:`Modern Shutter ${version}`,filename:name+".js",homeassistant:"2025.1.0"},null,2)+"\n");
