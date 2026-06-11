import fs from "fs";
import path from "path";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");
console.log("pdf type:", typeof pdf, "keys:", Object.keys(pdf));

const CERT_DIR = "C:\\Projects\\Certificate";
const OUTPUT_FILE = "scratch/extracted_certs.txt";

function getFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFiles(filePath));
    } else {
      results.push({
        path: filePath,
        name: file,
        size: stat.size,
      });
    }
  });
  return results;
}

async function parseAll() {
  const files = getFiles(CERT_DIR);
  let output = "";

  for (const file of files) {
    if (file.name.toLowerCase().endsWith(".pdf")) {
      try {
        const dataBuffer = fs.readFileSync(file.path);
        const parserInstance = new pdf.PDFParse({ data: dataBuffer });
        const data = await parserInstance.getText();
        const textClean = data.text.replace(/\s+/g, " ").trim();

        output += `=========================================================\n`;
        output += `FILE: ${file.name}\n`;
        output += `PATH: ${file.path}\n`;
        output += `TEXT: ${textClean}\n\n`;

        console.log(`Parsed: ${file.name}`);
      } catch (err) {
        console.error(`Error parsing ${file.name}:`, err);
      }
    }
  }

  fs.writeFileSync(OUTPUT_FILE, output);
  console.log(`Wrote extracted certificates to ${OUTPUT_FILE}`);
}

parseAll();
