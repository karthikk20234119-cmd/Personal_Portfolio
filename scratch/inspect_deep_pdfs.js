import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");

const files = [
  "C:\\Projects\\Certificate\\ai\\Karthik K - Certificate.pdf",
  "C:\\Projects\\Certificate\\ai\\Karthik_K_Certificate.pdf",
];

async function inspect() {
  for (const filePath of files) {
    console.log("\n=========================================================");
    console.log("Inspecting File:", filePath);
    try {
      const buffer = fs.readFileSync(filePath);
      const parserInstance = new pdf.PDFParse({ data: buffer });

      // Get general info/metadata
      const info = await parserInstance.getInfo({ parsePageInfo: true });
      console.log("PDF Info:", JSON.stringify(info.info, null, 2));
      console.log("PDF Metadata keys:", Object.keys(info.metadata || {}));
      console.log("PDF Total Pages:", info.total);

      // Get text
      const textObj = await parserInstance.getText();
      console.log("Text length:", textObj.text.length);
      console.log("Cleaned Text:", textObj.text.replace(/\s+/g, " ").trim().substring(0, 1000));

      // Get page links
      for (const page of info.pages) {
        if (page.links && page.links.length > 0) {
          console.log(`Page ${page.pageNumber} Links:`, page.links);
        }
      }
    } catch (e) {
      console.error("Error inspecting:", e);
    }
  }
}

inspect();
