import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");
import fs from "fs";

let info = "";
info += "typeof pdf.PDFParse: " + typeof pdf.PDFParse + "\n";
if (pdf.PDFParse) {
  info += "PDFParse.toString: " + pdf.PDFParse.toString() + "\n";
  info += "PDFParse keys: " + Object.keys(pdf.PDFParse).join(", ") + "\n";
}

fs.writeFileSync("scratch/debug_pdf2.txt", info);
console.log("Wrote debug info 2.");
