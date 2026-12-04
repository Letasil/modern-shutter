import {execFileSync} from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const read = path => readFileSync(path, "utf8");
const { version, name } = JSON.parse(read("package.json"));
const messages = Object.fromEntries(["de","en","es","fr","nl","pl","ru","tr","ar"].map(lang => [lang, JSON.parse(read(`translations/${lang}.json`))]));
if (Object.values(messages).some(catalog => Object.keys(catalog).sort().join() !== Object.keys(messages.en).sort().join())) throw Error("Translation keys differ");
const files = ["src/model.js", "src/automation.js", "src/styles.js", "editor/form.js", "editor/editor.js", "src/appearance.js", "src/card.js"];
const body = files.map(path => read(path).replace(/^import .*;$/gm, "").replace(/^export /gm, "")).join("\n");
writeFileSync(`dist/${name}.js`, `// Modern Shutter v${version} | MIT\n(() => {\n"use strict";\nif (customElements.get("modern-shutter")) return;\nconst VERSION = ${JSON.stringify(version)};\nconst MESSAGES = ${JSON.stringify(messages)};\n${body}\n})();\n`);
writeFileSync("hacs.json", JSON.stringify({ name: `Modern Shutter ${version}`, filename: name + ".js", homeassistant: "2025.1.0" }, null, 2) + "\n");

execFileSync(process.execPath,["lab/scripts/build.mjs"]);
writeFileSync("dist/modern-shutter.js",read("dist/modern-shutter.js")+read("lab/dist/modern-shutter-lab.js"));
