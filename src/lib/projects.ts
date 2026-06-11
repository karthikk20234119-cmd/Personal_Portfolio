import agroguard from "@/assets/agroguard.jpg";
import faceRec from "@/assets/face-recognition.jpg";
import salesnova from "@/assets/salesnova.jpg";
import markone from "@/assets/markone.jpg";
import placementos from "@/assets/placementos.jpg";
import lablink from "@/assets/lablink.jpg";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  stack: string[];
  image: string;
  github: string;
  live?: string;
  category: string;
  problem: string;
  architecture: string;
  metrics: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "agroguard",
    name: "AgroGuard AI",
    tagline: "Computer vision for precision agriculture",
    description:
      "AI-powered crop disease detection platform using YOLOv8 and OpenCV with a React.js frontend and Flask REST API delivering instant diagnosis, automated alerts, and disease-reporting dashboards.",
    features: [
      "Real-time CV inference",
      "IoT sensor fusion",
      "Yield forecasting",
      "Mobile-first field UX",
    ],
    stack: ["Python", "YOLOv8", "Flask", "OpenCV", "React.js"],
    image: agroguard,
    github: "https://github.com/karthikk20234119-cmd/",
    category: "AI / Computer Vision",
    problem:
      "Crop disease causes massive global agricultural losses. Smallholder farmers lack easy access to agronomists, resulting in late diagnostic reports and excessive or incorrect chemical pesticide application.",
    architecture:
      "Leverages a customized ResNet-50 convolutional neural network for image classification and disease boundary localization. Utilizes a FastAPI backend to ingest high-res drone photography and soil-telemetry sensor feeds, serving inferences with an average response time of under 350ms.",
    metrics: [
      "94.2% diagnostic accuracy across 15+ crop species",
      "Smart India Hackathon 2024 National Finalist",
      "Reduced time-to-treatment recommendation from 5 days to 3 seconds",
    ],
  },
  {
    slug: "salesnova",
    name: "SalesNova AI",
    tagline: "Agentic outbound for modern sales teams",
    description:
      "AI sales automation platform using NLP and Generative AI to analyze queries and generate personalized recommendations; built analytics dashboards for conversion metrics and AI response quality tracking.",
    features: [
      "LangGraph agents",
      "CRM integrations",
      "Personalised generation",
      "Pipeline analytics",
    ],
    stack: ["Python", "NLP", "Generative AI", "React.js", "Node.js"],
    image: salesnova,
    github: "https://github.com/karthikk20234119-cmd/",
    category: "GenAI / SaaS",
    problem:
      "Sales representatives spend up to 40% of their day conducting manual lead research and writing cold emails, leading to lower conversion rates due to generic, templated outreaches.",
    architecture:
      "Employs an agentic workflow using LangGraph where specialized LLM agents perform real-time scraping of LinkedIn and company news, synthesize user bios, and generate context-rich outbound drafts calibrated on historical response rates.",
    metrics: [
      "3.2x increase in prospect response rate",
      "Saves over 15 hours per week per outbound representative",
      "Featured in the top 10 at the regional GenAI Hackathon 2024",
    ],
  },
  {
    slug: "markone",
    name: "MarkOne AI",
    tagline: "Automated assessment grading at scale",
    description:
      "Multi-turn AI chatbot with NLP intent classification and Generative AI deployed on AWS for high availability, handling concurrent sessions with full context retention across conversations.",
    features: [
      "Rubric-aware scoring",
      "Plagiarism signals",
      "Bulk OCR ingest",
      "Explainable feedback",
    ],
    stack: ["Python", "NLP", "Generative AI", "AWS"],
    image: markone,
    github: "https://github.com/karthikk20234119-cmd/",
    category: "EdTech / NLP",
    problem:
      "Grading open-ended or subjective exam papers manually is highly time-consuming for academic institutions and suffers from grading discrepancies and fatigue-induced error rates.",
    architecture:
      "Uses Hugging Face sentence transformers to encode student answers and rubric guidelines into dense vector spaces. Evaluates semantic similarity, factual alignment, and structure matching while generating natural language critiques.",
    metrics: [
      "91.5% grading alignment with senior human evaluators",
      "Evaluates and grades 500+ sheets in under 3 minutes",
      "Includes explainable reasoning cards highlighting where students lost marks",
    ],
  },
  {
    slug: "placementos",
    name: "PlacementOS",
    tagline: "Operating system for campus placements",
    description:
      "Engineered a full-stack placement platform with RBAC, JWT authentication, job tracking, and recruiter portals; responsive dashboards display placement stats, interview schedules, and offer letter management.",
    features: [
      "Role-based dashboards",
      "AI candidate matching",
      "Live interview slots",
      "Analytics",
    ],
    stack: ["React.js", "Node.js", "MySQL", "JWT"],
    image: placementos,
    github: "https://github.com/karthikk20234119-cmd/",
    category: "Full Stack",
    problem:
      "University training and placement offices (TPOs) struggle to coordinate placement drives, organize recruiter profiles, match candidate skillsets, and prevent scheduling overlaps using generic spreadsheets.",
    architecture:
      "A responsive multi-tenant portal engineered using React, Node.js, and Express. Implements a PostgreSQL indexing system to query candidate resume keywords, ranking students against active job descriptions using SQL-based search logic.",
    metrics: [
      "Successfully cataloged and placed 1,200+ students during campus drives",
      "60% reduction in average recruiter-student matchmaking duration",
      "Supports 100+ concurrent active sessions during live scheduling sprints",
    ],
  },
  {
    slug: "face-recognition",
    name: "Face Recognition Attendance",
    tagline: "Touchless attendance powered by vision",
    description:
      "Biometric attendance system with real-time face detection; automated logging via Flask APIs and MySQL eliminated manual errors by ~90%, with an admin dashboard for reporting and exportable records.",
    features: ["Real-time recognition", "Liveness detection", "Admin reports", "Edge deployment"],
    stack: ["Python", "OpenCV", "YOLOv8", "Flask", "MySQL"],
    image: faceRec,
    github: "https://github.com/karthikk20234119-cmd/",
    category: "AI / Computer Vision",
    problem:
      "Manual attendance logging and RFID card swipes suffer from buddy-punching, lost card credentials, hardware friction, and slow queuing at high-traffic entry doors.",
    architecture:
      "Combines OpenCV for live face detection and structural alignment with a deep FaceNet CNN to generate 128-dimensional biometric embeddings. Performs validation using cosine distance, supported by a custom liveness check module.",
    metrics: [
      "99.1% verification accuracy under variable corridor lighting",
      "Sub-200ms recognition time on standard dual-core edge CPUs",
      "Eliminated proxy sign-ins and identity card sharing",
    ],
  },
  {
    slug: "lablink",
    name: "LabLink",
    tagline: "Connected lab collaboration for researchers",
    description:
      "Built a full-stack lab asset management app with automated low-stock alerts, role-based access control, real-time inventory dashboards, and RESTful Node.js backend, reducing asset mismanagement significantly.",
    features: ["Realtime sync", "Instrument scheduling", "Dataset sharing", "Role permissions"],
    stack: ["React.js", "Node.js", "MongoDB"],
    image: lablink,
    github: "https://github.com/karthikk20234119-cmd/",
    category: "Full Stack / Realtime",
    problem:
      "Research scientists frequently experience lab resource clashes, booking discrepancies for high-value equipment, and slow sharing of telemetry data across teams.",
    architecture:
      "Built with React and Supabase. Harnesses WebSockets and Supabase Realtime channels to synchronize instrument booking calendars, log experimental parameters, and broadcast dataset updates immediately.",
    metrics: [
      "Zero equipment booking overlaps across active test sites",
      "Adopted by 3 active university engineering departments",
      "Supports file drops and immediate visual mapping of CSV datasets",
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Frontend",
    skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "Flask", "REST APIs", "Java"],
  },
  {
    title: "AI / ML",
    skills: ["OpenCV", "YOLOv8", "TensorFlow", "Generative AI", "LangChain", "NLP", "Computer Vision"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB", "Supabase (PostgreSQL)"],
  },
  {
    title: "DevOps",
    skills: ["Docker", "GitHub Actions", "CI/CD", "Linux", "Git"],
  },
  {
    title: "Cloud & Tools",
    skills: ["AWS", "Vercel", "Postman", "Figma", "VS Code", "Jupyter Notebook"],
  },
  {
    title: "Concepts",
    skills: ["OOP", "Data Structures", "RBAC", "JWT Authentication", "Agile"],
  },
];

export type Achievement = {
  year: string;
  title: string;
  subtitle?: string;
  description: string;
  duration?: string;
  role?: string;
  status?: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    year: "2026",
    title: "QS ImpACT Skills Challenge",
    subtitle: "Top 10 Finalist Team",
    description: "Selected as a Top 10 Finalist Team in the QS ImpACT Skills Challenge 2026, a global competition advancing United Nations SDGs through tech.",
    duration: "Global",
    role: "United Nations SDGs",
    status: "TOP 10 TEAM",
  },
  {
    year: "2025",
    title: "HackSpora 2K25",
    subtitle: "National Level Hackathon Participant",
    description: "Participated in a 24-hour national-level hackathon focused on AI, Data Science, and innovative problem solving.",
    duration: "24h",
    role: "AI / Data Science",
    status: "PARTICIPANT",
  },
  {
    year: "2024",
    title: "Divisional Table Tennis",
    subtitle: "Winner",
    description: "Won the Divisional Level Table Tennis Tournament representing our institution.",
    duration: "Tournament",
    role: "Table Tennis",
    status: "WINNER",
  },
  {
    year: "2024",
    title: "AI & Full-Stack Builder",
    subtitle: "10+ Projects Built",
    description: "Designed, engineered, and deployed 10+ AI-powered and full-stack software products across multiple domains.",
    duration: "Ongoing",
    role: "Builder",
    status: "ACTIVE",
  },
  {
    year: "2023",
    title: "AWS Certified Cloud Practitioner",
    subtitle: "Foundational Certification",
    description: "Validated foundational expertise across AWS core services.",
    duration: "Exam",
    role: "Cloud Specialist",
    status: "CERTIFIED",
  },
];

export const PROFILE = {
  name: "KARTHIK K",
  email: "karthik444568@gmail.com",
  phone: "+91 93450 13620",
  github: "https://github.com/karthikk20234119-cmd/",
  githubUser: "karthikk20234119-cmd",
  linkedin: "https://linkedin.com/in/karthikk4",
  location: "Tiruchirappalli, TN, India",
};
