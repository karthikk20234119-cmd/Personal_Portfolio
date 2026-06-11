const fs = require("fs");
const path = require("path");
const pdf = require("pdf-parse");

async function renderPdf(filePath, outPngPath) {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const uint8Array = new Uint8Array(dataBuffer);
    const parser = new pdf.PDFParse(uint8Array);

    const screenshotResult = await parser.getScreenshot({
      scale: 1.5,
      imageBuffer: true,
    });

    if (screenshotResult && screenshotResult.pages && screenshotResult.pages.length > 0) {
      const page = screenshotResult.pages[0];
      fs.writeFileSync(outPngPath, page.data);
      console.log(`Rendered ${path.basename(filePath)} to ${outPngPath}`);
    } else {
      console.log(`No pages returned for ${filePath}`);
    }
  } catch (err) {
    console.error(`Error rendering ${filePath}:`, err);
  }
}

async function run() {
  await renderPdf(
    "C:\\Projects\\Certificate\\Ethical Hacking & Cyber security\\Certificate.pdf",
    "C:\\Projects\\karthik-k-ai-portfolio-main\\scratch\\ethical_hacking_certificate.png",
  );
}

run();
