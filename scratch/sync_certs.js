import fs from "fs";
import path from "path";

const SRC_DIR = "C:\\Projects\\Certificate";
const DEST_DIR = "public/certificates";
const TS_FILE = "src/data/certificates.ts";

// Make sure target directory exists
if (!fs.existsSync(DEST_DIR)) {
  fs.mkdirSync(DEST_DIR, { recursive: true });
}

// Make sure target database directory exists
const databaseDir = path.dirname(TS_FILE);
if (!fs.existsSync(databaseDir)) {
  fs.mkdirSync(databaseDir, { recursive: true });
}

// Structured mapping dictionary
// Keys are lowercase filenames. For files with identical names in different folders (like karthik k.pdf),
// we resolve them explicitly in the code loop below.
const METADATA_MAPPING = {
  // Advanced Software Engineering
  "xv8esgu7nksknicqj_2snmyuurxgpfyawco_69cc1416cc1b1634579d639f_1779100548106_completion_certificate.pdf":
    {
      title: "Software Engineering Simulation",
      organization: "Forage",
      category: "Full Stack Development",
      issueDate: "May 2026",
      skills: ["React.js", "Redux", ".NET Backend", "Unit Testing", "Software Engineering"],
      featured: true,
    },

  // AI & Generative AI
  "certificate-karthik-k-smfbwe6d25ge.jpg": {
    title: "Generative AI & Deep Learning",
    organization: "GUVI x HCL",
    category: "Generative AI",
    issueDate: "July 2025",
    skills: ["Generative AI", "Deep Learning", "Neural Networks", "Python"],
    featured: true,
  },
  "karthik k - certificate.pdf": {
    title: "AI Agents Intensive",
    organization: "Google & Kaggle",
    category: "Generative AI",
    issueDate: "April 2026",
    skills: ["AI Agents", "LangGraph", "Multi-Agent Systems", "LLMs"],
    featured: true,
  },
  "karthik_k_certificate.pdf": {
    title: "Advanced AI Agents & LLM Architectures",
    organization: "Google & Kaggle",
    category: "Generative AI",
    issueDate: "April 2026",
    skills: ["Large Language Models", "AI Agents", "Agentic Workflows"],
    featured: true,
  },

  // All Certificates (IBM, GUVI, Infosys)
  "completion certificate _ skillsbuild-1.png": {
    title: "Web Development Fundamentals",
    organization: "IBM SkillsBuild",
    category: "Frontend Development",
    issueDate: "September 2025",
    skills: ["HTML5", "CSS3", "JavaScript", "Web Development"],
    featured: true,
  },
  "guvicertification - m9678121e63i24m24p.png": {
    title: "JavaScript Programming & Web Apps",
    organization: "GUVI",
    category: "Frontend Development",
    issueDate: "August 2025",
    skills: ["JavaScript (ES6+)", "DOM Manipulation", "Front-end Development"],
    featured: false,
  },
  "hsp0070_karthik k.png": {
    title: "Front-End Web Developer Program",
    organization: "Infosys",
    category: "Frontend Development",
    issueDate: "October 2025",
    skills: ["React.js", "HTML5", "CSS3", "Responsive Web Design"],
    featured: true,
  },
  "karthik k (1).pdf": {
    title: "Building a Strong Foundation for Future IT Success",
    organization: "NoviTech R&D",
    category: "Professional Programs",
    issueDate: "October 2025",
    skills: ["Software Architecture", "IT Fundamentals", "Emerging Tech"],
    featured: false,
  },
  "karthik k (2).pdf": {
    title: "Cyber Security Masterclass (30 Days)",
    organization: "NoviTech R&D",
    category: "Cyber security",
    issueDate: "October 2025",
    skills: ["Network Security", "Cryptography", "Penetration Testing"],
    featured: false,
  },

  // AWS Certificate
  "certificate.png": {
    title: "AWS Academy Graduate - Cloud Foundations",
    organization: "AWS Academy",
    category: "Cloud & DevOps",
    issueDate: "September 2025",
    skills: ["Cloud Computing", "AWS Core Services", "IAM", "Cloud Infrastructure"],
    featured: true,
  },

  // Claude Certificates
  "certificate-4ns42ayenapf-1775377752.pdf": {
    title: "Introduction to Claude Cowork",
    organization: "Anthropic",
    category: "Generative AI",
    issueDate: "April 2026",
    skills: ["Claude 3.5 Sonnet", "Prompt Engineering", "Anthropic API"],
    featured: true,
  },
  "certificate-ds2k4qhyomg7-1775379048.pdf": {
    title: "Claude Code in Action",
    organization: "Anthropic",
    category: "Generative AI",
    issueDate: "April 2026",
    skills: ["Anthropic SDK", "Agentic Prompting", "Claude API Integrations"],
    featured: true,
  },
  "certificate-udkk6rhwt23f-1775379661.pdf": {
    title: "Claude 101",
    organization: "Anthropic",
    category: "Generative AI",
    issueDate: "April 2026",
    skills: ["Tool Use", "Function Calling", "Context Window Management"],
    featured: true,
  },

  // Cyber security
  "gmf3ypexbj2wvfqwc_ifobhaomjqs9s6bks_69cc1416cc1b1634579d639f_1779120337191_completion_certificate.pdf":
    {
      title: "Cybersecurity Analyst Job Simulation",
      organization: "Deloitte",
      category: "Cyber security",
      issueDate: "May 2026",
      skills: [
        "Identity and Access Management (IAM)",
        "IAM Strategy Assessment",
        "Custom IAM Solutions",
      ],
      featured: true,
    },
  "vckab5yyagvemepgq_mfxgwgdp6wkqmtmtf_69cc1416cc1b1634579d639f_1779114327569_completion_certificate.pdf":
    {
      title: "Cybersecurity Job Simulation",
      organization: "Forage",
      category: "Cyber security",
      issueDate: "May 2026",
      skills: ["Phishing Email Simulation", "Phishing Simulation Analysis"],
      featured: false,
    },

  // Ethical Hacking & Cyber security
  "certificate.pdf": {
    title: "Ethical Hacking & Cyber Security Masterclass",
    organization: "NoviTech R&D",
    category: "Cyber security",
    issueDate: "November 2025",
    skills: ["Ethical Hacking", "Vulnerability Assessment", "Cyber Security Foundations"],
    featured: false,
  },

  // Frontend Certificates (Infosys)
  "1-27708f2b-bc18-410a-95a8-9102dbc1f167_page-0001.jpg": {
    title: "Frontend Development Essentials",
    organization: "Infosys",
    category: "Frontend Development",
    issueDate: "October 2025",
    skills: ["HTML5", "CSS3", "JavaScript Basics"],
    featured: false,
  },
  "1-62cfddef-3e0d-408e-befb-6fd76830ac88_page-0001.jpg": {
    title: "HTML5 & CSS3 Basics for Web Developers",
    organization: "Infosys",
    category: "Frontend Development",
    issueDate: "October 2025",
    skills: ["HTML5 Structure", "CSS3 Styling", "Responsive Layouts"],
    featured: false,
  },
  "1-9bb2beda-88c2-4a91-b1c1-14cee31640d0_page-0001.jpg": {
    title: "JavaScript & DOM Programming",
    organization: "Infosys",
    category: "Frontend Development",
    issueDate: "October 2025",
    skills: ["JavaScript Core", "DOM APIs", "Event Handling"],
    featured: false,
  },
  "1-accca0f0-8e23-4083-b056-9c7668439d71_page-0001.jpg": {
    title: "Advanced CSS Layouts & Typography",
    organization: "Infosys",
    category: "Frontend Development",
    issueDate: "October 2025",
    skills: ["CSS Flexbox", "CSS Grid", "Web Typography"],
    featured: false,
  },

  // Google
  "ai-powered shopping ads certifications.pdf": {
    title: "AI-Powered Shopping Ads Certification",
    organization: "Google",
    category: "AI & Machine Learning",
    issueDate: "November 2025",
    skills: ["Google Ads", "AI Recommendation Engine", "Ad Optimization"],
    featured: true,
  },
  "google analytics certificate.pdf": {
    title: "Google Analytics Certification",
    organization: "Google",
    category: "Data Analytics",
    issueDate: "November 2025",
    skills: ["Google Analytics (GA4)", "Traffic Analysis", "Conversion Tracking"],
    featured: true,
    image: "/certificates/google_certificate_download.png",
  },

  // JP Morgan & Deloitte
  "data analysis certificate.pdf": {
    title: "Data Analytics Job Simulation",
    organization: "Deloitte",
    category: "Data Analytics",
    issueDate: "April 2026",
    skills: ["Data Analysis", "Forensic Technology", "Insights Dashboards"],
    featured: true,
  },
  "karthik certificate.pdf": {
    title: "Software Engineering Job Simulation",
    organization: "J.P. Morgan",
    category: "Full Stack Development",
    issueDate: "April 2026",
    skills: ["Project Setup", "Kafka Integration", "REST APIs", "Spring Boot"],
    featured: true,
  },

  // Project Management Foundations (LinkedIn Learning)
  "certificateofcompletion_project management foundations (1).pdf": {
    title: "Project Management Foundations",
    organization: "LinkedIn Learning",
    category: "Professional Programs",
    issueDate: "November 2025",
    skills: ["Project Management", "Agile Methodologies", "Risk Management"],
    featured: false,
  },
  "certificateofcompletion_project management foundations (2).pdf": {
    title: "Project Management Foundations (CPE)",
    organization: "LinkedIn Learning",
    category: "Professional Programs",
    issueDate: "November 2025",
    skills: ["Project Planning", "Resource Allocation", "Agile Frameworks"],
    featured: false,
  },
  "certificateofcompletion_project management foundations.pdf": {
    title: "Project Management Foundations (PMI)",
    organization: "LinkedIn Learning",
    category: "Professional Programs",
    issueDate: "November 2025",
    skills: ["PMI Standards", "Budget Planning", "Stakeholder Communication"],
    featured: true,
  },

  // QS Impact Certificate
  "qsi-sc-26-1388-1776415970059_page-0001.jpg": {
    title: "QS IMPACT Skills Challenge 2026 (Top 10 Finalist)",
    organization: "QS IMPACT",
    category: "Hackathons & Competitions",
    issueDate: "April 2026",
    skills: ["Problem Solving", "Skills Challenge", "Innovation", "Competitions"],
    featured: true,
  },

  // TATA Group
  "gmtdcxwddlyoxz3wg_ifobhaomjqs9s6bks_69cc1416cc1b1634579d639f_1779026033289_completion_certificate.pdf":
    {
      title: "GenAI Powered Data Analytics Job Simulation",
      organization: "Tata Group",
      category: "Generative AI",
      issueDate: "May 2026",
      skills: ["Exploratory Data Analysis", "Predicting Delinquency", "AI Collection Strategy"],
      featured: true,
    },
};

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
        folderName: path.basename(dir),
      });
    }
  });
  return results;
}

const allSourceFiles = getFiles(SRC_DIR);
const certificatesData = [];

allSourceFiles.forEach((file, index) => {
  const origNameLower = file.name.toLowerCase();
  const folderLower = file.folderName.toLowerCase();

  // Make a clean safe destination name: prefix folder name to avoid conflicts
  const sanitizedFolder = folderLower.replace(/[^a-z0-9]/g, "_");
  const sanitizedFile = file.name.toLowerCase().replace(/[^a-z0-9\._\-]/g, "_");
  const destName = `${sanitizedFolder}_${sanitizedFile}`;
  const destPath = path.join(DEST_DIR, destName);

  // Copy file
  fs.copyFileSync(file.path, destPath);

  // Exclude download.png from being registered as a separate card (it represents the Google Analytics image)
  if (origNameLower === "download.png" && folderLower.includes("google")) {
    console.log(
      "Skipping card generation for download.png (used as preview image for Google Analytics)",
    );
    return;
  }

  // Resolve metadata mapping
  let mappedMeta = METADATA_MAPPING[origNameLower];

  // Handle name conflict for "karthik k.pdf" (appears in Full Stack, UI UX, and All Certificates)
  if (origNameLower === "karthik k.pdf") {
    if (folderLower.includes("full stack")) {
      mappedMeta = {
        title: "Full Stack Development MasterClass (30 Days)",
        organization: "NoviTech R&D",
        category: "Full Stack Development",
        issueDate: "November 2025",
        skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
        featured: true,
      };
    } else if (folderLower.includes("ui ux")) {
      mappedMeta = {
        title: "UI/UX Design MasterClass (30 Days)",
        organization: "NoviTech R&D",
        category: "UI/UX",
        issueDate: "December 2025",
        skills: ["Figma", "UI Design Systems", "Wireframing", "User Research"],
        featured: true,
      };
    } else if (folderLower.includes("all certificates") || folderLower.includes("fullstack")) {
      // All Certificates KARTHIK K.pdf is actually the Artificial Intelligence Masterclass!
      mappedMeta = {
        title: "Artificial Intelligence MasterClass (30 Days)",
        organization: "NoviTech R&D",
        category: "AI & Machine Learning",
        issueDate: "July 2025",
        skills: ["Machine Learning", "Deep Learning", "Computer Vision", "OpenCV"],
        featured: true,
      };
    }
  }

  // Fallback if not found in dictionary
  if (!mappedMeta) {
    console.log(
      `Warning: Metadata not found for ${file.name} in folder ${file.folderName}. Using fallback.`,
    );
    let cat = "Professional Programs";
    if (folderLower.includes("ai") || folderLower.includes("generative")) cat = "Generative AI";
    else if (folderLower.includes("cyber") || folderLower.includes("hacking"))
      cat = "Cyber security";
    else if (folderLower.includes("frontend")) cat = "Frontend Development";
    else if (folderLower.includes("full stack")) cat = "Full Stack Development";
    else if (folderLower.includes("data")) cat = "Data Analytics";
    else if (folderLower.includes("cloud")) cat = "Cloud & DevOps";
    else if (folderLower.includes("ui ux")) cat = "UI/UX";

    let org = "Verification Authority";
    if (origNameLower.includes("guvi")) org = "GUVI";
    else if (origNameLower.includes("infosys")) org = "Infosys";
    else if (origNameLower.includes("google")) org = "Google";
    else if (origNameLower.includes("deloitte")) org = "Deloitte";
    else if (origNameLower.includes("jpmorgan") || origNameLower.includes("jp moran"))
      org = "J.P. Morgan";
    else if (origNameLower.includes("linkedin")) org = "LinkedIn Learning";
    else if (origNameLower.includes("novitech")) org = "NoviTech R&D";

    mappedMeta = {
      title: file.name
        .replace(/\.[^/.]+$/, "")
        .replace(/_/g, " ")
        .replace(/-/g, " "),
      organization: org,
      category: cat,
      issueDate: "2025-2026",
      skills: [cat, "Software Development"],
      featured: false,
    };
  }

  certificatesData.push({
    id: `cert_${index + 1}`, // Temporary ID, will reassign after sorting
    title: mappedMeta.title,
    organization: mappedMeta.organization,
    category: mappedMeta.category,
    issueDate: mappedMeta.issueDate,
    skills: mappedMeta.skills,
    credentialUrl: `/certificates/${destName}`,
    type: destName.endsWith(".pdf") ? "pdf" : "image",
    featured: mappedMeta.featured,
    image: mappedMeta.image || undefined,
  });
});

// Category Priority for Sorting
// 1. AI & Machine Learning / Generative AI
// 2. Full Stack Development / Frontend Development / UI/UX
// 3. Cyber security / Data Analytics / Cloud & DevOps
// 4. Professional Programs
// 5. Hackathons & Competitions
function getCategoryPriority(category) {
  switch (category) {
    case "AI & Machine Learning":
      return 1;
    case "Generative AI":
      return 2;
    case "Full Stack Development":
      return 3;
    case "Frontend Development":
      return 4;
    case "UI/UX":
      return 5;
    case "Cyber security":
      return 6;
    case "Data Analytics":
      return 7;
    case "Cloud & DevOps":
      return 8;
    case "Professional Programs":
      return 9;
    case "Hackathons & Competitions":
      return 10;
    default:
      return 11;
  }
}

// Convert date string ("July 2025", "November 2025", etc.) to a sorting score
function parseDateScore(dateStr) {
  if (!dateStr) return 0;
  const parts = dateStr.split(" ");
  const months = {
    january: 0,
    feb: 1,
    february: 1,
    mar: 2,
    march: 2,
    apr: 3,
    april: 3,
    may: 4,
    jun: 5,
    june: 5,
    jul: 6,
    july: 6,
    aug: 7,
    august: 7,
    sep: 8,
    september: 8,
    oct: 9,
    october: 9,
    nov: 10,
    november: 10,
    dec: 11,
    december: 11,
  };

  if (parts.length === 2) {
    const month = months[parts[0].toLowerCase()] ?? 0;
    const year = parseInt(parts[1], 10);
    if (!isNaN(year)) {
      return year * 12 + month;
    }
  }

  const yearOnly = parseInt(dateStr, 10);
  if (!isNaN(yearOnly)) return yearOnly * 12;
  return 0;
}

// Sort the certificates:
// 1. Category priority ASC
// 2. Issue date DESC (newer first)
// 3. Title ASC
certificatesData.sort((a, b) => {
  const pA = getCategoryPriority(a.category);
  const pB = getCategoryPriority(b.category);
  if (pA !== pB) return pA - pB;

  const dA = parseDateScore(a.issueDate);
  const dB = parseDateScore(b.issueDate);
  if (dA !== dB) return dB - dA; // descending

  return a.title.localeCompare(b.title);
});

// Re-assign neat ordered IDs
certificatesData.forEach((cert, idx) => {
  cert.id = `cert_${idx + 1}`;
});

// Write to certificates.ts
const tsContent = `// Automatically generated certificates database
export type Certificate = {
  id: string;
  title: string;
  organization: string;
  category: string;
  issueDate: string;
  skills: string[];
  credentialUrl: string;
  type: 'pdf' | 'image';
  featured: boolean;
  image?: string;
};

export const CERTIFICATES: Certificate[] = ${JSON.stringify(certificatesData, null, 2)};
`;

fs.writeFileSync(TS_FILE, tsContent);
console.log(
  `Successfully processed and copied ${certificatesData.length} certificates (excluding duplicates)`,
);
console.log(`Generated database file: ${TS_FILE}`);
