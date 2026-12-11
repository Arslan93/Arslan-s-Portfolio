"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "./hooks";

/** Types and deletes each phrase in turn. The full list is exposed to screen readers. */
export function Typewriter({ phrases }: { phrases: string[] }) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(phrases[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const phrase = phrases[index];
    let delay = deleting ? 32 : 62;
    if (!deleting && length === phrase.length) delay = 1900;
    if (deleting && length === 0) delay = 300;

    const id = window.setTimeout(() => {
      if (!deleting && length === phrase.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((index + 1) % phrases.length);
      } else setLength(length + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [deleting, index, length, phrases, reduced]);

  return (
    <span className="typewriter">
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true" className="typewriter-text">
        {phrases[index].slice(0, length)}
      </span>
      <span aria-hidden="true" className="typewriter-caret" />
    </span>
  );
}

/** "— KICKER" label, large title with a gold underline bar, optional copy. */
export function SectionHeading({
  kicker,
  title,
  copy,
  id,
  center = false,
}: {
  kicker: string;
  title: ReactNode;
  copy?: ReactNode;
  id?: string;
  center?: boolean;
}) {
  return (
    <div className={`section-heading ${center ? "is-center" : ""}`}>
      <p className="kicker" data-reveal>
        {kicker}
      </p>
      <h2 className="section-title" id={id} data-reveal>
        {title}
      </h2>
      <span className="title-bar" data-reveal aria-hidden="true" />
      {copy && (
        <p className="section-copy" data-reveal>
          {copy}
        </p>
      )}
    </div>
  );
}
