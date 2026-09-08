"use client";

import {
  ArrowDown,
  BrainCircuit,
  Code2,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Sparkles,
  Stars,
  Trophy,
  Zap,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";

const HeroCoreScene = lazy(() => import("./scenes/HeroCoreScene"));
const MiniGlyphScene = lazy(() => import("./scenes/MiniGlyphScene"));

const skills = [
  {
    title: "Languages",
    icon: Code2,
    items: ["JavaScript", "Python", "Java"],
  },
  {
    title: "Frontend",
    icon: Sparkles,
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Database,
    items: ["Node.js", "MongoDB", "MySQL", "REST APIs"],
  },
  {
    title: "AI / Tools",
    icon: BrainCircuit,
    items: ["Prompt Engineering", "AI APIs", "Git", "GitHub", "Lovable"],
  },
];

const projects = [
  {
    title: "SERA - Personal AI Desktop Companion",
    badge: "Personal AI & Developer Command Center",
    glyph: "sera" as const,
    summary: "Modular personal AI desktop assistant and developer command center with voice and PC automation.",
    points: [
      "Architected autonomous agentic loop with Groq LLM fallback cascade and self-debugging engine.",
      "Built modern React 18 dashboard with 3D radial dials, command palette, and real-time WebSockets.",
      "Integrated hands-free 'Hey Sera' wake-word detection, Whisper STT, and Edge Neural TTS.",
    ],
    tech: ["Python", "FastAPI", "React 18", "Groq AI", "WebSockets", "Voice TTS/STT"],
    github: "https://github.com/Arslan93/Sera-",
  },
  {
    title: "DeepGuard - AI Photo Detector",
    badge: "National Finalist, IIM Indore Hackathon",
    glyph: "detector" as const,
    summary: "AI-powered image analysis platform for defect and photo detection.",
    points: [
      "Built a responsive React.js frontend and workflow system.",
      "Integrated AI APIs for automated image processing and analysis.",
      "Designed the experience for rapid hackathon validation.",
    ],
    tech: ["React.js", "AI APIs", "Image Analysis", "Workflow UI"],
    github: "https://github.com/Arslan93/DeepGuard-",
  },
  {
    title: "AeroInspect AI",
    badge: "Aircraft inspection platform",
    glyph: "aircraft" as const,
    summary: "AI-based aircraft inspection platform for corrosion and defect detection.",
    points: [
      "Implemented automated PDF report generation.",
      "Built a dashboard with history tracking and processing workflow.",
      "Focused on practical inspection-system usability.",
    ],
    tech: ["AI Inspection", "PDF Reports", "Dashboard", "Processing Flow"],
    github: "https://github.com/Arslan93/AeroInspect-AI",
  },
  {
    title: "Sustainability Development System",
    badge: "Runner-Up, Sage University Hackathon",
    glyph: "sustainability" as const,
    summary: "Smart environmental monitoring and visualization platform.",
    points: [
      "Integrated APIs for real-time data handling and analysis.",
      "Built frontend workflows and a presentation-ready dashboard.",
      "Designed visualizations for environmental decision support.",
    ],
    tech: ["APIs", "Realtime Data", "Visualization", "Dashboard"],
    github: "https://github.com/Arslan93",
  },
];

const achievements = [
  "Creator - SERA: Personal AI Desktop & Coding Companion",
  "National Finalist - DeepGuard, IIM Indore Hackathon",
  "Runner-Up - Sustainability Development System, Sage University Hackathon",
  "Multiple national-level hackathon participations",
  "AI Engineer Intern - Shippoz E-commerce",
  "AI-powered workflow and automation builder",
];

const scrollScenes = [
  {
    label: "01 / Architecture",
    subtitle: "VISUAL COMPUTING // 3D WEBGL",
    title: "A 3D portfolio engineered like a high-performance product demo.",
    copy: "Interactive WebGL shaders, GPU-accelerated meshes, and fluid scroll-linked physics that respond in real time.",
    stat: "3D",
    step: "STAGE 01 / 03",
    metrics: [
      { val: "60 FPS", label: "RENDER RATE" },
      { val: "Three.js", label: "3D RUNTIME" },
      { val: "Zero-Lag", label: "GPU PIPELINE" },
    ],
    logs: [
      "INITIALIZING_3D_CORE: OK [900 PARTICLES]",
      "GPU_ACCELERATION: ACTIVE // R3F POSTPROCESSING",
    ],
    tags: ["Three.js & R3F", "GLSL Shaders", "Interactive Physics", "WebGL 2.0"],
  },
  {
    label: "02 / Systems",
    subtitle: "AI & AUTOMATION // FULL-STACK",
    title: "AI, automation, and full-stack work move in one unified flow.",
    copy: "Building agentic workflows, multi-modal vision systems, and robust backend APIs that handle complex enterprise tasks.",
    stat: "AI",
    step: "STAGE 02 / 03",
    metrics: [
      { val: "Multi-Agent", label: "INTELLIGENCE" },
      { val: "< 140ms", label: "API LATENCY" },
      { val: "Full-Stack", label: "REACT + PYTHON" },
    ],
    logs: [
      "SERA_AI_AGENT: RUNNING // WORKFLOWS ATTACHED",
      "AUTOMATED_PIPELINES: ONLINE // FASTAPI + MONGO",
    ],
    tags: ["Agentic AI", "SERA Assistant", "FastAPI / Node", "Automation"],
  },
  {
    label: "03 / Velocity",
    subtitle: "HACKATHONS & IMPACT // PRODUCTION",
    title: "Tested prototypes that graduate into production-grade systems.",
    copy: "From national hackathon stages to client-facing sprints. DeepGuard inspection, Shippoz e-commerce, and high-impact shipping.",
    stat: "REV",
    step: "STAGE 03 / 03",
    metrics: [
      { val: "IIM Finalist", label: "DEEPGUARD HACKATHON" },
      { val: "Runner-Up", label: "SAGE HACKATHON" },
      { val: "AI Intern", label: "SHIPPOZ E-COMMERCE" },
    ],
    logs: [
      "DEEPGUARD_INSPECTION_SYSTEM: SHIPPED & TESTED",
      "NATIONAL_HACKATHONS: 2x PODIUM FINISHES",
    ],
    tags: ["National Finalist", "Shippoz Intern", "DeepGuard AI", "Client Sprints"],
  },
];

function MagneticButton({
  children,
  className,
  href,
  download,
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  className: string;
  href?: string;
  download?: boolean;
  onClick?: () => void;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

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
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} download={download} {...props}>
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
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

    const handleMove = (event: PointerEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      const target = event.target as Element | null;
      setActive(Boolean(target?.closest("a, button, .skill-card, .project-card")));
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
  variant: "network" | "detector" | "aircraft" | "sustainability" | "contact" | "sera";
}) {
  const prefersReducedMotion = useReducedMotion();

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
  const prefersReducedMotion = useReducedMotion();
  const repeatedAchievements = useMemo(() => [...achievements, ...achievements], []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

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
          end: "bottom bottom",
          scrub: 1,
          start: "top top",
          trigger: ".scroll-cinema",
        },
      });

      journey
        .to(".hero-copy", { autoAlpha: 0, y: -45, duration: 0.08, ease: "power2.inOut" }, 0.01)
        .to(".scroll-indicator", { autoAlpha: 0, duration: 0.04, ease: "power1.out" }, 0.01)
        .fromTo(
          ".scroll-stage",
          { rotateX: 8, rotateY: -22, scale: 0.85, z: -120 },
          { rotateX: -10, rotateY: 22, scale: 1.08, z: 90, duration: 1 },
          0,
        )
        .fromTo(".hero-canvas", { scale: 1.02 }, { scale: 1.14, duration: 1 }, 0)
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
        // Panel 1: smoothly enters right after hero starts fading, stays prominent
        .fromTo(
          ".cinema-panel-1",
          { autoAlpha: 0, y: 40, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.07, ease: "power2.out" },
          0.06,
        )
        .to(".cinema-panel-1", { autoAlpha: 0, y: -40, scale: 0.96, duration: 0.06, ease: "power2.in" }, 0.35)
        // Panel 2: seamlessly enters as Panel 1 fades out (no empty gap)
        .fromTo(
          ".cinema-panel-2",
          { autoAlpha: 0, y: 40, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.07, ease: "power2.out" },
          0.36,
        )
        .to(".cinema-panel-2", { autoAlpha: 0, y: -40, scale: 0.96, duration: 0.06, ease: "power2.in" }, 0.65)
        // Panel 3: seamlessly enters as Panel 2 fades out (no empty gap)
        .fromTo(
          ".cinema-panel-3",
          { autoAlpha: 0, y: 40, scale: 0.96 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.07, ease: "power2.out" },
          0.66,
        )
        .to(".cinema-panel-3", { autoAlpha: 0, y: -40, scale: 0.96, duration: 0.06, ease: "power2.in" }, 0.90)
        // High-tech cinematic outro: 3D cube, satellites, top rail, and canvas warp out cleanly
        .to(
          ".scroll-stage",
          {
            autoAlpha: 0,
            scale: 1.25,
            z: 220,
            duration: 0.1,
            ease: "power2.in",
          },
          0.88,
        )
        .to(
          [".scroll-satellites", ".scroll-hud", ".cinema-top-rail"],
          {
            autoAlpha: 0,
            y: -25,
            duration: 0.08,
            ease: "power2.in",
          },
          0.88,
        )
        .to(".hero-canvas", { autoAlpha: 0, scale: 1.2, duration: 0.1 }, 0.88)
        .to(".cinema-background", { autoAlpha: 0, duration: 0.1 }, 0.90);

      // Dedicated cinematic entrance animation for "Builder energy" About section
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#about",
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });

      aboutTl
        .fromTo(
          ".about-transition-marker",
          { autoAlpha: 0, scaleX: 0.75 },
          { autoAlpha: 1, scaleX: 1, duration: 0.6, ease: "power3.out" },
        )
        .fromTo(
          ".about-kicker",
          { autoAlpha: 0, y: -18, scale: 0.9 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.7)" },
          "-=0.3",
        )
        .fromTo(
          ".about-title .title-reveal",
          { autoAlpha: 0, y: 32, filter: "blur(6px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: "power3.out" },
          "-=0.25",
        )
        .fromTo(
          ".about-title .title-gradient",
          { autoAlpha: 0, y: 32, filter: "blur(6px)", scale: 0.96 },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", scale: 1, duration: 0.6, ease: "power3.out" },
          "-=0.45",
        )
        .fromTo(
          ".about-copy-lead",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" },
          "-=0.35",
        )
        .fromTo(
          ".about-main-panel",
          { autoAlpha: 0, x: -40, scale: 0.97 },
          { autoAlpha: 1, x: 0, scale: 1, duration: 0.7, ease: "power3.out" },
          "-=0.3",
        )
        .fromTo(
          ".stat-card",
          { autoAlpha: 0, y: 28, scale: 0.9 },
          { autoAlpha: 1, y: 0, scale: 1, stagger: 0.1, duration: 0.55, ease: "back.out(1.5)" },
          "-=0.45",
        )
        .fromTo(
          ".about-visual",
          { autoAlpha: 0, x: 40, rotateY: 10, scale: 0.95 },
          { autoAlpha: 1, x: 0, rotateY: 0, scale: 1, duration: 0.75, ease: "power3.out" },
          "-=0.55",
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
    };
  }, [prefersReducedMotion]);

  const scrollTo = (selector: string) => {
    document
      .querySelector(selector)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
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
            <span className="brand-text">Arslan Ali Mansoori</span>
            <span className="brand-role">AI Engineer & Full-Stack Developer</span>
          </span>
        </a>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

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
              <div className="rail-step">
                <span className="rail-step-num">01</span>
                <span className="rail-step-text">Architecture</span>
              </div>
              <span className="rail-step-divider" />
              <div className="rail-step">
                <span className="rail-step-num">02</span>
                <span className="rail-step-text">AI Systems</span>
              </div>
              <span className="rail-step-divider" />
              <div className="rail-step">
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
                  <li>Worked on AI-integrated solutions and automation workflows for e-commerce operations.</li>
                  <li>Collaborated with development teams on API integration, data handling, and workflow optimization.</li>
                  <li>Contributed to frontend and backend development using React.js, Node.js, and MongoDB.</li>
                  <li>Participated in debugging, testing, and improving system performance and user experience.</li>
                </ul>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-inner">
          <div className="section-header" data-reveal>
            <span className="section-kicker">Projects</span>
            <h2 className="section-title">Case studies with depth, motion, and proof.</h2>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-index" aria-hidden="true">
                  0{index + 1}
                </div>
                <div className="project-visual" aria-hidden="true">
                  <SceneBlock variant={project.glyph} />
                </div>
                <div className="project-body">
                  <span className="project-badge">
                    <Trophy size={14} />
                    {project.badge}
                  </span>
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
                    <MagneticButton
                      ariaLabel={`Open GitHub for ${project.title}`}
                      className="secondary"
                      href={project.github || "https://github.com/Arslan93"}
                    >
                      <FaGithub size={16} />
                      GitHub
                    </MagneticButton>
                    <MagneticButton
                      ariaLabel={`Discuss live demo for ${project.title}`}
                      className="secondary"
                      href="#contact"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </MagneticButton>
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
            <span className="section-kicker">Achievements</span>
            <h2 className="section-title">Recognition from national-level product sprints.</h2>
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
              The page now uses scroll progress as the controller: every reveal, rotation, and case-study
              entrance can be played forward or backward by the visitor.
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
                <span className="section-kicker">Contact</span>
                <h2>Let&apos;s build something</h2>
                <p>
                  Available for AI workflows, full-stack product builds, e-commerce automation, and fast
                  prototype collaboration.
                </p>
                <ul className="contact-list">
                  <li>
                    <a href="mailto:arslanmansoori93@gmail.com">
                      <Mail size={18} />
                      arslanmansoori93@gmail.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+919131045507">
                      <Phone size={18} />
                      +91 9131045507
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/Arslan93">
                      <FaGithub size={18} />
                      github.com/Arslan93
                    </a>
                  </li>
                  <li>
                    <a href="https://linkedin.com/in/arslan-ali-mansoori-bb6237331">
                      <FaLinkedinIn size={18} />
                      linkedin.com/in/arslan-ali-mansoori-bb6237331
                    </a>
                  </li>
                </ul>
                <div className="contact-actions">
                  <a className="icon-link magnetic" href="mailto:arslanmansoori93@gmail.com" aria-label="Email Arslan">
                    <Mail size={19} />
                  </a>
                  <a className="icon-link magnetic" href="https://github.com/Arslan93" aria-label="Open GitHub">
                    <FaGithub size={19} />
                  </a>
                  <a
                    aria-label="Open LinkedIn"
                    className="icon-link magnetic"
                    href="https://linkedin.com/in/arslan-ali-mansoori-bb6237331"
                  >
                    <FaLinkedinIn size={19} />
                  </a>
                  <a
                    aria-label="Download resume"
                    className="icon-link magnetic"
                    download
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
    </main>
  );
}
