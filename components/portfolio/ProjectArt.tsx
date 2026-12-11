import { useId, type CSSProperties } from "react";
import type { Project } from "./data";
import { projectArt } from "./data";

/*
 * Deterministic generative artwork for a project: an SVG pattern drawn in
 * currentColor, so it follows the project's hue and the active theme.
 */
export default function ProjectArt({ project }: { project: Project }) {
  const { pattern, hue } = projectArt[project.glyph];
  const id = `art-${project.id}-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <div className="project-art" style={{ "--art-hue": hue } as CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={`${id}-glow`} cx="70%" cy="30%" r="75%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.32" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${id}-glow)`} />
        <g className={`art art-${pattern}`} stroke="currentColor" fill="none" strokeWidth="1.1">
          {pattern === "rings" &&
            Array.from({ length: 10 }, (_, i) => (
              <circle key={i} cx="270" cy="130" r={16 + i * 24} opacity={0.9 - i * 0.08} />
            ))}
          {pattern === "grid" && (
            <>
              {Array.from({ length: 16 }, (_, i) => (
                <line key={`v${i}`} x1={i * 26} y1="0" x2={i * 26} y2="300" opacity={0.28} />
              ))}
              {Array.from({ length: 12 }, (_, i) => (
                <line key={`h${i}`} x1="0" y1={i * 26} x2="400" y2={i * 26} opacity={0.28} />
              ))}
              <rect x="208" y="78" width="104" height="104" strokeWidth="2" rx="4" />
              <rect x="234" y="104" width="52" height="52" fill="currentColor" fillOpacity="0.22" rx="2" />
              <line className="art-scan" x1="0" y1="0" x2="400" y2="0" strokeWidth="2" opacity="0.7" />
            </>
          )}
          {pattern === "waves" &&
            Array.from({ length: 13 }, (_, i) => {
              const y = 50 + i * 18;
              return (
                <path
                  key={i}
                  d={`M -40 ${y} C 60 ${y - 40}, 140 ${y + 40}, 230 ${y} S 380 ${y - 36}, 460 ${y}`}
                  opacity={0.25 + (i % 4) * 0.17}
                />
              );
            })}
          {pattern === "bars" &&
            Array.from({ length: 16 }, (_, i) => {
              const h = 50 + ((i * 53) % 160);
              return (
                <rect
                  key={i}
                  className="art-bar"
                  style={{ "--i": i } as CSSProperties}
                  x={36 + i * 21}
                  y={260 - h}
                  width="12"
                  height={h}
                  rx="2"
                  fill={i % 5 === 2 ? "currentColor" : "none"}
                  fillOpacity="0.4"
                  opacity={0.7}
                />
              );
            })}
          {pattern === "orbit" && (
            <g className="art-orbit-group">
              <ellipse cx="270" cy="140" rx="150" ry="46" opacity="0.6" transform="rotate(-18 270 140)" />
              <ellipse cx="270" cy="140" rx="110" ry="96" opacity="0.4" transform="rotate(30 270 140)" />
              <ellipse cx="270" cy="140" rx="70" ry="140" opacity="0.3" transform="rotate(60 270 140)" />
              <circle cx="270" cy="140" r="24" fill="currentColor" fillOpacity="0.35" />
              <circle cx="146" cy="180" r="5" fill="currentColor" />
              <circle cx="360" cy="80" r="4" fill="currentColor" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
