import { BrainCircuit, Cloud, Code2, Cpu, Database, LayoutTemplate, MessagesSquare, ScanEye, Server, Smartphone, Wrench } from "lucide-react";

/*
 * All portfolio content lives here. It mirrors the resume in
 * public/arslan-ali-mansoori-resume.pdf, so update both together.
 */

export const profile = {
  name: "Arslan Ali Mansoori",
  role: "AI Engineer & Full-Stack Developer",
  location: "Indore, India",
  summary:
    "AI Engineer and Full-Stack Developer experienced in building AI-powered web and mobile applications, intelligent automation workflows, and real-world software products. Skilled in Python, React.js, Node.js, MongoDB, RAG, and AI integration.",
  highlight: "1st Place Winner at IIT Indore × IBM Qiskit Fall Fest 2026",
  /**
   * Path to a portrait in /public, e.g. "/arslan.jpg". While it is null the
   * hero and about frames show a holographic placeholder instead.
   */
  photo: "/arslan-ali-mansoori.jpg" as string | null,
  heroTags: ["Generative AI", "RAG Systems", "Computer Vision", "Full-Stack Web", "Mobile Apps"],
};

export const contact = {
  email: "arslanmansoori93@gmail.com",
  mailto: "mailto:arslanmansoori93@gmail.com?subject=Opportunity%20for%20Arslan%20Ali%20Mansoori",
  phone: "+91 9131045507",
  tel: "tel:+919131045507",
  github: "https://github.com/Arslan93",
  githubLabel: "github.com/Arslan93",
  linkedin: "https://linkedin.com/in/arslan-ali-mansoori-bb6237331",
  linkedinLabel: "in/arslan-ali-mansoori",
  resume: "/arslan-ali-mansoori-resume.pdf",
};

/* ------------------------------------------------------------------ EXPERIENCE */

export interface Role {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  points: string[];
}

export const experience: Role[] = [
  {
    role: "AI Engineer & DevOps Enthusiast",
    company: "Shippoz",
    type: "Full-time",
    period: "April 2026 – Present",
    location: "On-site · Indore",
    points: [
      "Co-developed two live platforms: Lookmefy, an AI-powered virtual try-on platform, and Skillomate, an AI-driven learning platform.",
      "Developed Android and iOS mobile application features and integrated backend services through REST APIs.",
      "Implemented Retrieval-Augmented Generation (RAG) workflows and contributed to AI model training and evaluation.",
      "Built frontend and backend features using React.js, Node.js, and MongoDB, including API integration and workflow optimization.",
      "Managed application deployment and maintenance using AWS, Vercel, Netlify, and Railway.",
    ],
  },
  {
    role: "Artificial Intelligence Intern",
    company: "Codec Technologies Pvt. Ltd.",
    type: "Internship",
    period: "Feb 2026 – Mar 2026",
    location: "Remote",
    points: [
      "Completed a one-month AICTE and ICAC-approved Artificial Intelligence internship program.",
      "Gained internship experience in Artificial Intelligence through Codec Technologies' structured training program.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Technology in Computer Science – Software Engineering",
  school: "Sushila Devi Bansal College of Engineering",
  period: "2024 – 2028",
  location: "Indore, India",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering",
    "Artificial Intelligence",
    "Machine Learning",
    "Mathematics for Computing",
  ],
};

/* ------------------------------------------------------------------ SKILLS */

export const skills = [
  {
    title: "Programming Languages",
    icon: Code2,
    blurb: "The languages I write my code in.",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "AI / Machine Learning",
    icon: BrainCircuit,
    blurb: "Training, evaluating and integrating models into real products.",
    items: ["TensorFlow", "YOLO", "Scikit-learn", "LLM APIs", "Generative AI", "RAG"],
  },
  {
    title: "Backend Development",
    icon: Server,
    blurb: "APIs, real-time services and the server logic behind my apps.",
    items: ["Node.js", "FastAPI", "REST APIs", "WebSockets"],
  },
  {
    title: "Frontend Development",
    icon: LayoutTemplate,
    blurb: "Responsive interfaces for web and mobile apps.",
    items: ["React.js", "React Native", "Next.js", "HTML", "CSS"],
  },
  {
    title: "Databases",
    icon: Database,
    blurb: "Where my apps keep their data, from SQLite to MongoDB.",
    items: ["MongoDB", "MySQL", "PostgreSQL", "SQLite", "Redis"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    blurb: "How I ship: version control, containers and cloud deployment.",
    items: ["Git", "GitHub", "Docker", "AWS (EC2, S3, Bedrock)", "Railway", "Netlify", "Vercel"],
  },
];

/* ------------------------------------------------------------------ SERVICES */

export const services = [
  {
    title: "AI Engineering",
    icon: Cpu,
    blurb: "Applied AI and machine-learning features for real products.",
    includes: ["Model training and evaluation", "AI API integration", "TensorFlow and Scikit-learn"],
    proof: ["Lookmefy", "Skillomate"],
  },
  {
    title: "LLM & RAG Systems",
    icon: MessagesSquare,
    blurb: "LLM apps that answer from your own documents and data.",
    includes: ["RAG workflows", "LLM APIs (Groq, Ollama)", "Persistent memory and tools"],
    proof: ["Skillomate", "SERA", "Bayora"],
  },
  {
    title: "Computer Vision",
    icon: ScanEye,
    blurb: "Systems that detect, classify and score images automatically.",
    includes: ["YOLO segmentation", "Roboflow datasets", "TensorFlow.js in the browser"],
    proof: ["AeroInspect", "DeepGuard", "CleanVision India"],
  },
  {
    title: "Full-Stack Web Apps",
    icon: LayoutTemplate,
    blurb: "Fast, responsive web apps from database to interface.",
    includes: ["React.js and Next.js", "Node.js and FastAPI", "MongoDB, PostgreSQL, SQLite"],
    proof: ["Bayora", "LaxVault"],
  },
  {
    title: "Mobile Apps",
    icon: Smartphone,
    blurb: "Android and iOS features connected to your backend.",
    includes: ["Android and iOS features", "REST API integration", "React Native"],
    proof: ["Skillomate"],
  },
  {
    title: "Deployment & DevOps",
    icon: Cloud,
    blurb: "Shipping and running apps reliably in the cloud.",
    includes: ["AWS (EC2, S3, Bedrock)", "Docker", "Vercel, Netlify and Railway"],
    proof: ["Lookmefy", "Skillomate", "Bayora"],
  },
];

/* ------------------------------------------------------------------ PROJECTS */

export interface ProjectCaseStudy {
  problem: string;
  solution: string;
  architecture: string;
  keyFeatures: string[];
  contribution: string;
  technicalChallenges?: string[];
  evidence?: string;
}

export interface Project {
  id: string;
  /** Full title, "Name — Subtitle". */
  title: string;
  name: string;
  subtitle: string;
  kind: "platform" | "selected" | "more";
  role: string;
  period?: string;
  award?: string;
  glyph: "lookmefy" | "skillomate" | "bayora" | "sera" | "deepguard" | "aeroinspect" | "sustainability" | "vault" | "cleanvision";
  summary: string;
  points: string[];
  tech: string[];
  github?: string;
  demoStatus: "Live Platform" | "Open Source" | "Demo on Request";
  demoUrl?: string;
  caseStudy: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    id: "lookmefy",
    title: "Lookmefy — AI-Powered Virtual Try-On Platform",
    name: "Lookmefy",
    subtitle: "AI-Powered Virtual Try-On Platform",
    kind: "platform",
    role: "Co-developer · Shippoz",
    glyph: "lookmefy",
    summary:
      "A live AI fashion platform that lets shoppers preview apparel virtually before they buy. Co-developed with the Shippoz team, including its Shopify storefront.",
    points: [
      "Frontend and backend features built with the team.",
      "Backend REST APIs and virtual try-on AI features integrated.",
      "Shopify store set up and configured.",
      "Deployment, debugging and ongoing maintenance.",
    ],
    tech: ["React.js", "Node.js", "REST APIs", "AI Integration", "Shopify"],
    demoStatus: "Live Platform",
    demoUrl: "https://lookmefy.in/",
    caseStudy: {
      problem:
        "Online fashion shoppers are unsure about fit and styling, which drives returns and abandoned carts.",
      solution:
        "An AI-powered fashion platform built around virtual try-on, paired with a Shopify storefront so shoppers can visualise apparel before checkout.",
      architecture:
        "A React.js client connected to backend REST services and virtual try-on AI endpoints, alongside a Shopify e-commerce storefront.",
      keyFeatures: [
        "AI virtual try-on workflow for apparel preview",
        "Shopify storefront and catalog configuration",
        "Responsive interface and mobile navigation",
        "Backend REST API integration and deployment workflows",
      ],
      contribution:
        "Co-developed frontend and backend features with the team, integrated REST APIs and AI features, built the Shopify store, and handled deployment and maintenance.",
      technicalChallenges: [
        "Connecting client components cleanly to asynchronous virtual try-on API endpoints.",
        "Keeping store navigation and product catalogs in sync.",
      ],
      evidence: "Live in production at lookmefy.in. Co-developed at Shippoz.",
    },
  },
  {
    id: "skillomate",
    title: "Skillomate — AI-Driven Learning Platform",
    name: "Skillomate",
    subtitle: "AI-Driven Learning Platform",
    kind: "platform",
    role: "Co-developer · Shippoz",
    glyph: "skillomate",
    summary:
      "A live learning platform offering short, expert-led courses with AI-assisted learning, available on web, Android and iOS. Co-developed with the Shippoz team.",
    points: [
      "Frontend and backend built with React.js, Node.js and MongoDB.",
      "RAG workflows that power AI course assistance.",
      "Android and iOS app features backed by REST APIs.",
      "Deployment and maintenance across cloud platforms.",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "RAG", "Android", "iOS"],
    demoStatus: "Live Platform",
    demoUrl: "https://skillomate.in/",
    caseStudy: {
      problem:
        "Learners want concise, expert-led courses without long curricula, and with help when they get stuck.",
      solution:
        "A learning platform offering short, expert-led courses with RAG-powered AI assistance, available on web and mobile.",
      architecture:
        "A React.js web client and Android/iOS apps backed by Node.js REST services, a MongoDB database and a RAG query pipeline.",
      keyFeatures: [
        "Short, expert-led course delivery",
        "RAG workflows for contextual AI course assistance",
        "Android and iOS mobile access",
        "REST APIs for authentication and course data",
      ],
      contribution:
        "Co-developed frontend and backend features, implemented RAG workflows, built Android and iOS features, and handled deployment and maintenance.",
      technicalChallenges: [
        "Keeping API schemas and state consistent across web, Android and iOS clients.",
        "Tuning retrieval context in the RAG workflows for fast, accurate answers.",
      ],
      evidence: "Live in production at skillomate.in. Co-developed at Shippoz.",
    },
  },
  {
    id: "bayora",
    title: "Bayora — AI Safety Evaluation Workbench",
    name: "Bayora",
    subtitle: "AI Safety Evaluation Workbench",
    kind: "selected",
    role: "Solo Developer",
    period: "Oct 2026 – Present",
    glyph: "bayora",
    summary:
      "A platform for evaluating AI model safety by comparing baseline and defended models side by side.",
    points: [
      "Baseline vs. defended model comparisons for safety evaluation.",
      "Authentication, dataset management and evidence verification.",
      "Secure, sandboxed Docker execution environments.",
    ],
    tech: ["Node.js", "JavaScript", "SQLite", "Docker", "Ollama", "REST APIs"],
    github: "https://github.com/Arslan93",
    demoStatus: "Demo on Request",
    caseStudy: {
      problem:
        "Judging whether a safety defence actually helps needs repeatable, side-by-side comparisons, and it means running untrusted model code.",
      solution:
        "A workbench that runs baseline and defended models against the same datasets and records verifiable evidence for each result.",
      architecture:
        "A Node.js REST backend with SQLite storage, local models served through Ollama, and isolated Docker containers for execution.",
      keyFeatures: [
        "Baseline vs. defended model comparison runs",
        "Authentication and dataset management",
        "Evidence verification for evaluation results",
        "Secure Docker execution environments",
      ],
      contribution: "Designed and built the whole platform as a solo developer.",
      evidence: "Solo project, in active development since Oct 2026.",
    },
  },
  {
    id: "sera",
    title: "SERA — AI Desktop Assistant",
    name: "SERA",
    subtitle: "AI Desktop Assistant",
    kind: "selected",
    role: "Solo Developer",
    period: "Aug 2026 – Present",
    glyph: "sera",
    summary:
      "An AI desktop assistant that combines LLM conversation with automated task execution on the user's computer.",
    points: [
      "LLM conversation with automated task execution.",
      "Desktop automation, file management and code execution.",
      "Persistent memory and voice interaction.",
    ],
    tech: ["Python", "FastAPI", "React", "Groq API", "SQLite", "WebSockets"],
    github: "https://github.com/Arslan93/Sera-",
    demoStatus: "Open Source",
    caseStudy: {
      problem:
        "Everyday computer work is split across browser tabs, terminals and separate AI tools, with no single assistant that can act on the computer.",
      solution:
        "One desktop assistant that holds natural conversations, remembers context and carries out tasks on the computer, by voice or text.",
      architecture:
        "A React interface talking over WebSockets to a FastAPI backend, which calls LLMs through the Groq API and stores persistent memory in SQLite.",
      keyFeatures: [
        "LLM-powered conversation and task execution",
        "Desktop automation and file management",
        "Code execution",
        "Persistent memory and voice interaction",
      ],
      contribution:
        "Designed the architecture and built the FastAPI backend, WebSocket event stream and React interface as a solo developer.",
      technicalChallenges: [
        "Keeping voice interaction responsive during continuous listening.",
        "Recovering safely when an automated command fails unexpectedly.",
      ],
      evidence: "Open-source repository on GitHub (Arslan93/Sera-).",
    },
  },
  {
    id: "deepguard",
    title: "DeepGuard — AI-Generated Media Detection Platform",
    name: "DeepGuard",
    subtitle: "AI-Generated Media Detection Platform",
    kind: "selected",
    role: "Solo Developer",
    period: "May 2026 – Present",
    award: "National Finalist · IIM Indore Hackathon",
    glyph: "deepguard",
    summary:
      "An AI-powered platform that detects images that may be AI-generated, using machine learning models.",
    points: [
      "Image analysis with prediction scoring.",
      "Interactive dashboards for reviewing results.",
      "Automated PDF reporting.",
    ],
    tech: ["React", "TensorFlow.js", "Teachable Machine", "Sightengine API", "Tailwind CSS", "jsPDF"],
    github: "https://github.com/Arslan93/DeepGuard-",
    demoStatus: "Demo on Request",
    caseStudy: {
      problem:
        "AI-generated images are increasingly hard to tell apart from real photos, especially for non-technical users.",
      solution:
        "A detection platform that analyses uploaded images, scores how likely each is to be synthetic, and produces a shareable report.",
      architecture:
        "A React and Tailwind CSS single-page app running TensorFlow.js models trained in Teachable Machine, with the Sightengine API as a second opinion and jsPDF for reports.",
      keyFeatures: [
        "Image upload and analysis",
        "Prediction scoring for synthetic content",
        "Interactive results dashboard",
        "Automated PDF report generation",
      ],
      contribution: "Built the full platform as a solo developer and presented it at the IIM Indore Hackathon.",
      technicalChallenges: [
        "Keeping the interface responsive while processing high-resolution images.",
        "Presenting probability scores clearly without overwhelming users.",
      ],
      evidence: "Selected as a National Finalist at the IIM Indore Hackathon.",
    },
  },
  {
    id: "aeroinspect",
    title: "AeroInspect — AI-Powered Drone Inspection Platform",
    name: "AeroInspect",
    subtitle: "AI-Powered Drone Inspection Platform",
    kind: "selected",
    role: "Solo Developer",
    period: "Nov 2026 – Present",
    glyph: "aeroinspect",
    summary:
      "A drone-based inspection system that automatically detects structural cracks and assesses how severe they are.",
    points: [
      "YOLO-based segmentation for crack detection.",
      "Severity assessment and image analysis.",
      "Inspection reporting and visualisation workflows.",
    ],
    tech: ["Python", "YOLO", "Roboflow", "Flask", "React", "Tailwind CSS", "MongoDB"],
    github: "https://github.com/Arslan93/AeroInspect-AI",
    demoStatus: "Demo on Request",
    caseStudy: {
      problem:
        "Manual structural inspections are slow, hard to repeat and dangerous at height.",
      solution:
        "Drone imagery analysed automatically to find cracks, grade their severity and produce inspection reports.",
      architecture:
        "A YOLO segmentation model trained with Roboflow and served by a Flask API, with a React and Tailwind CSS dashboard and MongoDB for inspection records.",
      keyFeatures: [
        "YOLO-based crack segmentation",
        "Automated severity assessment",
        "Inspection reports",
        "Visualisation of inspection results",
      ],
      contribution: "Built the detection pipeline, API and dashboard as a solo developer.",
      evidence: "Repository on GitHub (Arslan93/AeroInspect-AI).",
    },
  },
  {
    id: "sustainability",
    title: "Sustainability Development System",
    name: "Sustainability Development System",
    subtitle: "Environmental data dashboard",
    kind: "more",
    role: "Hackathon project",
    award: "2nd Place · Sage University Hackathon",
    glyph: "sustainability",
    summary: "A dashboard that brings environmental and resource data together to support faster decisions.",
    points: [
      "Integrated real-time data APIs.",
      "Interactive dashboards with decision-support analytics.",
      "Won 2nd place at the Sage University Hackathon.",
    ],
    tech: ["React.js", "REST APIs", "Data Visualization"],
    github: "https://github.com/Arslan93",
    demoStatus: "Demo on Request",
    caseStudy: {
      problem: "Scattered environmental data slows the response to pollution spikes and wasted resources.",
      solution: "A single dashboard showing air quality, resource usage and alerts in one place.",
      architecture: "A React dashboard that pulls time-series data from REST APIs and renders responsive charts.",
      keyFeatures: [
        "Real-time environmental index charts",
        "Trend analytics against historical baselines",
        "Alert indicators for hazardous thresholds",
      ],
      contribution: "Built the data visualisations and API ingestion, and presented the project at the hackathon.",
      evidence: "Won 2nd place at the Sage University Hackathon.",
    },
  },
  {
    id: "laxvault",
    title: "LaxVault — Legal Records Dashboard",
    name: "LaxVault",
    subtitle: "Legal Records Dashboard",
    kind: "more",
    role: "Full-stack project",
    glyph: "vault",
    summary: "A security-focused dashboard where lawyers manage confidential case files with role-based access.",
    points: [
      "Case record management and matter timelines.",
      "Role-based access control for sensitive documents.",
      "Audit trail of who opened or changed each document.",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "RBAC"],
    github: "https://github.com/Arslan93",
    demoStatus: "Demo on Request",
    caseStudy: {
      problem: "Independent lawyers often keep sensitive client records in insecure channels.",
      solution: "A private client portal where who can see each document depends on their access to the case.",
      architecture: "A full-stack React and Node.js dashboard on MongoDB with permission checks for every role.",
      keyFeatures: [
        "Role-based access for counsel, associates and clients",
        "Audit log of every file retrieval and update",
        "Case timeline tracker for hearing dates",
      ],
      contribution: "Built the security workflows, permission logic and case timeline interface.",
      evidence: "Prototype available on request.",
    },
  },
  {
    id: "cleanvision",
    title: "CleanVision India — Civic AI Monitoring",
    name: "CleanVision India",
    subtitle: "Civic AI Monitoring",
    kind: "more",
    role: "AI project",
    glyph: "cleanvision",
    summary: "A civic platform that uses image classification to flag waste hotspots and send cleanup reports to city teams.",
    points: [
      "Citizen reporting with photo capture and geolocation.",
      "Image classification of waste type and severity.",
      "Dispatch dashboard for municipal teams.",
    ],
    tech: ["React.js", "FastAPI", "Image Classification"],
    github: "https://github.com/Arslan93",
    demoStatus: "Demo on Request",
    caseStudy: {
      problem: "City cleanup crews can't see illegal dumping and waste hotspots as they appear.",
      solution: "Citizens photograph waste; AI classifies and geotags each report and routes it to the right team.",
      architecture: "A React client sends geotagged images to a FastAPI inference service, which creates tickets.",
      keyFeatures: [
        "One-tap photo reporting with GPS tagging",
        "AI classification of waste type",
        "Map view of incident clusters for dispatch",
      ],
      contribution: "Built the prototype end to end: reporting interface, classification pipeline and dashboard.",
      evidence: "Prototype available on request.",
    },
  },
];

export function projectName(project: Project) {
  return project.name;
}

/** Generative art pattern and hue used for each project's visual. */
export const projectArt: Record<
  Project["glyph"],
  { pattern: "rings" | "grid" | "waves" | "bars" | "orbit"; hue: number }
> = {
  lookmefy: { pattern: "waves", hue: 245 },
  skillomate: { pattern: "bars", hue: 190 },
  bayora: { pattern: "grid", hue: 222 },
  sera: { pattern: "orbit", hue: 262 },
  deepguard: { pattern: "rings", hue: 205 },
  aeroinspect: { pattern: "grid", hue: 175 },
  sustainability: { pattern: "waves", hue: 160 },
  vault: { pattern: "bars", hue: 232 },
  cleanvision: { pattern: "rings", hue: 185 },
};

/* ------------------------------------------------------------------ RECOGNITION */

export const achievements = [
  {
    rank: "1st Place",
    event: "IIT Indore × IBM Qiskit Fall Fest 2026",
    detail: "Solved quantum computing challenges across multiple technical problem statements.",
  },
  {
    rank: "National Finalist",
    event: "IIM Indore Hackathon",
    detail: "Selected among competing teams for the DeepGuard AI project.",
  },
  {
    rank: "2nd Place",
    event: "Sage University Hackathon",
    detail: "Secured second position for the Sustainability Development project.",
  },
];

export const certifications = [
  { name: "AI Fluency Framework & Foundations", issuer: "Anthropic", date: "Mar 2026" },
  { name: "AI Literacy", issuer: "IBM", date: "Apr 2026" },
  { name: "Data Analytics Job Simulation", issuer: "Deloitte (Forage)", date: "Feb 2026" },
  { name: "Software Engineering Job Simulation", issuer: "JPMorgan Chase & Co. (Forage)", date: "Feb 2026" },
];

export const stats = [
  { value: 2, suffix: "", label: "Live platforms", detail: "lookmefy.in · skillomate.in" },
  { value: projects.length, suffix: "+", label: "Projects built", detail: "AI, vision & full-stack" },
  { value: 3, suffix: "", label: "Competition podiums", detail: "Incl. 1st place, IBM Qiskit" },
  { value: 4, suffix: "", label: "Certifications", detail: "Anthropic, IBM, Deloitte, JPMorgan" },
];
