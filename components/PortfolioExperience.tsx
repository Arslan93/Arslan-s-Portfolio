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
  },
];

const achievements = [
  "National Finalist - DeepGuard, IIM Indore Hackathon",
  "Runner-Up - Sustainability Development System, Sage University Hackathon",
  "Multiple national-level hackathon participations",
  "AI Engineer Intern - Shippoz E-commerce",
  "AI-powered workflow and automation builder",
];

const scrollScenes = [
  {
    label: "01 / Identity",
    title: "A 3D portfolio that opens like a product demo.",
    copy: "The hero scene rotates, scales, and sharpens as you scroll, so the first impression feels alive instead of static.",
    stat: "3D",
  },
  {
    label: "02 / Systems",
    title: "AI, automation, and full-stack work move in one flow.",
    copy: "Each scroll section reveals a different layer: skills, product thinking, hackathon execution, and practical engineering.",
    stat: "AI",
  },
  {
    label: "03 / Proof",
    title: "Projects land as cinematic case-study cards.",
    copy: "The motion is reversible by design: scroll down to unfold the experience, scroll back up to rewind it.",
    stat: "REV",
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

function IntroOverlay({ onSkip }: { onSkip: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startedAt = performance.now();
    let frame = 0;

    const tick = () => {
      const elapsed = performance.now() - startedAt;
      const nextProgress = Math.min(100, Math.round((elapsed / 1500) * 100));
      setProgress(nextProgress);
      if (nextProgress < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(onSkip, 260);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onSkip]);

  return (
    <motion.div className="intro-loader" exit={{ opacity: 0 }} initial={{ opacity: 1 }}>
      <div className="intro-panel">
        <div className="intro-mark" aria-hidden="true">
          AM
        </div>
        <p className="intro-copy">Assembling neural geometry</p>
        <div className="intro-bar" aria-hidden="true">
          <span className="intro-progress" style={{ width: `${progress}%` }} />
        </div>
        <div className="intro-meta">
          <span>{progress}%</span>
          <button className="skip-intro" type="button" onClick={onSkip}>
            Skip
          </button>
        </div>
      </div>
    </motion.div>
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
  variant: "network" | "detector" | "aircraft" | "sustainability" | "contact";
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
  const [introVisible, setIntroVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const repeatedAchievements = useMemo(() => [...achievements, ...achievements], []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 42 },
            {
              autoAlpha: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                start: "top 86%",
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
          .fromTo(
            ".scroll-stage",
            { rotateX: 10, rotateY: -18, scale: 0.88, z: -120 },
            { rotateX: -8, rotateY: 16, scale: 1.06, z: 80 },
            0,
          )
          .fromTo(".scroll-ring.one", { rotateZ: 0 }, { rotateZ: 250 }, 0)
          .fromTo(".scroll-ring.two", { rotateZ: 70 }, { rotateZ: -190 }, 0)
          .fromTo(".scroll-ring.three", { rotateZ: -50 }, { rotateZ: 160 }, 0)
          .fromTo(".scroll-core", { rotateY: 0, rotateX: 0 }, { rotateY: 260, rotateX: 120 }, 0)
          .fromTo(
            ".scroll-orbit-dot",
            { rotate: 0, transformOrigin: "50% 50%" },
            { rotate: 360, stagger: 0.04 },
            0,
          );

        gsap.utils.toArray<HTMLElement>(".cinema-panel").forEach((panel) => {
          gsap.fromTo(
            panel,
            { autoAlpha: 0.2, filter: "blur(5px)", scale: 0.92, y: 70 },
            {
              autoAlpha: 1,
              duration: 0.45,
              ease: "power2.out",
              filter: "blur(0px)",
              scale: 1,
              scrollTrigger: {
                end: "bottom 45%",
                scrub: true,
                start: "top 72%",
                trigger: panel,
              },
              y: 0,
            },
          );
        });

        gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
          gsap.fromTo(
            card,
            { autoAlpha: 0, rotateX: 8, y: 56 },
            {
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              rotateX: 0,
              scrollTrigger: {
                start: "top 84%",
                trigger: card,
              },
              y: 0,
            },
          );
        });
      }
    }, pageRef);

    return () => context.revert();
  }, [prefersReducedMotion]);

  const scrollTo = (selector: string) => {
    document
      .querySelector(selector)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <main ref={pageRef} className="portfolio-shell">
      <CustomCursor />
      {introVisible && !prefersReducedMotion ? (
        <IntroOverlay onSkip={() => setIntroVisible(false)} />
      ) : null}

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

      <section className="hero-section" id="top">
        <div className="hero-canvas" aria-hidden="true">
          {prefersReducedMotion ? (
            <div className="reduced-core" />
          ) : (
            <Suspense fallback={<div className="scene-fallback" />}>
              <HeroCoreScene />
            </Suspense>
          )}
        </div>
        <div className="hero-inner">
          <div className="hero-copy">
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="eyebrow"
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: 1.05, duration: 0.65, ease: "easeOut" }}
            >
              AI systems // product engineering // automation
            </motion.p>
            <motion.h1
              animate={{ opacity: 1, y: 0 }}
              className="hero-title"
              initial={{ opacity: 0, y: 28 }}
              transition={{ delay: 1.16, duration: 0.8, ease: "easeOut" }}
            >
              <span className="gradient-text">Arslan Ali Mansoori</span>
            </motion.h1>
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="hero-role"
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: 1.28, duration: 0.65, ease: "easeOut" }}
            >
              AI Engineer & Full-Stack Developer
            </motion.p>
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="hero-tagline"
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: 1.36, duration: 0.65, ease: "easeOut" }}
            >
              Building AI-powered products, from hackathon prototypes to production systems.
            </motion.p>
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: 1.46, duration: 0.65, ease: "easeOut" }}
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
        <button
          aria-label="Scroll to about section"
          className="scroll-indicator"
          onClick={() => scrollTo("#about")}
          type="button"
        >
          <ArrowDown size={18} />
        </button>
      </section>

      <section className="scroll-cinema" aria-label="Scroll animated 3D portfolio journey">
        <div className="cinema-sticky">
          <div className="cinema-background" aria-hidden="true">
            <span className="scanline" />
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
        </div>
        <div className="cinema-content">
          {scrollScenes.map((scene) => (
            <article className="cinema-panel" key={scene.label}>
              <span className="cinema-label">{scene.label}</span>
              <h2>{scene.title}</h2>
              <p>{scene.copy}</p>
              <span className="cinema-stat">{scene.stat}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-inner">
          <div className="section-header" data-reveal>
            <span className="section-kicker">About / Summary</span>
            <h2 className="section-title">Builder energy, grounded in practical AI systems.</h2>
            <p className="section-copy">
              AI engineer and full-stack developer with a habit of turning fast prototypes into useful,
              polished workflows.
            </p>
          </div>
          <div className="about-grid">
            <div>
              <div className="glass-panel" data-reveal>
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
                <div className="stat-card" data-reveal>
                  <span className="stat-value">2024-28</span>
                  <span className="stat-label">B.Tech CSE product-building track</span>
                </div>
                <div className="stat-card" data-reveal>
                  <span className="stat-value">2x</span>
                  <span className="stat-label">major hackathon recognition highlights</span>
                </div>
                <div className="stat-card" data-reveal>
                  <span className="stat-value">AI + Web</span>
                  <span className="stat-label">inspection, automation, dashboards, APIs</span>
                </div>
              </div>
            </div>
            <div className="about-visual glass-panel" data-reveal aria-hidden="true">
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
                      href="https://github.com/Arslan93"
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
