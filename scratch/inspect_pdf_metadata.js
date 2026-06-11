const fs = require("fs");
const path = require("path");
const pdf = require("pdf-parse");

const FILES = [
  "C:\\Projects\\Certificate\\ai\\Karthik K - Certificate.pdf",
  "C:\\Projects\\Certificate\\ai\\Karthik_K_Certificate.pdf",
];

async function inspectMetadata(filePath) {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const uint8Array = new Uint8Array(dataBuffer);
    const parser = new pdf.PDFParse(uint8Array);
    const doc = await parser.load();
    const info = await doc.getMetadata();
    console.log(`\n--- METADATA FOR: ${path.basename(filePath)} ---`);
    console.log("Info:", info.info);
    console.log("Metadata:", info.metadata ? Object.keys(info.metadata) : "None");

    // Also try to get page text/contents more fully
    const textObj = await parser.getText();
    console.log("Text length:", textObj.text.length);
    console.log("Pages:", textObj.pages);
  } catch (err) {
    console.error(`Error for ${filePath}:`, err);
  }
}

async function run() {
  for (const f of FILES) {
    await inspectMetadata(f);
  }
}

run();
