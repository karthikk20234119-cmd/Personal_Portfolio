import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");
import fs from "fs";

let info = "";
info += "typeof pdf: " + typeof pdf + "\n";
if (pdf) {
  info += "keys: " + Object.keys(pdf).join(", ") + "\n";
  info += "toString: " + pdf.toString() + "\n";
  if (pdf.default) {
    info += "typeof pdf.default: " + typeof pdf.default + "\n";
    info += "pdf.default.toString: " + pdf.default.toString() + "\n";
  }
}

fs.writeFileSync("scratch/debug_pdf.txt", info);
console.log("Wrote debug info.");
