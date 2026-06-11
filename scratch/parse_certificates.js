import fs from "fs";
import path from "path";
import pdf from "pdf-parse";

const CERT_SRC_DIR = "C:\\Projects\\Certificate";
const PUBLIC_CERT_DIR = "C:\\Projects\\karthik-k-ai-portfolio-main\\public\\certificates";

async function parsePdf(filePath) {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
  } catch (err) {
    return `Error parsing PDF: ${err.message}`;
  }
}

async function scanDirectory(dir) {
  const results = [];
  const items = fs.readdirSync(dir, { recursive: true });
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isFile() && item.toLowerCase().endsWith(".pdf")) {
      const text = await parsePdf(fullPath);
      results.push({
        relativePath: item,
        fullPath,
        textSnippet: text.replace(/\s+/g, " ").substring(0, 1000),
      });
    }
  }
  return results;
}

async function run() {
  console.log("--- STARTING CERTIFICATE SCAN ---");
  const srcResults = await scanDirectory(CERT_SRC_DIR);
  console.log(`Found ${srcResults.length} PDFs in C:\\Projects\\Certificate`);

  const output = [];
  for (const res of srcResults) {
    output.push(
      `File: ${res.relativePath}\nSnippet: ${res.textSnippet}\n-----------------------------\n`,
    );
  }

  fs.writeFileSync(
    "C:\\Projects\\karthik-k-ai-portfolio-main\\scratch\\parsed_pdfs.txt",
    output.join("\n"),
  );
  console.log("Done! Results written to scratch/parsed_pdfs.txt");
}

run().catch(console.error);
