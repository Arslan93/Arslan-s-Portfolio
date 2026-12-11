"use client";

import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Medal,
  Menu,
  Phone,
  Rocket,
  Send,
  Sparkles,
  Trophy,
  User,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import React, { useCallback, useEffect, useRef, useState } from "react";
import CaseStudyModal from "./portfolio/CaseStudyModal";
import {
  achievements,
  certifications,
  contact,
  education,
  experience,
  profile,
  projects,
  services,
  skills,
  stats,
} from "./portfolio/data";
import type { Project } from "./portfolio/data";
import { HoloBrain, HoloCore, HoloGlobe, HoloPlatform, Starfield } from "./portfolio/holo";
import { usePrefersReducedMotion } from "./portfolio/hooks";
import { TechIcon, techStack } from "./portfolio/icons";
import Intro from "./portfolio/Intro";
import ProjectArt from "./portfolio/ProjectArt";
import { SectionHeading, Typewriter } from "./portfolio/ui";

const navItems = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "contact", label: "Contact" },
];

const focusAreas = ["RAG systems", "computer vision pipelines", "AI-powered web apps", "Android & iOS features", "LLM desktop assistants"];

const showcase = projects.filter((project) => project.kind !== "more");
const more = projects.filter((project) => project.kind === "more");
const statIcons = [Rocket, Code2, Trophy, BadgeCheck];
const rankIcons = [Trophy, Award, Medal];

const liveLinks = [
  { tag: "Live", label: "lookmefy.in", sub: "Virtual try-on platform", href: "https://lookmefy.in/" },
  { tag: "Live", label: "skillomate.in", sub: "AI learning platform", href: "https://skillomate.in/" },
  { tag: "Code", label: "Arslan93/Sera-", sub: "SERA desktop assistant", href: "https://github.com/Arslan93/Sera-" },
  { tag: "Code", label: "Arslan93/DeepGuard-", sub: "AI media detection", href: "https://github.com/Arslan93/DeepGuard-" },
  { tag: "Code", label: "Arslan93/AeroInspect-AI", sub: "Drone crack detection", href: "https://github.com/Arslan93/AeroInspect-AI" },
  { tag: "Profile", label: "github.com/Arslan93", sub: "All repositories", href: "https://github.com/Arslan93" },
];

const orbitIcons = ["Python", "TypeScript", "React", "TensorFlow", "Docker", "MongoDB"];

/** Corner-bracket frame used around portraits and holograms. */
function Frame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`frame ${className}`}>
      {children}
      <span className="frame-tag frame-tag-a">&lt;/&gt;</span>
      <span className="frame-tag frame-tag-b">{"{ }"}</span>
      <span className="frame-tag frame-tag-c">AI</span>
    </div>
  );
}

/** Portrait if one is configured, otherwise a holographic monogram. */
function Portrait({ hero = false }: { hero?: boolean }) {
  if (profile.photo) {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="portrait-img"
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width={1000}
          height={1000}
          loading={hero ? "eager" : "lazy"}
          decoding="async"
        />
        <span className="portrait-shade" aria-hidden="true" />
        {hero ? <span className="portrait-scan" aria-hidden="true" /> : null}
      </>
    );
  }
  if (hero) return <HoloBrain variant="gold" className="portrait-holo" />;
  return (
    <div className="monogram" aria-hidden="true">
      <span className="monogram-grid" />
      <span className="monogram-scan" />
      <span className="monogram-text">AM</span>
    </div>
  );
}

export default function PortfolioExperience() {
  const pageRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const timelineRef = useRef<HTMLOListElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const caseStudyTriggerRef = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();

  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [copied, setCopied] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [skillIndex, setSkillIndex] = useState(1);
  const [serviceIndex, setServiceIndex] = useState(1);
  const [projectId, setProjectId] = useState(showcase[0].id);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const selected = showcase.find((project) => project.id === projectId) ?? showcase[0];
  const activeSkill = skills[skillIndex];
  const activeService = services[serviceIndex];
  const sectionIndex = Math.max(0, navItems.findIndex((item) => item.id === activeSection));
  const nextSection = navItems[sectionIndex + 1];

  const goTo = useCallback(
    (event: React.MouseEvent<HTMLElement>, id: string) => {
      event.preventDefault();
      setMenuOpen(false);
      window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (!target) return;
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        window.history.replaceState(null, "", id === "top" ? window.location.pathname : `#${id}`);
      });
    },
    [reduced],
  );

  const copyEmail = () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(contact.email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    });
  };

  const sendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `Portfolio enquiry from ${form.name || "a visitor"}`;
    const body = `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const openCaseStudy = useCallback((project: Project, trigger: HTMLElement) => {
    caseStudyTriggerRef.current = trigger;
    setActiveProject(project);
  }, []);

  const openByName = (name: string, trigger: HTMLElement) => {
    const project = projects.find((item) => item.name === name);
    if (project) openCaseStudy(project, trigger);
  };

  const closeCaseStudy = useCallback(() => {
    setActiveProject(null);
    const trigger = caseStudyTriggerRef.current;
    window.requestAnimationFrame(() => {
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    });
  }, []);

  // Mobile menu: focus trap, Escape, outside click, close at desktop width.
  useEffect(() => {
    if (!menuOpen) return;
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const close = () => setMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key === "Tab" && menuRef.current && menuButtonRef.current) {
        const links = Array.from(menuRef.current.querySelectorAll<HTMLAnchorElement>("a"));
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
    const mediaQuery = window.matchMedia("(min-width: 1201px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target) && !menuButtonRef.current?.contains(target)) close();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    mediaQuery.addEventListener("change", onBreakpoint);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      mediaQuery.removeEventListener("change", onBreakpoint);
    };
  }, [menuOpen]);

  // Scroll-linked UI: header state, progress bar, journey line.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      headerRef.current?.classList.toggle("is-scrolled", scrollY > 12);
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      const timeline = timelineRef.current;
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const anchor = window.innerHeight * 0.6;
        const progress = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height));
        timeline.style.setProperty("--progress", String(reduced ? 1 : progress));
        timeline.querySelectorAll<HTMLElement>(".journey-item").forEach((item) => {
          item.classList.toggle("is-active", reduced || item.getBoundingClientRect().top < anchor);
        });
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  // Track the section in view for the nav and the section HUD.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Reveal-on-scroll and count-up stats.
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
      Array.from(group.children).forEach((child, index) => (child as HTMLElement).style.setProperty("--d", String(index)));
    });
    const revealables = root.querySelectorAll<HTMLElement>("[data-reveal], [data-stagger] > *");
    const counters = root.querySelectorAll<HTMLElement>("[data-count]");
    if (reduced) {
      revealables.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const runCounter = (element: HTMLElement) => {
      const target = Number(element.dataset.count);
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        element.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          if (element.dataset.count) runCounter(element);
          else element.classList.add("is-visible");
          observer.unobserve(element);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    revealables.forEach((element) => observer.observe(element));
    counters.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [reduced]);

  // Pointer-following glow on cards.
  const handleSpotlight = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  };

  const renderSkillCard = (index: number, side: "left" | "right") => {
    const group = skills[index];
    const Icon = group.icon;
    return (
      <button
        key={group.title}
        type="button"
        className={`hub-card hub-${side} ${skillIndex === index ? "is-active" : ""}`}
        onMouseEnter={() => setSkillIndex(index)}
        onFocus={() => setSkillIndex(index)}
        onClick={() => setSkillIndex(index)}
        aria-pressed={skillIndex === index}
      >
        <span className="hub-card-head">
          <span className="hub-icon">
            <Icon size={18} />
          </span>
          <span>
            <span className="hub-title">{group.title}</span>
            <span className="hub-blurb">{group.blurb}</span>
          </span>
        </span>
        <span className="hub-icons">
          {group.items.slice(0, 5).map((item) => (
            <span className="hub-mini" key={item} title={item}>
              <TechIcon name={item} size={15} />
            </span>
          ))}
        </span>
      </button>
    );
  };

  const renderServiceCard = (index: number, side: "left" | "right") => {
    const service = services[index];
    const Icon = service.icon;
    return (
      <button
        key={service.title}
        type="button"
        className={`hub-card hub-${side} ${serviceIndex === index ? "is-active" : ""}`}
        onMouseEnter={() => setServiceIndex(index)}
        onFocus={() => setServiceIndex(index)}
        onClick={() => setServiceIndex(index)}
        aria-pressed={serviceIndex === index}
      >
        <span className="hub-card-head">
          <span className="hub-icon">
            <Icon size={18} />
          </span>
          <span>
            <span className="hub-title">{service.title}</span>
            <span className="hub-blurb">{service.blurb}</span>
          </span>
        </span>
        <ArrowRight size={16} className="hub-arrow" aria-hidden="true" />
      </button>
    );
  };

  return (
    <main ref={pageRef} className="site">
      <Intro />
      <Starfield />
      <div className="nebula" aria-hidden="true" />

      <a className="skip-link" href="#about">
        Skip to content
      </a>

      {/* ------------------------------------------------------------ HEADER */}
      <header ref={headerRef} className="header">
        <div className="header-inner">
          <a className="brand" href="#top" onClick={(event) => goTo(event, "top")} aria-label="Arslan Ali Mansoori, home">
            <span className="brand-mark" aria-hidden="true">
              AM
            </span>
            <span className="brand-text">
              <span className="brand-name">Arslan Ali Mansoori</span>
              <span className="brand-role">AI Engineer</span>
            </span>
          </a>

          <nav className="nav" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "is-active" : undefined}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={(event) => goTo(event, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="btn btn-outline btn-sm header-cta" href="#contact" onClick={(event) => goTo(event, "contact")}>
              Let&apos;s Build <ArrowRight size={15} />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="icon-btn menu-toggle"
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <span ref={progressRef} className="scroll-progress" aria-hidden="true" />

        <div ref={menuRef} id="mobile-menu" className={`mobile-menu ${menuOpen ? "is-open" : ""}`} hidden={!menuOpen}>
          <nav aria-label="Mobile">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                style={{ "--d": index } as React.CSSProperties}
                className={activeSection === item.id ? "is-active" : undefined}
                onClick={(event) => goTo(event, item.id)}
              >
                <span className="menu-num">0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="btn btn-gold" href={contact.resume} download="Arslan_Ali_Mansoori_Resume.pdf">
            <Download size={16} /> Download Resume
          </a>
        </div>
      </header>

      {/* Fixed indicator: current section and what comes next. */}
      <div className="section-hud" aria-hidden="true">
        <span className="hud-line" />
        <span className="hud-current" key={activeSection}>
          {navItems[sectionIndex].label}
        </span>
        {nextSection && <span className="hud-next">Up next — {nextSection.label}</span>}
      </div>

      {/* ------------------------------------------------------------ HERO */}
      <section className="hero" id="top" aria-label="Introduction">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="hello hero-in" style={{ "--d": 0 } as React.CSSProperties}>
              Hello, I&apos;m
            </p>
            <h1 className="hero-title hero-in" style={{ "--d": 1 } as React.CSSProperties} aria-label={profile.name}>
              <span className="gold-text">Arslan Ali</span>
              <span>Mansoori</span>
            </h1>
            <p className="hero-role hero-in" style={{ "--d": 2 } as React.CSSProperties}>
              <BrainCircuit size={20} aria-hidden="true" />
              AI Engineer &amp; Full-Stack Developer
            </p>
            <p className="hero-focus hero-in" style={{ "--d": 3 } as React.CSSProperties}>
              Building <Typewriter phrases={focusAreas} />
            </p>
            <ul className="hero-tags hero-in" style={{ "--d": 4 } as React.CSSProperties}>
              {profile.heroTags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="hero-actions hero-in" style={{ "--d": 5 } as React.CSSProperties}>
              <a className="btn btn-gold btn-lg" href="#projects" onClick={(event) => goTo(event, "projects")}>
                View Projects <ArrowRight size={18} className="btn-arrow" />
              </a>
              <a className="btn btn-outline btn-lg" href="#about" onClick={(event) => goTo(event, "about")}>
                About Me <User size={17} />
              </a>
              <a className="btn-link" href={contact.resume} target="_blank" rel="noopener noreferrer">
                View Resume <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="hero-visual hero-in" style={{ "--d": 2 } as React.CSSProperties}>
            {profile.photo ? null : (
              <span className="hero-ai" aria-hidden="true">
                AI
              </span>
            )}
            <Frame className="hero-frame">
              <Portrait hero />
            </Frame>
            <span className="float-label fl-a" aria-hidden="true">
              <Sparkles size={13} /> Generative AI
            </span>
            <span className="float-label fl-b" aria-hidden="true">
              <Cpu size={13} /> AI Engineer
            </span>
            <span className="float-label fl-c" aria-hidden="true">
              <Code2 size={13} /> Full-Stack
            </span>
            <HoloPlatform />
          </div>
        </div>

        <div className="container">
          <dl className="hero-stats" data-stagger>
            {stats.map((stat, index) => {
              const Icon = statIcons[index] ?? Sparkles;
              return (
                <div className="stat" key={stat.label}>
                  <span className="stat-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <dt>
                    {stat.label}
                    <span className="stat-detail">{stat.detail}</span>
                  </dt>
                  <dd>
                    <span data-count={stat.value}>{stat.value}</span>
                    {stat.suffix}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>

        <div className="marquee" aria-label="Technologies I work with">
          <ul className="marquee-track">
            {[...techStack, ...techStack].map((tech, index) => (
              <li key={index} aria-hidden={index >= techStack.length ? "true" : undefined}>
                <TechIcon name={tech.name} size={18} />
                {tech.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ ABOUT */}
      <section className="section" id="about">
        <div className="container">
          <SectionHeading kicker="About me" title="Intro" />
          <div className="about-layout">
            <figure className="about-portrait" data-reveal>
              <Frame>
                <Portrait />
              </Frame>
              <figcaption>Arslan Ali Mansoori, AI Engineer</figcaption>
            </figure>

            <div className="holo-card about-card" data-reveal>
              <p className="about-lead">{profile.summary}</p>
              {aboutOpen && (
                <div className="about-more">
                  <p>
                    At Shippoz in Indore I co-developed two live platforms, <strong>Lookmefy</strong> and{" "}
                    <strong>Skillomate</strong>: RAG workflows and model evaluation, React.js and Node.js features,
                    Android and iOS integrations over REST APIs, and deployments on AWS, Vercel, Netlify and Railway.
                  </p>
                  <p>
                    On my own I build AI tools, from an AI safety evaluation workbench to a drone crack-detection system,
                    and I compete in hackathons. Most recently I won 1st place at the IIT Indore × IBM Qiskit Fall Fest
                    2026.
                  </p>
                </div>
              )}
              <button type="button" className="text-btn" onClick={() => setAboutOpen((open) => !open)} aria-expanded={aboutOpen}>
                {aboutOpen ? "View less" : "View more"}
              </button>

              <ul className="chip-row">
                {["B.Tech CS – Software Engineering", "AI Engineering", "RAG Systems", "Computer Vision", "Full-Stack Development", "React Native"].map(
                  (chip) => (
                    <li key={chip}>{chip}</li>
                  ),
                )}
              </ul>

              <div className="about-facts">
                <div>
                  <span className="fact-label">Studying</span>
                  <span className="fact-value">B.Tech CS, 2024 – 2028</span>
                </div>
                <div>
                  <span className="fact-label">Main focus</span>
                  <span className="fact-value">AI engineering & RAG systems</span>
                </div>
                <div>
                  <span className="fact-label">Also building</span>
                  <span className="fact-value">Web apps, mobile apps, AI tools</span>
                </div>
              </div>

              <div className="card-actions">
                <a className="btn btn-gold" href="#journey" onClick={(event) => goTo(event, "journey")}>
                  More About Me <ArrowRight size={16} />
                </a>
                <a className="btn btn-outline" href="#contact" onClick={(event) => goTo(event, "contact")}>
                  Get in touch
                </a>
              </div>
            </div>
          </div>

          <div className="about-pair" data-stagger>
            <div className="holo-card">
              <h3 className="card-heading">What I build</h3>
              <p className="card-sub">Intelligent systems and the apps around them, from the model to the interface.</p>
              <ul className="dot-list two-col">
                <li>AI-powered web apps</li>
                <li>RAG & LLM systems</li>
                <li>Computer vision pipelines</li>
                <li>Android & iOS features</li>
                <li>Desktop AI assistants</li>
                <li>Cloud deployments</li>
              </ul>
            </div>
            <div className="holo-card">
              <h3 className="card-heading">Right now</h3>
              <p className="card-sub">What I&apos;m working on this year.</p>
              <ul className="dot-list">
                <li>AI Engineer &amp; DevOps Enthusiast at Shippoz, Indore</li>
                <li>Building Bayora and AeroInspect as solo projects</li>
                <li>B.Tech at Sushila Devi Bansal College of Engineering</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ SKILLS */}
      <section className="section" id="skills">
        <div className="container">
          <SectionHeading
            kicker="My skills"
            title="Technical Expertise"
            copy="Tools I use, grouped by what they help me build. Hover or tap a card to see how I use it."
          />
          <div className="hub" data-reveal>
            <div className="hub-col">{[0, 1, 2].map((index) => renderSkillCard(index, "left"))}</div>
            <div className="hub-center">
              <div className="orbit" aria-hidden="true">
                {orbitIcons.map((name, index) => (
                  <span className="orbit-icon" key={name} style={{ "--i": index } as React.CSSProperties}>
                    <span>
                      <TechIcon name={name} size={16} />
                    </span>
                  </span>
                ))}
              </div>
              <HoloBrain variant="blue" className="hub-holo" />
              <span className="hub-badge" aria-hidden="true">
                AI
              </span>
              <HoloPlatform label="AI Core" />
            </div>
            <div className="hub-col">{[3, 4, 5].map((index) => renderSkillCard(index, "right"))}</div>
          </div>

          <div className="holo-card detail-panel" aria-live="polite">
            <div className="detail-head">
              <span className="hub-icon">
                <activeSkill.icon size={18} />
              </span>
              <div>
                <h3>{activeSkill.title}</h3>
                <p>{activeSkill.blurb}</p>
              </div>
            </div>
            <ul className="tech-chips">
              {activeSkill.items.map((item) => (
                <li key={item}>
                  <TechIcon name={item} size={15} /> {item}
                </li>
              ))}
            </ul>
          </div>

          <ul className="sr-only">
            {skills.map((group) => (
              <li key={group.title}>
                {group.title}: {group.items.join(", ")}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ SERVICES */}
      <section className="section" id="services">
        <div className="container">
          <SectionHeading
            kicker="Services"
            title="What I Build"
            copy="The kinds of work I take on, each backed by something I have already shipped."
          />
          <div className="hub" data-reveal>
            <div className="hub-col">{[0, 1, 2].map((index) => renderServiceCard(index, "left"))}</div>
            <div className="hub-center">
              <HoloCore className="hub-holo" />
              <span className="core-mark" aria-hidden="true">
                AM
              </span>
              <HoloPlatform label="AI Engineering" />
            </div>
            <div className="hub-col">{[3, 4, 5].map((index) => renderServiceCard(index, "right"))}</div>
          </div>

          <div className="holo-card detail-panel" aria-live="polite">
            <div className="detail-head">
              <span className="hub-icon">
                <activeService.icon size={18} />
              </span>
              <div>
                <h3>{activeService.title}</h3>
                <p>{activeService.blurb}</p>
              </div>
            </div>
            <div className="detail-cols">
              <div>
                <p className="fact-label">Includes</p>
                <ul className="dot-list">
                  {activeService.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="fact-label">Seen in</p>
                <div className="proof-row">
                  {activeService.proof.map((name) => (
                    <button type="button" className="proof-chip" key={name} onClick={(event) => openByName(name, event.currentTarget)}>
                      {name} <ArrowUpRight size={14} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ PROJECTS */}
      <section className="section" id="projects">
        <div className="container">
          <div className="projects-head">
            <SectionHeading
              kicker="Projects"
              title="Featured Work"
              copy="Live platforms from Shippoz and AI products I built on my own. Pick a project to see its details."
            />
            <p className="project-count" data-reveal>
              <span>{projects.length}+</span> Projects
            </p>
          </div>

          <div className="projects-hub" data-reveal>
            <ul className="project-list">
              {showcase.map((project) => (
                <li key={project.id}>
                <button
                  type="button"
                  className={`project-pick ${projectId === project.id ? "is-active" : ""}`}
                  onClick={() => setProjectId(project.id)}
                  aria-pressed={projectId === project.id}
                >
                  <span className="pick-thumb">
                    <ProjectArt project={project} />
                  </span>
                  <span className="pick-text">
                    <span className="pick-name">{project.name}</span>
                    <span className="pick-sub">{project.subtitle}</span>
                    <span className={`pick-status ${project.demoStatus === "Live Platform" ? "is-live" : ""}`}>
                      <span className="status-dot" /> {project.demoStatus}
                    </span>
                  </span>
                </button>
                </li>
              ))}
            </ul>

            <div className="globe-wrap">
              <HoloGlobe className="globe-canvas" />
              <span className="globe-hub" aria-hidden="true">
                <Cpu size={20} />
                <span>AI Projects</span>
              </span>
              <HoloPlatform />
            </div>

            <ul className="link-list">
              {liveLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <span className={`link-tag ${link.tag === "Live" ? "is-live" : ""}`}>{link.tag}</span>
                    <span className="link-text">
                      <span className="link-label">{link.label}</span>
                      <span className="link-sub">{link.sub}</span>
                    </span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <article className="holo-card project-detail" key={selected.id} aria-live="polite">
            <div className="project-detail-art">
              <ProjectArt project={selected} />
              {selected.period && <span className="media-chip">{selected.period}</span>}
            </div>
            <div className="project-detail-body">
              <div className="project-meta">
                <span className={`pick-status ${selected.demoStatus === "Live Platform" ? "is-live" : ""}`}>
                  <span className="status-dot" /> {selected.demoStatus}
                </span>
                <span className="meta-text">{selected.role}</span>
              </div>
              <h3>
                {selected.name} <span className="title-sub">{selected.subtitle}</span>
              </h3>
              {selected.award && (
                <p className="award-chip">
                  <Award size={13} /> {selected.award}
                </p>
              )}
              <p className="detail-summary">{selected.summary}</p>
              <ul className="dot-list">
                {selected.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="tech-chips">
                {selected.tech.map((item) => (
                  <li key={item}>
                    <TechIcon name={item} size={14} /> {item}
                  </li>
                ))}
              </ul>
              <div className="card-actions">
                <button type="button" className="btn btn-gold" onClick={(event) => openCaseStudy(selected, event.currentTarget)}>
                  <BookOpen size={16} /> Case Study
                </button>
                {selected.demoUrl && (
                  <a className="btn btn-outline" href={selected.demoUrl} target="_blank" rel="noopener noreferrer">
                    Visit {selected.demoUrl.replace(/^https:\/\/|\/$/g, "")} <ArrowUpRight size={16} />
                  </a>
                )}
                {selected.github && (
                  <a className="btn btn-outline" href={selected.github} target="_blank" rel="noopener noreferrer">
                    <FaGithub size={16} /> GitHub
                  </a>
                )}
              </div>
            </div>
          </article>

          {/* Every project, server-rendered for search engines and no-JS readers. */}
          <ul className="sr-only">
            {projects.map((project) => (
              <li key={project.id}>
                {project.title}: {project.summary} {project.demoUrl}
              </li>
            ))}
          </ul>

          <h3 className="group-title" data-reveal>
            More projects
          </h3>
          <div className="more-grid" data-stagger onPointerMove={handleSpotlight}>
            {more.map((project) => (
              <article className="holo-card more-card" key={project.id} data-spotlight>
                <p className="meta-text">{project.role}</p>
                <h4>{project.name}</h4>
                <p className="title-sub">{project.subtitle}</p>
                {project.award && (
                  <span className="award-chip">
                    <Award size={13} /> {project.award}
                  </span>
                )}
                <p className="more-summary">{project.summary}</p>
                <button
                  type="button"
                  className="text-btn stretched"
                  onClick={(event) => openCaseStudy(project, event.currentTarget)}
                  aria-label={`Read the ${project.name} case study`}
                >
                  Details <ArrowRight size={15} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ JOURNEY */}
      <section className="section" id="journey">
        <div className="container">
          <SectionHeading kicker="Journey" title="Experience & Education" copy="Where I've worked, what I'm studying, and what I've won along the way." />

          <ol className="journey" ref={timelineRef}>
            {experience.map((job, index) => (
              <li className={`journey-item ${index % 2 ? "is-right" : ""}`} key={job.company} data-reveal>
                <span className="journey-node" aria-hidden="true">
                  <Briefcase size={14} />
                </span>
                <article className="holo-card journey-card">
                  <span className="date-chip">{job.period}</span>
                  <h3>{job.role}</h3>
                  <p className="journey-org">
                    {job.company} <span className="badge">{job.type}</span>
                  </p>
                  <p className="meta-text">
                    <MapPin size={13} /> {job.location}
                  </p>
                  <ul className="dot-list">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
            <li className="journey-item" data-reveal>
              <span className="journey-node" aria-hidden="true">
                <GraduationCap size={14} />
              </span>
              <article className="holo-card journey-card">
                <span className="date-chip">{education.period}</span>
                <h3>{education.degree}</h3>
                <p className="journey-org">{education.school}</p>
                <p className="meta-text">
                  <MapPin size={13} /> {education.location}
                </p>
                <p className="fact-label">Relevant coursework</p>
                <ul className="chip-row small">
                  {education.coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </article>
            </li>
          </ol>

          <h3 className="group-title" data-reveal>
            Achievements
          </h3>
          <ol className="awards" data-stagger>
            {achievements.map((item, index) => {
              const Icon = rankIcons[index] ?? Award;
              return (
                <li className="holo-card award-card" key={item.event}>
                  <span className="award-icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <p className="award-rank">{item.rank}</p>
                  <h4>{item.event}</h4>
                  <p>{item.detail}</p>
                </li>
              );
            })}
          </ol>

          <h3 className="group-title" data-reveal>
            Certifications &amp; job simulations
          </h3>
          <ul className="certs" data-stagger>
            {certifications.map((cert) => (
              <li className="holo-card cert" key={cert.name}>
                <BadgeCheck size={20} className="cert-icon" aria-hidden="true" />
                <span className="cert-name">{cert.name}</span>
                <span className="cert-meta">
                  {cert.issuer} · {cert.date}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ TECH STACK */}
      <section className="section" id="tech-stack">
        <div className="container">
          <SectionHeading
            kicker="Tech stack & tools"
            title="Technologies I Work With"
            copy="The tools behind my projects. The Skills section shows how I group and use them."
          />
          <ul className="stack-grid" data-stagger onPointerMove={handleSpotlight}>
            {techStack.map((tech) => (
              <li className="stack-item" key={tech.name} data-spotlight>
                <span className="stack-icon">
                  <TechIcon name={tech.name} size={20} />
                </span>
                <span>
                  <span className="stack-name">{tech.name}</span>
                  <span className="stack-kind">{tech.kind}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ CONTACT */}
      <section className="section contact" id="contact">
        <div className="container">
          <div className="contact-head">
            <p className="kicker is-center" data-reveal>
              Contact
            </p>
            <h2 className="contact-title" data-reveal>
              Let&apos;s Build <span className="gold-text">Something Great</span>
            </h2>
            <p className="contact-sub" data-reveal>
              Arslan Ali Mansoori <span>|</span> AI Engineer &amp; Full-Stack Developer
            </p>
          </div>

          <div className="contact-layout">
            <ul className="contact-list" data-stagger>
              <li className="holo-card">
                <span className="hub-icon">
                  <Mail size={18} />
                </span>
                <span className="contact-text">
                  <span className="fact-label">Email</span>
                  <a href={contact.mailto}>{contact.email}</a>
                </span>
                <button
                  type="button"
                  className="icon-btn icon-btn-sm"
                  onClick={copyEmail}
                  aria-label={copied ? "Email address copied" : "Copy email address"}
                  title="Copy email address"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </li>
              <li className="holo-card">
                <span className="hub-icon">
                  <Phone size={18} />
                </span>
                <span className="contact-text">
                  <span className="fact-label">Phone</span>
                  <a href={contact.tel}>{contact.phone}</a>
                </span>
              </li>
              <li className="holo-card">
                <span className="hub-icon">
                  <FaLinkedinIn size={17} />
                </span>
                <span className="contact-text">
                  <span className="fact-label">LinkedIn</span>
                  <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                    {contact.linkedinLabel}
                  </a>
                </span>
              </li>
              <li className="holo-card">
                <span className="hub-icon">
                  <FaGithub size={17} />
                </span>
                <span className="contact-text">
                  <span className="fact-label">GitHub</span>
                  <a href={contact.github} target="_blank" rel="noopener noreferrer">
                    {contact.githubLabel}
                  </a>
                </span>
              </li>
              <li className="holo-card">
                <span className="hub-icon">
                  <FileText size={18} />
                </span>
                <span className="contact-text">
                  <span className="fact-label">Resume</span>
                  <a href={contact.resume} download="Arslan_Ali_Mansoori_Resume.pdf">
                    Download PDF
                  </a>
                </span>
                <span className="meta-text">
                  <MapPin size={13} /> {profile.location}
                </span>
              </li>
            </ul>

            <form className="holo-card contact-form" onSubmit={sendMessage} data-reveal>
              <h3 className="card-heading">Send a message</h3>
              <label>
                <span>Name</span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                />
              </label>
              <label>
                <span>Your email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                />
              </label>
              <label>
                <span>Message</span>
                <textarea
                  required
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                />
              </label>
              <button type="submit" className="btn btn-gold btn-lg">
                <Send size={17} /> Send message
              </button>
              <p className="form-note">Opens your email app with the message filled in.</p>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2026 Arslan Ali Mansoori · AI Engineer &amp; Full-Stack Developer</p>
          <div className="footer-links">
            <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub size={17} />
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn size={17} />
            </a>
            <a href={contact.mailto} aria-label="Email">
              <Mail size={17} />
            </a>
            <a className="to-top" href="#top" onClick={(event) => goTo(event, "top")}>
              Back to top <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </footer>

      {copied && (
        <div className="toast" role="status">
          <Check size={16} /> Email address copied
        </div>
      )}

      {activeProject && (
        <CaseStudyModal
          project={activeProject}
          onClose={closeCaseStudy}
          onDiscuss={() => {
            setActiveProject(null);
            window.requestAnimationFrame(() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }),
            );
          }}
        />
      )}
    </main>
  );
}

export type { Project } from "./portfolio/data";
