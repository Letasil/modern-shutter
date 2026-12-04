import {execFileSync} from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const read = path => readFileSync(path, "utf8");
const { version, name } = JSON.parse(read("package.json"));
execFileSync(process.execPath,["lab/scripts/build.mjs"]);
const lab=read("lab/dist/modern-shutter-lab.js");
const nativeHelpers=["src/native-helpers.js","src/native-storage.js"]
  .map(path=>read(path).replace(/^import .*;$/gm,"").replace(/^export /gm,"")).join("\n");
const production=lab.replaceAll("modern-shutter-lab","modern-shutter")
  .replaceAll("Modern Shutter Lab","Modern Shutter")
  .replace("const NATIVE = false;",()=>"const NATIVE = true;\n"+nativeHelpers.replace(/^export /gm,""));
writeFileSync("dist/modern-shutter.js",production+lab);
writeFileSync("hacs.json",JSON.stringify({name:`Modern Shutter ${version}`,filename:name+".js",homeassistant:"2025.1.0"},null,2)+"\n");
