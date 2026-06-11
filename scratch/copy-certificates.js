const fs = require("fs");
const path = require("path");

const srcDir = "C:\\Projects\\Certificate";
const destDir = "C:\\Projects\\karthik-k-ai-portfolio-main\\public\\certificates";

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const copyFile = (src, dest) => {
  try {
    fs.copyFileSync(src, dest);
    console.log(`Copied: ${src} -> ${dest}`);
  } catch (err) {
    console.error(`Error copying ${src}:`, err.message);
  }
};

const scanAndCopy = (dir) => {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      scanAndCopy(fullPath);
    } else {
      // It's a file
      const relative = path.relative(srcDir, fullPath);
      // Replace path separators with underscores for a unique flat filename
      const destName = relative.replace(/[\\/]/g, "__");
      const destPath = path.join(destDir, destName);
      copyFile(fullPath, destPath);
    }
  }
};

scanAndCopy(srcDir);
console.log("Done scanning and copying.");
