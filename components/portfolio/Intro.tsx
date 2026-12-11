"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { HoloBrain } from "./holo";

/*
 * Cinematic opening: gold particles stream up a projector beam and assemble
 * into a brain, then the name appears and the overlay lifts away. It plays
 * once per browser session. The inline script in the layout decides whether
 * it should play (adds html.intro-pending) so the page never flashes first.
 */

const PENDING = "intro-pending";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export default function Intro() {
  const active = useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains(PENDING),
    () => false,
  );
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!active) return;
    try {
      sessionStorage.setItem("introSeen", "1");
    } catch {
      // Storage unavailable: the intro simply plays again next visit.
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const finish = () => document.documentElement.classList.remove(PENDING);
    const leaveTimer = window.setTimeout(() => setLeaving(true), 3900);
    const doneTimer = window.setTimeout(finish, 4600);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        setLeaving(true);
        window.setTimeout(finish, 600);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [active]);

  if (!active) return null;

  const skip = () => {
    setLeaving(true);
    window.setTimeout(() => document.documentElement.classList.remove(PENDING), 600);
  };

  return (
    <div className={`intro ${leaving ? "is-leaving" : ""}`} aria-hidden="true">
      <HoloBrain variant="intro" className="intro-canvas" />
      <div className="intro-text">
        <p className="intro-kicker">Portfolio · 2026</p>
        <p className="intro-name">Arslan Ali Mansoori</p>
        <p className="intro-role">AI Engineer &amp; Full-Stack Developer</p>
      </div>
      <button type="button" className="intro-skip" onClick={skip} tabIndex={-1}>
        Skip intro
      </button>
      <span className="intro-bar" />
    </div>
  );
}
