"use client";

import { ArrowUpRight, Award, CheckCircle2, Layers, Lightbulb, Mail, Target, User, Wrench, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { useEffect, useRef } from "react";
import type { Project } from "./data";
import ProjectArt from "./ProjectArt";

export default function CaseStudyModal({
  project,
  onClose,
  onDiscuss,
}: {
  project: Project;
  onClose: () => void;
  onDiscuss: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => closeRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      );
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const study = project.caseStudy;

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        aria-describedby="case-study-summary"
      >
        <div className="modal-hero">
          <ProjectArt project={project} />
          <button ref={closeRef} type="button" className="icon-btn modal-close" onClick={onClose} aria-label="Close case study">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-meta">
            <span className={`status ${project.demoStatus === "Live Platform" ? "is-live" : ""}`}>
              <span className="status-dot" />
              {project.demoStatus}
            </span>
            <span className="meta-text">{project.role}</span>
            {project.period && <span className="meta-text">{project.period}</span>}
          </div>
          <h3 id="case-study-title" className="modal-title">
            {project.name}
            <span>{project.subtitle}</span>
          </h3>
          {project.award && (
            <p className="award-chip">
              <Award size={14} /> {project.award}
            </p>
          )}
          <p id="case-study-summary" className="modal-summary">
            {project.summary}
          </p>

          <div className="modal-grid">
            <section className="modal-card">
              <h4>
                <Target size={15} /> Problem
              </h4>
              <p>{study.problem}</p>
            </section>
            <section className="modal-card">
              <h4>
                <Lightbulb size={15} /> Solution
              </h4>
              <p>{study.solution}</p>
            </section>
            <section className="modal-card wide">
              <h4>
                <Layers size={15} /> Architecture &amp; stack
              </h4>
              <p>{study.architecture}</p>
              <ul className="tags">
                {project.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="modal-card">
              <h4>
                <CheckCircle2 size={15} /> Key features
              </h4>
              <ul className="check-list">
                {study.keyFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
            <section className="modal-card">
              <h4>
                <User size={15} /> My contribution
              </h4>
              <p>{study.contribution}</p>
            </section>
            {study.technicalChallenges && (
              <section className="modal-card">
                <h4>
                  <Wrench size={15} /> Technical challenges
                </h4>
                <ul className="check-list">
                  {study.technicalChallenges.map((challenge) => (
                    <li key={challenge}>{challenge}</li>
                  ))}
                </ul>
              </section>
            )}
            {study.evidence && (
              <section className="modal-card">
                <h4>
                  <Award size={15} /> Outcome
                </h4>
                <p>{study.evidence}</p>
              </section>
            )}
          </div>
        </div>

        <div className="modal-footer">
          {project.demoUrl && (
            <a className="btn btn-primary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              Visit {project.name} <ArrowUpRight size={16} />
            </a>
          )}
          {project.github && (
            <a className="btn btn-secondary" href={project.github} target="_blank" rel="noopener noreferrer">
              <FaGithub size={16} /> GitHub
            </a>
          )}
          <button type="button" className={`btn ${project.demoUrl ? "btn-secondary" : "btn-primary"}`} onClick={onDiscuss}>
            <Mail size={16} /> Discuss this project
          </button>
        </div>
      </div>
    </div>
  );
}
