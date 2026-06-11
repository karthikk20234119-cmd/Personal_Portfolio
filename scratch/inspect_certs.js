import fs from "fs";
import path from "path";

const CERT_DIR = "C:\\Projects\\Certificate";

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

const files = getFiles(CERT_DIR);
console.log(`Found ${files.length} files.`);

// Let's try to extract text strings from PDF files to see what course/organization they belong to
files.forEach((file) => {
  if (file.name.toLowerCase().endsWith(".pdf")) {
    try {
      const buffer = fs.readFileSync(file.path);
      const str = buffer.toString("utf-8", 0, Math.min(buffer.length, 100000));

      // Look for some metadata or typical PDF text patterns
      const titleMatch = str.match(/\/Title\s*\(([^)]+)\)/i);
      const producerMatch = str.match(/\/Producer\s*\(([^)]+)\)/i);

      // Also look for keywords in the PDF data
      const keywords = [
        "Google",
        "Infosys",
        "GUVI",
        "Forage",
        "Deloitte",
        "Kaggle",
        "J.P. Morgan",
        "Novitech",
        "LinkedIn",
        "Tata",
        "AWS",
        "Amazon",
        "Project Management",
        "Cyber",
        "Hacking",
        "Frontend",
        "Full Stack",
        "UI",
        "UX",
        "Generative AI",
        "Deep Learning",
        "Python",
        "React",
        "Machine Learning",
      ];
      const foundKeywords = [];
      keywords.forEach((kw) => {
        if (str.toLowerCase().includes(kw.toLowerCase())) {
          foundKeywords.push(kw);
        }
      });

      console.log(`\nPDF: ${file.name}`);
      console.log(`Path: ${file.path}`);
      if (titleMatch) console.log(`Title: ${titleMatch[1]}`);
      if (producerMatch) console.log(`Producer: ${producerMatch[1]}`);
      console.log(`Keywords found: ${foundKeywords.join(", ")}`);

      // Let's print some ASCII characters to see if we can find names/courses
      const textMatches = [];
      const regex = /[\w\s&,\-\.]{5,100}/g;
      let match;
      // We can scan the string for typical course names or the user's name
      if (str.includes("Karthik")) {
        console.log(`Contains name: "Karthik"`);
      }
    } catch (e) {
      console.error(`Error reading ${file.name}: ${e.message}`);
    }
  } else {
    console.log(`\nImage: ${file.name} (Size: ${file.size} bytes)`);
    console.log(`Path: ${file.path}`);
  }
});
