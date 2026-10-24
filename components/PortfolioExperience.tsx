"use client";

import {
  ArrowDown,
  BookOpen,
  BrainCircuit,
  Check,
  CheckCircle2,
  Cloud,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  Menu,
  MapPin,
  Phone,
  Rocket,
  Shield,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Stars,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { motion, useMotionValue, useSpring } from "framer-motion";
import React, { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

const HeroCoreScene = lazy(() => import("./scenes/HeroCoreScene"));
const MiniGlyphScene = lazy(() => import("./scenes/MiniGlyphScene"));

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

export interface ProjectCaseStudy {
  problem: string;
  solution: string;
  architecture: string;
  keyFeatures: string[];
  contribution: string;
  technicalChallenges: string[];
  evidence: string;
}

export interface Project {
  id: string;
  title: string;
  category: "featured" | "ai" | "fullstack" | "hackathon";
  categoryLabel: string;
  badge: string;
  glyph:
    | "sera"
    | "detector"
    | "aircraft"
    | "sustainability"
    | "lookmefy"
    | "skillomate"
    | "vault"
    | "cleanvision";
  summary: string;
  points: string[];
  tech: string[];
  github?: string;
  demoStatus: "Public Platform" | "Public Demo" | "Demo on Request" | "Confidential / Demo on Request" | "Open Codebase";
  demoUrl?: string;
  caseStudy: ProjectCaseStudy;
}

const skills = [
  {
    title: "Programming Languages",
    icon: Code2,
    items: ["JavaScript", "Python", "Java"],
  },
  {
    title: "Frontend Development",
    icon: Sparkles,
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend and APIs",
    icon: Zap,
    items: ["Node.js", "REST APIs"],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["MongoDB", "MySQL"],
  },
  {
    title: "Artificial Intelligence & ML",
    icon: BrainCircuit,
    items: [
      "Retrieval-Augmented Generation (RAG)",
      "AI model training and evaluation",
      "AI API integration",
      "Prompt engineering",
    ],
  },
  {
    title: "Mobile Development",
    icon: Smartphone,
    items: [
      "Android application development",
      "iOS application development",
      "REST API integration with mobile applications",
    ],
  },
  {
    title: "Cloud, Deployment & Tools",
    icon: Cloud,
    items: ["AWS", "Vercel", "Netlify", "Railway", "Git", "GitHub"],
  },
  {
    title: "E-commerce",
    icon: ShoppingBag,
    items: [
      "Shopify store development",
      "Shopify store configuration and customization",
      "Shopify — Currently Learning",
    ],
  },
];

const projects: Project[] = [
  {
    id: "lookmefy",
    title: "Lookmefy — AI-Powered Virtual Try-On Fashion Platform",
    category: "featured",
    categoryLabel: "AI / E-commerce / Full-Stack",
    badge: "Internship Co-Development // Shippoz",
    glyph: "lookmefy",
    summary:
      "An AI-powered fashion platform focused on virtual try-on experiences. I co-developed the platform with my team during my AI Engineer internship at Shippoz and built its Shopify store.",
    points: [
      "Shopify store development, catalog setup, and store configuration.",
      "Frontend and backend development in active collaboration with my team.",
      "Integration with backend REST APIs and virtual try-on AI features where supported by the implementation.",
      "Deployment, debugging, and continuous maintenance.",
    ],
    tech: ["Shopify", "React.js", "Node.js", "AI Integration", "REST APIs", "Tailwind CSS"],
    demoStatus: "Public Platform",
    demoUrl: "https://lookmefy.in/",
    caseStudy: {
      problem:
        "Online fashion shoppers face fit and styling uncertainty, causing high return rates and cart abandonment in digital e-commerce.",
      solution:
        "An AI-powered fashion platform focused on virtual try-on experiences paired with a dedicated Shopify store, enabling shoppers to visualize apparel digitally before checkout.",
      architecture:
        "Modular full-stack web architecture integrating a React.js client, backend REST services, virtual try-on AI endpoints, and an official Shopify e-commerce storefront.",
      keyFeatures: [
        "AI virtual try-on workflow for apparel preview",
        "Official Shopify store development and catalog configuration",
        "Frontend interface and responsive mobile navigation",
        "Backend REST API integration and deployment workflows",
      ],
      contribution:
        "Built the Shopify store for Lookmefy, co-developed frontend and backend features with the team, integrated backend REST APIs and AI features where supported by the implementation, and managed deployment and maintenance.",
      technicalChallenges: [
        "Configuring intuitive Shopify store navigation and synchronized product catalogs.",
        "Connecting frontend client components cleanly to asynchronous AI virtual try-on API endpoints.",
      ],
      evidence:
        "Verified production platform accessible at lookmefy.in, co-developed during AI Engineer internship at Shippoz.",
    },
  },
  {
    id: "skillomate",
    title: "Skillomate — AI-Powered Learning Platform",
    category: "featured",
    categoryLabel: "AI / EdTech / Full-Stack",
    badge: "Internship Co-Development // Shippoz",
    glyph: "skillomate",
    summary:
      "An AI learning platform offering short, expert-led courses. I co-developed the platform with my team during my AI Engineer internship at Shippoz.",
    points: [
      "Frontend and backend development using React.js, Node.js, and MongoDB.",
      "REST API integration connecting frontend features with backend services.",
      "AI integration and RAG workflows implemented for course learning support.",
      "Android and iOS app development where applicable, alongside deployment and maintenance.",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "RAG Workflows", "Android", "iOS", "REST APIs"],
    demoStatus: "Public Platform",
    demoUrl: "https://skillomate.in/",
    caseStudy: {
      problem:
        "Learners seek concise, expert-led courses without committing to overly lengthy curricula or lacking interactive learning assistance.",
      solution:
        "An AI learning platform offering short, expert-led courses reinforced by intelligent RAG workflows and accessible via web and mobile apps.",
      architecture:
        "Cross-platform architecture featuring React.js web client, Android/iOS mobile applications, Node.js REST API services, MongoDB database, and RAG query pipeline.",
      keyFeatures: [
        "Short, bite-sized expert-led course delivery system",
        "RAG workflows providing contextual AI course assistance",
        "Android and iOS cross-platform mobile access",
        "REST API integration for authentication and course data",
      ],
      contribution:
        "Co-developed frontend and backend features with the team, integrated REST APIs, implemented AI and RAG workflows, developed Android and iOS applications where applicable, and handled deployment, debugging, and maintenance.",
      technicalChallenges: [
        "Synchronizing REST API schemas and state reliably across web, Android, and iOS clients.",
        "Optimizing prompt retrieval context in RAG workflows to deliver fast, accurate course insights.",
      ],
      evidence:
        "Verified public platform live at skillomate.in, co-developed during AI Engineer internship at Shippoz.",
    },
  },
  {
    id: "aeroinspect",
    title: "AeroInspect AI",
    category: "ai",
    categoryLabel: "AI & Defect Detection",
    badge: "Aviation Inspection & Reporting",
    glyph: "aircraft",
    summary: "AI-assisted aircraft surface inspection platform engineered for structural defect tracking and automated compliance reporting.",
    points: [
      "Built automated PDF inspection report generation pipeline for aircraft engineers.",
      "Designed interactive defect history dashboard with audit timelines and categorization.",
      "Focused on aviation maintenance standards, usability, and reproducible defect logs.",
    ],
    tech: ["React.js", "AI Inspection APIs", "PDF Generation", "Dashboard Architecture"],
    github: "https://github.com/Arslan93/AeroInspect-AI",
    demoStatus: "Demo on Request",
    caseStudy: {
      problem: "Aviation maintenance technicians spend hours manually compiling photo logs and inspection reports for airworthiness compliance.",
      solution: "A centralized inspection dashboard that processes defect imagery, tracks component service logs, and produces regulatory-ready PDF reports.",
      architecture: "React client with client/server PDF generation pipeline and structured metadata storage.",
      keyFeatures: [
        "Automated PDF report engine with custom aircraft component schemas",
        "Component defect history tracking with visual severity markers",
        "Searchable log repository for scheduled maintenance intervals",
        "High-density inspection image zoom and markup review",
      ],
      contribution: "Developed entire PDF export pipeline, history dashboard, and inspection data workflow.",
      technicalChallenges: [
        "Generating pixel-perfect multi-page PDFs with embedded defect crops and metadata on the fly.",
        "Optimizing client memory consumption during deep inspection gallery reviews.",
      ],
      evidence: "Complete project repository available on GitHub (Arslan93/AeroInspect-AI).",
    },
  },
  {
    id: "deepguard",
    title: "DeepGuard - AI Photo Detector",
    category: "hackathon",
    categoryLabel: "Hackathons & Vision",
    badge: "National Finalist, IIM Indore Hackathon",
    glyph: "detector",
    summary: "AI-powered image analysis platform designed for digital tampering detection, visual anomalies, and photo verification.",
    points: [
      "Developed responsive React.js frontend and rapid inspection workflow system.",
      "Integrated vision AI inference APIs for anomaly localization and integrity scoring.",
      "Validated under competitive pressure, earning National Finalist recognition at IIM Indore.",
    ],
    tech: ["React.js", "AI APIs", "Computer Vision", "Tailwind CSS", "REST APIs"],
    github: "https://github.com/Arslan93/DeepGuard-",
    demoStatus: "Demo on Request",
    caseStudy: {
      problem: "Rapid proliferation of manipulated media and synthetic digital alterations makes visual content authenticity difficult to assess for non-technical users.",
      solution: "A lightweight cloud-assisted inspection dashboard that batches image analysis and presents clear visual heatmaps of tampering probability.",
      architecture: "React single-page application with modular file upload pipeline connecting to forensic vision API endpoints.",
      keyFeatures: [
        "Multi-image batch upload with instant thumbnail preview",
        "Visual inspection heatmap overlay identifying altered regions",
        "Authenticity confidence scoring matrix",
        "Exportable verification summary report",
      ],
      contribution: "Engineered frontend workflow, API orchestration, and hackathon prototype presentation.",
      technicalChallenges: [
        "Maintaining smooth UI responsiveness while handling high-resolution image uploads.",
        "Designing intuitive visual indicators for probability distributions without overwhelming users.",
      ],
      evidence: "Selected as National Finalist at the prestigious IIM Indore Hackathon with live evaluated prototype.",
    },
  },
  {
    id: "sera",
    title: "SERA - Personal AI Desktop Companion",
    category: "ai",
    categoryLabel: "AI & Desktop Automation",
    badge: "Personal AI & Desktop Automation",
    glyph: "sera",
    summary: "Modular personal AI desktop companion with hands-free voice control, autonomous task execution, and real-time PC automation.",
    points: [
      "Autonomous agentic loop with Groq LLM fallback cascade and resilient error recovery.",
      "FastAPI backend with real-time WebSockets and local system automation hooks.",
      "Hands-free 'Hey Sera' wake-word activation, Whisper STT, and Edge Neural voice synthesis.",
    ],
    tech: ["Python", "FastAPI", "React 18", "Groq AI", "WebSockets", "Whisper STT"],
    github: "https://github.com/Arslan93/Sera-",
    demoStatus: "Open Codebase",
    caseStudy: {
      problem: "Developers and power users waste time navigating disconnected browser windows, terminals, and web AI tools for simple OS and developer workflows.",
      solution: "A single unified desktop companion executing system tasks, code inspection, and natural voice workflows locally.",
      architecture: "React 18 radial UI communicating over bidirectional WebSockets to an asynchronous FastAPI daemon with fallback routing between local models and high-throughput Groq APIs.",
      keyFeatures: [
        "Hands-free 'Hey Sera' wake-word detection",
        "Groq LLM fallback cascade with automatic retry logic",
        "Desktop automation hooks for window and command management",
        "Bidirectional WebSocket telemetry and event stream",
      ],
      contribution: "Designed the system architecture, built the FastAPI backend and WebSocket event stream, integrated Whisper STT / Edge Neural TTS, and created the responsive React dashboard with radial telemetry.",
      technicalChallenges: [
        "Eliminating audio buffer latency during continuous microphone listening.",
        "Preventing infinite agent loops when parsing unexpected OS command errors.",
      ],
      evidence: "Open source repository on GitHub (Arslan93/Sera-) with reproducible local desktop runner instructions.",
    },
  },
  {
    id: "sustainability",
    title: "Sustainability Development System",
    category: "hackathon",
    categoryLabel: "Hackathons & Analytics",
    badge: "Runner-Up, Sage University Hackathon",
    glyph: "sustainability",
    summary: "Smart environmental telemetry and resource visualization platform supporting real-time ecological decision-making.",
    points: [
      "Integrated real-time APIs for telemetry data handling, air quality, and resource tracking.",
      "Engineered dynamic interactive dashboards with decision-support analytics.",
      "Secured Runner-Up recognition at the Sage University National Hackathon.",
    ],
    tech: ["React.js", "Realtime Data", "Data Visualization", "REST APIs"],
    github: "https://github.com/Arslan93",
    demoStatus: "Demo on Request",
    caseStudy: {
      problem: "Fragmented municipal environmental data prevents rapid response to pollution spikes and resource inefficiencies.",
      solution: "An aggregated telemetry dashboard visualizing air quality indices, emissions patterns, and automated alert triggers.",
      architecture: "Event-driven React dashboard parsing time-series sensor feeds and rendering responsive chart cards.",
      keyFeatures: [
        "Real-time sensor telemetry and environmental index charts",
        "Pollution trend analytics with comparative historical baselines",
        "Visual alert indicators for hazardous resource thresholds",
        "Decision-support matrix for municipal resource allocation",
      ],
      contribution: "Engineered frontend data visualizers, API ingestion, and live competition presentation.",
      technicalChallenges: [
        "Normalizing heterogeneous data streams from multiple environmental sensor formats.",
        "Designing responsive charts that remain readable on low-resolution displays.",
      ],
      evidence: "Runner-Up finish at Sage University Hackathon with live evaluated prototype.",
    },
  },
  {
    id: "laxvault",
    title: "LaxVault - Legal Records Dashboard",
    category: "fullstack",
    categoryLabel: "Security & Full-Stack",
    badge: "Legal Tech & Encrypted Records",
    glyph: "vault",
    summary: "Security-focused dashboard for legal practitioners featuring encrypted client case files and role-based access management.",
    points: [
      "Engineered secure case record management interfaces and confidential matter timelines.",
      "Implemented strict role-based access control (RBAC) to safeguard sensitive client documents.",
      "Designed audit trail visualization to track document access and compliance histories.",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "Data Encryption", "RBAC"],
    github: "https://github.com/Arslan93",
    demoStatus: "Demo on Request",
    caseStudy: {
      problem: "Independent lawyers manage sensitive client records across insecure channels, risking confidentiality breaches.",
      solution: "A private, encrypted client portal restricting document visibility by case authorization.",
      architecture: "Full-stack dashboard with field-level encryption protocols and granular permission tokens.",
      keyFeatures: [
        "Encrypted document storage with tamper-evident metadata",
        "Role-based access controls for senior counsel, associates, and clients",
        "Audit activity logs documenting every file retrieval and update",
        "Interactive case timeline tracker for court hearing dates",
      ],
      contribution: "Architected security workflows, client case timeline UI, and permission check logic.",
      technicalChallenges: [
        "Ensuring zero performance penalty when filtering large sets of encrypted case records.",
        "Designing an intuitive legal matter overview for non-technical practitioners.",
      ],
      evidence: "Working prototype and architecture documentation available on request.",
    },
  },
  {
    id: "cleanvision",
    title: "CleanVision India - Civic AI Monitoring",
    category: "ai",
    categoryLabel: "Civic AI & Vision",
    badge: "Civic AI & Image Classification",
    glyph: "cleanvision",
    summary: "Civic platform utilizing computer vision to classify community waste hotspots and route cleanup reports to municipal teams.",
    points: [
      "Designed citizen reporting interface with automated geo-location and photo capture.",
      "Integrated vision classification pipeline to identify waste category and severity.",
      "Created municipal dispatch dashboard with incident prioritization and status tracking.",
    ],
    tech: ["React.js", "FastAPI", "AI Image Classification", "Geo-Location", "Civic Tech"],
    github: "https://github.com/Arslan93",
    demoStatus: "Demo on Request",
    caseStudy: {
      problem: "Municipal cleanup crews lack real-time visibility into illegal dumping hotspots and trash accumulation.",
      solution: "A mobile-first web app allowing citizens to snap photos that AI automatically categorizes and geocodes for municipal dispatch.",
      architecture: "React PWA client sending geo-tagged imagery to a FastAPI inference service that routes tickets.",
      keyFeatures: [
        "One-tap photo reporting with automatic GPS geotagging",
        "Automated AI image classification of waste type (organic, plastic, debris)",
        "Map-based incident cluster view for municipal dispatch routing",
        "Citizen status tracking from reported to cleaned",
      ],
      contribution: "Developed end-to-end prototype, AI classification pipeline connection, and citizen reporting UI.",
      technicalChallenges: [
        "Ensuring reliable image uploads in areas with poor cellular data connectivity.",
        "Calibrating classification confidence thresholds to prevent false incident dispatch.",
      ],
      evidence: "Demonstration prototype and technical architecture available on request.",
    },
  },
];

const achievements = [
  "National Finalist — DeepGuard (IIM Indore Hackathon)",
  "Runner-Up — Sustainability Development System (Sage University Hackathon)",
  "National Competitor — Multiple National-Level Hackathons & Innovation Challenges",
  "AI Engineer Intern — Shippoz E-commerce Automation Workflows",
  "Practical Deployments — AI Inspection, Defect Detection & Enterprise Dashboards",
];

const scrollScenes = [
  {
    label: "01 / Architecture",
    subtitle: "VISUAL COMPUTING // 3D WEBGL",
    title: "A 3D portfolio engineered like a high-performance product demo.",
    copy: "Interactive WebGL shaders, GPU-accelerated meshes, and fluid scroll-linked physics synchronized with Lenis and GSAP.",
    stat: "3D",
    step: "STAGE 01 / 03",
    metrics: [
      { val: "Three.js", label: "3D RUNTIME" },
      { val: "R3F Shaders", label: "VISUAL PIPELINE" },
      { val: "Scroll-Linked", label: "ORCHESTRATION" },
    ],
    logs: [
      "INITIALIZING_3D_CORE: READY [DETERMINISTIC MESH]",
      "GPU_ACCELERATION: ACTIVE // POSTPROCESSING COMPOSER",
    ],
    tags: ["Three.js & R3F", "GLSL Shaders", "ScrollTrigger", "WebGL 2.0"],
  },
  {
    label: "02 / Systems",
    subtitle: "AI & AUTOMATION // FULL-STACK",
    title: "AI, automation, and full-stack work move in one unified flow.",
    copy: "Building agentic workflows, vision inspection pipelines, and robust backend APIs that execute real-world tasks.",
    stat: "AI",
    step: "STAGE 02 / 03",
    metrics: [
      { val: "Agentic Loop", label: "INTELLIGENCE" },
      { val: "FastAPI + WS", label: "BACKEND APIS" },
      { val: "Full-Stack", label: "REACT + PYTHON" },
    ],
    logs: [
      "SERA_AI_AGENT: INITIALIZED // AUTOMATION RUNTIME",
      "BACKEND_PIPELINES: READY // FASTAPI + MONGODB",
    ],
    tags: ["Agentic AI", "SERA Assistant", "FastAPI / Node", "Automation"],
  },
  {
    label: "03 / Velocity",
    subtitle: "HACKATHONS & IMPACT // PRODUCTION",
    title: "Tested prototypes that graduate into production-grade systems.",
    copy: "From national hackathon stages to real-world client workflows: DeepGuard inspection, Shippoz e-commerce, and fast prototyping.",
    stat: "PROD",
    step: "STAGE 03 / 03",
    metrics: [
      { val: "Finalist", label: "IIM INDORE HACKATHON" },
      { val: "Runner-Up", label: "SAGE HACKATHON" },
      { val: "AI Intern", label: "SHIPPOZ E-COMMERCE" },
    ],
    logs: [
      "DEEPGUARD_INSPECTION_SYSTEM: EVALUATED & TESTED",
      "NATIONAL_HACKATHONS: 2x PODIUM RECOGNITION",
    ],
    tags: ["National Finalist", "Shippoz Intern", "DeepGuard AI", "Client Sprints"],
  },
];

function MagneticButton({
  children,
  className,
  href,
  download,
  target,
  rel,
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  className: string;
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handlePointerLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  const props = {
    className: `button magnetic ${className}`,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    "aria-label": ariaLabel,
  };

  if (href) {
    const isExternal = href.startsWith("http");
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        download={download}
        target={target ?? (isExternal ? "_blank" : undefined)}
        rel={rel ?? (isExternal ? "noopener noreferrer" : undefined)}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onClick} {...props}>
      {children}
    </button>
  );
}

function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const x = useSpring(cursorX, { damping: 28, stiffness: 420, mass: 0.35 });
  const y = useSpring(cursorY, { damping: 28, stiffness: 420, mass: 0.35 });
  const [active, setActive] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

    const handleMove = (event: PointerEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      const target = event.target as Element | null;
      setActive(Boolean(target?.closest("a, button, .skill-card, .project-card, .filter-btn")));
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [cursorX, cursorY, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <>
      <motion.span className="custom-cursor" style={{ x, y }} />
      <motion.span className={`custom-cursor-ring ${active ? "is-active" : ""}`} style={{ x, y }} />
    </>
  );
}

function SceneBlock({
  variant,
}: {
  variant:
    | "network"
    | "detector"
    | "aircraft"
    | "sustainability"
    | "contact"
    | "sera"
    | "lookmefy"
    | "skillomate"
    | "vault"
    | "cleanvision";
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className="glyph-fallback" aria-hidden="true" />;
  }

  return (
    <Suspense fallback={<div className="glyph-fallback" aria-hidden="true" />}>
      <MiniGlyphScene variant={variant} />
    </Suspense>
  );
}

export default function PortfolioExperience() {
  const pageRef = useRef<HTMLElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement | null>(null);
  const caseStudyTriggerRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const repeatedAchievements = useMemo(() => [...achievements, ...achievements], []);

  const [selectedCategory, setSelectedCategory] = useState<"all" | "featured" | "ai" | "fullstack" | "hackathon">("all");
  const [activeCaseStudy, setActiveCaseStudy] = useState<Project | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "all") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    return {
      all: projects.length,
      featured: projects.filter((p) => p.category === "featured").length,
      ai: projects.filter((p) => p.category === "ai").length,
      fullstack: projects.filter((p) => p.category === "fullstack").length,
      hackathon: projects.filter((p) => p.category === "hackathon").length,
    };
  }, []);

  const copyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("arslanmansoori93@gmail.com");
      setToastMessage("Email copied to clipboard: arslanmansoori93@gmail.com");
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  const closeCaseStudy = useCallback(() => {
    caseStudyTriggerRef.current?.focus({ preventScroll: true });
    setActiveCaseStudy(null);
  }, []);

  const openCaseStudy = (project: Project, trigger: HTMLButtonElement) => {
    caseStudyTriggerRef.current = trigger;
    setActiveCaseStudy(project);
  };

  useEffect(() => {
    if (!activeCaseStudy) return;

    const previousOverflow = document.body.style.overflow;
    const trigger = caseStudyTriggerRef.current;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => modalCloseRef.current?.focus());

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCaseStudy();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        const first = focusable[0];
        const last = focusable.at(-1);

        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.requestAnimationFrame(() => {
        if (trigger?.isConnected) trigger.focus();
      });
    };
  }, [activeCaseStudy, closeCaseStudy]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileMenuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    const closeMenu = () => setMobileMenuOpen(false);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && mobileMenuRef.current && menuButtonRef.current) {
        const links = Array.from(mobileMenuRef.current.querySelectorAll<HTMLAnchorElement>("a"));
        const first = menuButtonRef.current;
        const last = links.at(-1);

        if (!last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const mediaQuery = window.matchMedia("(min-width: 769px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };

    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleBreakpointChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    const isNarrowViewport = window.matchMedia("(max-width: 768px)").matches;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              start: "top 88%",
              trigger: element,
            },
            y: 0,
          },
        );
      });

      gsap.fromTo(
        ".timeline-progress",
        { scaleY: 0 },
        {
          ease: "none",
          scaleY: 1,
          scrollTrigger: {
            end: "bottom 65%",
            scrub: true,
            start: "top 82%",
            trigger: ".timeline",
          },
        },
      );

      const journey = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".scroll-cinema",
          start: "top top",
          end: "bottom bottom",
          pin: ".cinema-sticky",
          pinSpacing: false,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      journey
        // 3D stage and background continuous orbital transforms
        .fromTo(
          ".scroll-stage",
          { rotateX: 8, rotateY: -22, scale: 0.85, z: -120 },
          { rotateX: -10, rotateY: 24, scale: 1.06, z: 90, duration: 1 },
          0,
        )
        .fromTo(".hero-canvas", { scale: 1.0 }, { scale: 1.12, duration: 1 }, 0)
        .fromTo(".scroll-ring.one", { rotateZ: 0 }, { rotateZ: 260, duration: 1 }, 0)
        .fromTo(".scroll-ring.two", { rotateZ: 70 }, { rotateZ: -200, duration: 1 }, 0)
        .fromTo(".scroll-ring.three", { rotateZ: -50 }, { rotateZ: 170, duration: 1 }, 0)
        .fromTo(".scroll-core", { rotateY: 0, rotateX: 0, rotateZ: 0 }, { rotateY: 280, rotateX: 130, duration: 1 }, 0)
        .fromTo(
          ".scroll-orbit-dot",
          { rotate: 0, transformOrigin: "50% 50%" },
          { rotate: 360, stagger: 0.04, duration: 1 },
          0,
        )

        // Stage 0: Hero Fold (visible at start, stays prominent, then exits)
        .to(".hero-copy", { autoAlpha: 0, y: -35, duration: 0.08, ease: "power2.inOut" }, 0.16)
        .to(".scroll-indicator", { autoAlpha: 0, duration: 0.05, ease: "power1.out" }, 0.10)

        // Stage 1: Architecture Panel
        .fromTo(
          ".cinema-panel-1",
          { autoAlpha: 0, y: 35, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.07, ease: "power2.out" },
          0.20,
        )
        .fromTo(
          ".step-1 .rail-step-num",
          { background: "rgba(37, 99, 235, 0.08)", color: "var(--blue)" },
          { background: "var(--blue)", color: "#ffffff", duration: 0.04 },
          0.20,
        )
        .to(".cinema-panel-1", { autoAlpha: 0, y: -35, scale: 0.96, duration: 0.06, ease: "power2.in" }, 0.44)
        .to(".step-1 .rail-step-num", { background: "rgba(37, 99, 235, 0.08)", color: "var(--blue)", duration: 0.04 }, 0.44)

        // Stage 2: Systems Panel
        .fromTo(
          ".cinema-panel-2",
          { autoAlpha: 0, y: 35, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.07, ease: "power2.out" },
          0.47,
        )
        .fromTo(
          ".step-2 .rail-step-num",
          { background: "rgba(37, 99, 235, 0.08)", color: "var(--blue)" },
          { background: "var(--blue)", color: "#ffffff", duration: 0.04 },
          0.47,
        )
        .to(".cinema-panel-2", { autoAlpha: 0, y: -35, scale: 0.96, duration: 0.06, ease: "power2.in" }, 0.71)
        .to(".step-2 .rail-step-num", { background: "rgba(37, 99, 235, 0.08)", color: "var(--blue)", duration: 0.04 }, 0.71)

        // Stage 3: Velocity Panel
        .fromTo(
          ".cinema-panel-3",
          { autoAlpha: 0, y: 35, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.07, ease: "power2.out" },
          0.74,
        )
        .fromTo(
          ".step-3 .rail-step-num",
          { background: "rgba(37, 99, 235, 0.08)", color: "var(--blue)" },
          { background: "var(--blue)", color: "#ffffff", duration: 0.04 },
          0.74,
        )
        .to(".cinema-panel-3", { autoAlpha: 0, y: -25, scale: 0.97, duration: 0.05, ease: "power2.in" }, 0.94)
        .to(".step-3 .rail-step-num", { background: "rgba(37, 99, 235, 0.08)", color: "var(--blue)", duration: 0.04 }, 0.94)

        // Smooth transition out of 3D stage into About section
        .to(".scroll-stage", { autoAlpha: 0.2, scale: 0.92, duration: 0.06, ease: "power1.out" }, 0.94)
        .to(".scroll-satellites", { autoAlpha: 0, duration: 0.05 }, 0.94);

      // Dramatic Cinematic Entrance for "Builder energy" About section
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#about",
          start: "top 95%",
          toggleActions: "play none none reverse",
        },
      });

      aboutTl
        .fromTo(
          ".about-transition-marker",
          { autoAlpha: 0, scaleX: 0.6 },
          { autoAlpha: 1, scaleX: 1, duration: 0.7, ease: "power3.out" },
        )
        .fromTo(
          ".about-kicker",
          { autoAlpha: 0, y: -25, scale: 0.85 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: "back.out(2)" },
          "-=0.4",
        )
        .fromTo(
          ".about-title",
          {
            autoAlpha: 0,
            y: 55,
            rotateX: 22,
            filter: "blur(10px)",
            transformPerspective: 800,
          },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            filter: "blur(0px)",
            duration: 0.85,
            ease: "power4.out",
          },
          "-=0.35",
        )
        .fromTo(
          ".about-copy-lead",
          { autoAlpha: 0, y: 25 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" },
          "-=0.5",
        )
        .fromTo(
          ".about-main-panel",
          {
            autoAlpha: 0,
            x: isNarrowViewport ? 0 : -60,
            y: isNarrowViewport ? 32 : 0,
            rotateY: -8,
            scale: 0.95,
            transformPerspective: 1000,
          },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .fromTo(
          ".stat-card",
          { autoAlpha: 0, y: 35, scale: 0.85 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            stagger: 0.12,
            duration: 0.65,
            ease: "back.out(1.8)",
          },
          "-=0.5",
        )
        .fromTo(
          ".about-visual",
          {
            autoAlpha: 0,
            x: isNarrowViewport ? 0 : 60,
            y: isNarrowViewport ? 32 : 0,
            rotateY: 12,
            scale: 0.94,
            transformPerspective: 1000,
          },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.65",
        );

      gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 42 },
          {
            autoAlpha: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              start: "top 86%",
              trigger: card,
            },
            y: 0,
          },
        );
      });
    }, pageRef);

    return () => {
      context.revert();
      gsap.ticker.remove(ticker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const scrollTo = (selector: string) => {
    setMobileMenuOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(selector, {
        duration: prefersReducedMotion ? 0.001 : 1.2,
        offset: selector === "#top" ? 0 : -84,
      });
    } else {
      document
        .querySelector(selector)
        ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <main ref={pageRef} className="portfolio-shell">
      <CustomCursor />

      <nav className="site-nav" aria-label="Primary navigation">
        <a
          className="nav-brand"
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            scrollTo("#top");
          }}
        >
          <span className="brand-symbol">AM</span>
          <span>
            <span className="brand-text">
              <span className="brand-full">Arslan Ali Mansoori</span>
              <span className="brand-short">Arslan Ali</span>
            </span>
            <span className="brand-role">AI Engineer & Full-Stack Developer</span>
          </span>
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          className="nav-menu-toggle"
          aria-controls="primary-nav-links"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div
          ref={mobileMenuRef}
          id="primary-nav-links"
          className={`nav-links ${mobileMenuOpen ? "is-open" : ""}`}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#projects");
            }}
          >
            Projects
          </a>
          <a
            href="#skills"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#skills");
            }}
          >
            Skills
          </a>
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#experience");
            }}
          >
            Experience
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#contact");
            }}
          >
            Contact
          </a>
        </div>
      </nav>
      {mobileMenuOpen && (
        <button
          type="button"
          className="nav-backdrop"
          aria-label="Close navigation menu"
          onClick={() => {
            setMobileMenuOpen(false);
            menuButtonRef.current?.focus();
          }}
        />
      )}

      <section className="hero-section scroll-cinema" id="top" aria-label="Scroll animated 3D portfolio journey">
        <div className="cinema-sticky hero-sticky">
          <div className="hero-canvas" aria-hidden="true">
            {prefersReducedMotion ? (
              <div className="reduced-core" />
            ) : (
              <Suspense fallback={<div className="scene-fallback" />}>
                <HeroCoreScene />
              </Suspense>
            )}
          </div>
          {/* Top Mission Overview & Stage Progression Rail */}
          <div className="cinema-top-rail" aria-hidden="true">
            <div className="rail-badge">
              <span className="rail-pulse" />
              <span>SYSTEM CHRONO // SCROLL EXPLORATION</span>
            </div>
            <div className="rail-steps">
              <div className="rail-step step-1">
                <span className="rail-step-num">01</span>
                <span className="rail-step-text">Architecture</span>
              </div>
              <span className="rail-step-divider" />
              <div className="rail-step step-2">
                <span className="rail-step-num">02</span>
                <span className="rail-step-text">AI Systems</span>
              </div>
              <span className="rail-step-divider" />
              <div className="rail-step step-3">
                <span className="rail-step-num">03</span>
                <span className="rail-step-text">Shipped Impact</span>
              </div>
            </div>
          </div>

          <div className="cinema-background" aria-hidden="true">
            <span className="scanline" />
            {/* Holographic orbital satellites surrounding the 3D core */}
            <div className="scroll-satellites" aria-hidden="true">
              <div className="satellite sat-1">
                <span className="sat-pulse cyan" />
                <span className="sat-text">NEURAL CORE // ACTIVE</span>
              </div>
              <div className="satellite sat-2">
                <span className="sat-pulse purple" />
                <span className="sat-text">AGENTIC RUNTIME // v2.4</span>
              </div>
              <div className="satellite sat-3">
                <span className="sat-pulse amber" />
                <span className="sat-text">60 FPS // R3F PIPELINE</span>
              </div>
            </div>
            <div className="scroll-stage">
              <span className="scroll-ring one" />
              <span className="scroll-ring two" />
              <span className="scroll-ring three" />
              <span className="scroll-core">
                <span className="core-face front">AI</span>
                <span className="core-face back">UX</span>
                <span className="core-face right">API</span>
                <span className="core-face left">3D</span>
                <span className="core-face top">WEB</span>
                <span className="core-face bottom">BOT</span>
              </span>
              <span className="scroll-orbit-dot dot-a" />
              <span className="scroll-orbit-dot dot-b" />
              <span className="scroll-orbit-dot dot-c" />
            </div>
          </div>
          <div className="hero-inner">
            <div className="hero-copy">
              <motion.p
                animate={{ opacity: 1, y: 0 }}
                className="eyebrow"
                initial={{ opacity: 0, y: 18 }}
                transition={{ delay: 0.2, duration: 0.65, ease: "easeOut" }}
              >
                AI systems // product engineering // automation
              </motion.p>
              <motion.h1
                animate={{ opacity: 1, y: 0 }}
                className="hero-title"
                initial={{ opacity: 0, y: 28 }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
              >
                <span className="gradient-text">Arslan Ali Mansoori</span>
              </motion.h1>
              <motion.p
                animate={{ opacity: 1, y: 0 }}
                className="hero-role"
                initial={{ opacity: 0, y: 18 }}
                transition={{ delay: 0.42, duration: 0.65, ease: "easeOut" }}
              >
                AI Engineer & Full-Stack Developer
              </motion.p>
              <motion.p
                animate={{ opacity: 1, y: 0 }}
                className="hero-tagline"
                initial={{ opacity: 0, y: 18 }}
                transition={{ delay: 0.5, duration: 0.65, ease: "easeOut" }}
              >
                Bright, practical AI products with polished interfaces, strong automation, and real
                full-stack execution.
              </motion.p>
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="hero-actions"
                initial={{ opacity: 0, y: 18 }}
                transition={{ delay: 0.6, duration: 0.65, ease: "easeOut" }}
              >
                <MagneticButton
                  ariaLabel="View projects"
                  className="primary"
                  onClick={() => scrollTo("#projects")}
                >
                  <Rocket size={18} />
                  View Projects
                </MagneticButton>
                <MagneticButton
                  ariaLabel="Download resume"
                  className="secondary"
                  download
                  href="/arslan-ali-mansoori-resume.pdf"
                >
                  <Download size={18} />
                  Download Resume
                </MagneticButton>
              </motion.div>
            </div>
          </div>
          <div className="cinema-stage-panels">
            {scrollScenes.map((scene, index) => (
              <article className={`cinema-panel cinema-panel-${index + 1}`} key={scene.label}>
                <div className="cinema-panel-header">
                  <div className="cinema-label-group">
                    <span className="cinema-label">{scene.label}</span>
                    <span className="cinema-sub-label">{scene.subtitle}</span>
                  </div>
                  <span className="cinema-step-pill">{scene.step}</span>
                </div>

                <h2>{scene.title}</h2>
                <p>{scene.copy}</p>

                {/* Key Metrics Matrix */}
                <div className="cinema-metrics-grid">
                  {scene.metrics.map((metric) => (
                    <div className="metric-chip" key={metric.label}>
                      <span className="metric-val">{metric.val}</span>
                      <span className="metric-label">{metric.label}</span>
                    </div>
                  ))}
                </div>

                {/* Live Cyber Diagnostic Terminal */}
                <div className="cinema-terminal" aria-hidden="true">
                  <div className="terminal-header">
                    <span className="term-circle red" />
                    <span className="term-circle yellow" />
                    <span className="term-circle green" />
                    <span className="terminal-title">telemetry_diagnostics.log</span>
                  </div>
                  <div className="terminal-body">
                    {scene.logs.map((log) => (
                      <div className="term-line" key={log}>
                        <span className="term-prompt">&gt;</span> {log}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Tags */}
                <div className="cinema-tags">
                  {scene.tags.map((tag) => (
                    <span className="cinema-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="cinema-stat">{scene.stat}</span>
              </article>
            ))}
          </div>
          <div className="scroll-hud" aria-hidden="true">
            <div className="hud-line"><span className="hud-dot" /> SYSTEM CORE // ONLINE</div>
            <div className="hud-coords">3D_SPACE // SCROLL_SYNCHRONIZED</div>
          </div>
          <button
            aria-label="Scroll through 3D portfolio story"
            className="scroll-indicator"
            onClick={() => scrollTo("#about")}
            type="button"
          >
            <ArrowDown size={18} />
          </button>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="section-inner">
          <div className="about-transition-marker" aria-hidden="true">
            <span className="marker-line" />
            <span className="marker-badge">
              <span className="marker-dot" /> SYSTEM_OVERVIEW // CORE_EXPERIENCE
            </span>
            <span className="marker-line" />
          </div>

          <div className="section-header about-header">
            <span className="section-kicker about-kicker">About / Summary</span>
            <h2 className="section-title about-title">
              <span className="title-reveal">Builder energy, grounded in</span>{" "}
              <span className="title-gradient">practical AI systems.</span>
            </h2>
            <p className="section-copy about-copy-lead">
              AI engineer and full-stack developer with a habit of turning fast prototypes into useful,
              polished workflows.
            </p>
          </div>
          <div className="about-grid">
            <div className="about-content-col">
              <div className="glass-panel about-main-panel">
                <div className="panel-tech-header">
                  <span className="status-live-dot" />
                  <span>BIOGRAPHY // FULL-STACK & AI SYSTEMS</span>
                </div>
                <p className="about-copy">
                  AI Engineer and Full-Stack Developer with experience building AI-powered applications,
                  inspection systems, and scalable web platforms using React.js, Node.js, MongoDB, and
                  modern AI tools.
                </p>
                <p className="about-copy">
                  Currently a B.Tech CSE student at Sushila Devi Bansal College of Engineering, balancing
                  intensive coursework with hands-on product building, hackathons, freelance automation
                  work, and a custom CRM business mindset.
                </p>
                <p className="about-copy">
                  Real-world automation and e-commerce experience through Shippoz, with a strong
                  background in rapid prototyping, UI development, and integrating AI workflows into
                  practical products.
                </p>
              </div>
              <div className="stat-grid">
                <div className="stat-card">
                  <span className="stat-value">2024-28</span>
                  <span className="stat-label">B.Tech CSE product-building track</span>
                </div>
                <div className="stat-card">
                  <span className="stat-value">2x</span>
                  <span className="stat-label">major hackathon recognition highlights</span>
                </div>
                <div className="stat-card">
                  <span className="stat-value">AI + Web</span>
                  <span className="stat-label">inspection, automation, dashboards, APIs</span>
                </div>
              </div>
            </div>
            <div className="about-visual glass-panel" aria-hidden="true">
              <SceneBlock variant="network" />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-inner">
          <div className="section-header" data-reveal>
            <span className="section-kicker">Skills</span>
            <h2 className="section-title">Tooling across the full AI product loop.</h2>
          </div>
          <div className="skills-grid">
            {skills.map((group) => {
              const Icon = group.icon;
              return (
                <article className="skill-card" data-reveal key={group.title}>
                  <div className="skill-icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* Shopify Capability Highlight Banner */}
          <div className="shopify-highlight-banner" data-reveal>
            <div className="shopify-badge">
              <ShoppingBag size={14} />
              <span>Shopify Capability Highlight</span>
            </div>
            <h3>Shopify Store Development</h3>
            <p>
              Shopify Store Development — Built the Shopify store for Lookmefy and currently expanding my knowledge of the Shopify ecosystem.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="section-inner">
          <div className="section-header" data-reveal>
            <span className="section-kicker">Experience</span>
            <h2 className="section-title">E-commerce automation and product engineering in motion.</h2>
          </div>
          <div className="experience-wrap">
            <div className="timeline">
              <span className="timeline-progress" aria-hidden="true" />
              <article className="timeline-item" data-reveal>
                <div className="timeline-meta">
                  <span>Shippoz E-commerce</span>
                  <span>May 2026 - Present</span>
                </div>
                <h3>AI Engineer Intern</h3>
                <ul>
                  <li>Co-developed Lookmefy and Skillomate with a team.</li>
                  <li>Built the Shopify store for Lookmefy.</li>
                  <li>Developed Android and iOS mobile applications and handled REST API integration with mobile applications.</li>
                  <li>Implemented RAG workflows and trained and evaluated AI models for intelligent product features.</li>
                  <li>Developed frontend and backend features using React.js, Node.js, and MongoDB.</li>
                  <li>Managed deployment and maintenance using AWS, Vercel, Netlify, and Railway.</li>
                  <li>Debugged and tested applications to improve reliability and performance.</li>
                </ul>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-inner">
          <div className="section-header" data-reveal>
            <span className="section-kicker">Projects &amp; Case Studies</span>
            <h2 className="section-title">Verified engineering projects with depth, architecture, and proof.</h2>
            <p className="section-copy">
              Explore hands-on AI companions, inspection pipelines, and full-stack platforms with detailed problem statements and implementation evidence.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="project-filters" data-reveal>
            <button
              type="button"
              className={`filter-btn ${selectedCategory === "all" ? "active" : ""}`}
              onClick={() => setSelectedCategory("all")}
            >
              All Projects <span className="filter-count">{categoryCounts.all}</span>
            </button>
            <button
              type="button"
              className={`filter-btn ${selectedCategory === "featured" ? "active" : ""}`}
              onClick={() => setSelectedCategory("featured")}
            >
              Featured &amp; Commercial <span className="filter-count">{categoryCounts.featured}</span>
            </button>
            <button
              type="button"
              className={`filter-btn ${selectedCategory === "ai" ? "active" : ""}`}
              onClick={() => setSelectedCategory("ai")}
            >
              AI &amp; Vision <span className="filter-count">{categoryCounts.ai}</span>
            </button>
            <button
              type="button"
              className={`filter-btn ${selectedCategory === "fullstack" ? "active" : ""}`}
              onClick={() => setSelectedCategory("fullstack")}
            >
              Full-Stack &amp; Systems <span className="filter-count">{categoryCounts.fullstack}</span>
            </button>
            <button
              type="button"
              className={`filter-btn ${selectedCategory === "hackathon" ? "active" : ""}`}
              onClick={() => setSelectedCategory("hackathon")}
            >
              Hackathons <span className="filter-count">{categoryCounts.hackathon}</span>
            </button>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <article className="project-card" key={project.id}>
                <div className="project-index" aria-hidden="true">
                  0{index + 1}
                </div>
                <div className="project-visual" aria-hidden="true">
                  <SceneBlock variant={project.glyph} />
                </div>
                <div className="project-body">
                  <div className="project-card-header">
                    <span className="project-badge">
                      <Trophy size={14} />
                      {project.badge}
                    </span>
                    <span
                      className={`demo-status-pill ${
                        project.demoStatus === "Public Platform" || project.demoStatus === "Public Demo" || project.demoStatus === "Open Codebase"
                          ? "public"
                          : "request"
                      }`}
                    >
                      <span className="status-dot" />
                      {project.demoStatus}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul className="project-points">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="tech-pills">
                    {project.tech.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    {project.demoUrl && (
                      <MagneticButton
                        ariaLabel={`Visit website for ${project.title}`}
                        className="primary"
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Globe size={15} />
                        Visit Website
                      </MagneticButton>
                    )}
                    <MagneticButton
                      ariaLabel={`View detailed case study for ${project.title}`}
                      className={project.demoUrl ? "secondary" : "primary"}
                      onClick={(event) => openCaseStudy(project, event.currentTarget)}
                    >
                      <BookOpen size={15} />
                      Case Study
                    </MagneticButton>
                    {project.github && (
                      <MagneticButton
                        ariaLabel={`Open GitHub for ${project.title}`}
                        className="secondary"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaGithub size={15} />
                        GitHub
                      </MagneticButton>
                    )}
                    {!project.demoUrl && !project.github && (
                      <MagneticButton
                        ariaLabel={`Inquire about demo for ${project.title}`}
                        className="secondary"
                        onClick={(event) => openCaseStudy(project, event.currentTarget)}
                      >
                        <ExternalLink size={15} />
                        Demo Info
                      </MagneticButton>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section achievements-section" aria-label="Achievements">
        <div className="section-inner">
          <div className="section-header" data-reveal>
            <span className="section-kicker">Achievements &amp; Recognition</span>
            <h2 className="section-title">Verified recognition from competitive product sprints.</h2>
          </div>
        </div>
        <div className="marquee" data-reveal>
          <div className="marquee-track">
            {repeatedAchievements.map((achievement, index) => (
              <span className="achievement-badge" key={`${achievement}-${index}`}>
                <Trophy size={18} />
                {achievement}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section signal-section" aria-label="Portfolio signal">
        <div className="section-inner signal-grid">
          <div className="signal-copy" data-reveal>
            <span className="section-kicker">Why it stands out</span>
            <h2 className="section-title">Motion with purpose, not just decoration.</h2>
            <p className="section-copy">
              The page uses scroll progress as the controller: every reveal, rotation, and case-study
              entrance can be played forward or backward by the visitor without breaking performance.
            </p>
          </div>
          <div className="signal-list">
            <article className="signal-card" data-reveal>
              <Stars size={22} />
              <h3>Cinematic first fold</h3>
              <p>Layered 3D geometry, smooth cursor response, and strong name-first positioning.</p>
            </article>
            <article className="signal-card" data-reveal>
              <Zap size={22} />
              <h3>Scroll-controlled story</h3>
              <p>Scrubbed animation reverses naturally when visitors move back up the page.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="section-inner">
          <div className="education-contact-grid">
            <article className="education-panel" data-reveal>
              <span className="section-kicker">Education</span>
              <h3>Bachelor of Technology, CSE</h3>
              <p>
                Sushila Devi Bansal College of Engineering, focused on AI systems, web development, and
                practical product building.
              </p>
              <ul className="education-meta">
                <li>
                  <GraduationCap size={18} />
                  2024 - 2028
                </li>
                <li>
                  <MapPin size={18} />
                  Indore, India
                </li>
              </ul>
            </article>
            <article className="contact-panel" data-reveal>
              <div className="contact-content">
                <span className="section-kicker">Contact &amp; Collaboration</span>
                <h2>Let&apos;s build something practical</h2>
                <p>
                  Available for AI workflows, full-stack product builds, e-commerce automation, and fast
                  prototype collaboration.
                </p>
                <ul className="contact-list">
                  <li>
                    <a
                      href="mailto:arslanmansoori93@gmail.com?subject=Project%20Inquiry%20-%20Arslan%27s%20Portfolio"
                      title="Send email to Arslan"
                    >
                      <Mail size={18} />
                      arslanmansoori93@gmail.com
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 ml-2 px-2 py-0.5 rounded bg-blue-50 hover:bg-blue-100 transition-colors"
                      aria-label="Copy email address"
                    >
                      <Copy size={13} /> Copy
                    </button>
                  </li>
                  <li>
                    <a href="tel:+919131045507" title="Call Arslan">
                      <Phone size={18} />
                      +91 9131045507
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/Arslan93"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Arslan's GitHub Profile"
                    >
                      <FaGithub size={18} />
                      github.com/Arslan93
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://linkedin.com/in/arslan-ali-mansoori-bb6237331"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Arslan's LinkedIn Profile"
                    >
                      <FaLinkedinIn size={18} />
                      linkedin.com/in/arslan-ali-mansoori-bb6237331
                    </a>
                  </li>
                </ul>
                <div className="contact-actions">
                  <a
                    className="icon-link magnetic"
                    href="mailto:arslanmansoori93@gmail.com?subject=Project%20Inquiry%20-%20Arslan%27s%20Portfolio"
                    aria-label="Email Arslan"
                  >
                    <Mail size={19} />
                  </a>
                  <a
                    className="icon-link magnetic"
                    href="https://github.com/Arslan93"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open GitHub"
                  >
                    <FaGithub size={19} />
                  </a>
                  <a
                    aria-label="Open LinkedIn"
                    className="icon-link magnetic"
                    href="https://linkedin.com/in/arslan-ali-mansoori-bb6237331"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedinIn size={19} />
                  </a>
                  <a
                    aria-label="Download resume"
                    className="icon-link magnetic"
                    download="Arslan_Ali_Mansoori_Resume.pdf"
                    href="/arslan-ali-mansoori-resume.pdf"
                  >
                    <Download size={19} />
                  </a>
                </div>
              </div>
              <div className="contact-scene" aria-hidden="true">
                <SceneBlock variant="contact" />
              </div>
            </article>
          </div>
        </div>
        <p className="footer-note">
          Designed as a cinematic AI portfolio with reduced-motion support and deploy-ready assets.
        </p>
      </section>

      {/* Case Study Modal Dialog */}
      {activeCaseStudy && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeCaseStudy();
          }}
        >
          <div
            ref={dialogRef}
            className="case-study-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-case-study-title"
            aria-describedby="modal-case-study-summary"
          >
            <div className="case-study-topbar">
              <span className="case-study-badge">
                <Trophy size={14} />
                {activeCaseStudy.badge}
              </span>
              <button
                ref={modalCloseRef}
                className="modal-close-btn"
                onClick={closeCaseStudy}
                aria-label="Close case study dialog"
                type="button"
              >
                <X size={20} />
              </button>
            </div>

            <div className="case-study-content">
              <h3 id="modal-case-study-title" className="case-study-title">
                {activeCaseStudy.title}
              </h3>
              <p id="modal-case-study-summary" className="case-study-summary">
                {activeCaseStudy.summary}
              </p>

            <div className="case-study-grid">
              <div className="case-study-card">
                <h4>
                  <Shield size={16} /> Problem Statement
                </h4>
                <p>{activeCaseStudy.caseStudy.problem}</p>
              </div>

              <div className="case-study-card">
                <h4>
                  <Zap size={16} /> Proposed Solution
                </h4>
                <p>{activeCaseStudy.caseStudy.solution}</p>
              </div>

              <div className="case-study-card full-width">
                <h4>
                  <Layers size={16} /> System Architecture &amp; Tech Stack
                </h4>
                <p>{activeCaseStudy.caseStudy.architecture}</p>
                <div className="tech-pills" style={{ marginTop: "0.8rem" }}>
                  {activeCaseStudy.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <div className="case-study-card">
                <h4>
                  <CheckCircle2 size={16} /> Key Implemented Features
                </h4>
                <ul>
                  {activeCaseStudy.caseStudy.keyFeatures.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="case-study-card">
                <h4>
                  <BrainCircuit size={16} /> My Contribution
                </h4>
                <p>{activeCaseStudy.caseStudy.contribution}</p>
              </div>

              <div className="case-study-card">
                <h4>
                  <Code2 size={16} /> Technical Challenges
                </h4>
                <ul>
                  {activeCaseStudy.caseStudy.technicalChallenges.map((challenge) => (
                    <li key={challenge}>{challenge}</li>
                  ))}
                </ul>
              </div>

              <div className="case-study-card">
                <h4>
                  <Trophy size={16} /> Verified Proof &amp; Outcome
                </h4>
                <p>{activeCaseStudy.caseStudy.evidence}</p>
              </div>
            </div>

            <div className="case-study-footer">
              <div className="demo-status-pill public">
                <span className="status-dot" />
                <span>{activeCaseStudy.demoStatus}</span>
              </div>
              <div className="case-study-footer-actions">
                {activeCaseStudy.demoUrl && (
                  <MagneticButton
                    ariaLabel={`Visit website for ${activeCaseStudy.title}`}
                    className="primary"
                    href={activeCaseStudy.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Globe size={15} />
                    Visit Website
                  </MagneticButton>
                )}
                {activeCaseStudy.github && (
                  <MagneticButton
                    ariaLabel={`Open GitHub repository for ${activeCaseStudy.title}`}
                    className="secondary"
                    href={activeCaseStudy.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub size={15} />
                    GitHub
                  </MagneticButton>
                )}
                <MagneticButton
                  ariaLabel={`Discuss ${activeCaseStudy.title}`}
                  className={activeCaseStudy.demoUrl ? "secondary" : "primary"}
                  onClick={() => {
                    closeCaseStudy();
                    scrollTo("#contact");
                  }}
                >
                  <Mail size={15} />
                  Discuss Project
                </MagneticButton>
              </div>
            </div>
            </div>
          </div>
        </div>
      )}

      {/* Copy Toast Notice */}
      {toastMessage && (
        <div className="toast-notice" role="status" aria-live="polite">
          <Check size={18} color="#10b981" />
          <span>{toastMessage}</span>
        </div>
      )}
    </main>
  );
}
