"use client";

import React, { useState, useRef, useCallback } from "react";

type MiniGlyphSceneProps = {
  variant?:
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
};

export default function MiniGlyphScene({ variant = "network" }: MiniGlyphSceneProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(-20, Math.min(20, ((e.clientX - rect.left) / rect.width - 0.5) * 24));
    const y = Math.max(-20, Math.min(20, ((e.clientY - rect.top) / rect.height - 0.5) * -24));
    setTilt({ x, y });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  const palettes = {
    network: {
      primary: "#2563eb",
      secondary: "#7c3aed",
      glow: "rgba(37, 99, 235, 0.45)",
      bg: "rgba(37, 99, 235, 0.05)",
      label: "AI CORE",
    },
    detector: {
      primary: "#00a9d6",
      secondary: "#fb7185",
      glow: "rgba(0, 169, 214, 0.45)",
      bg: "rgba(0, 169, 214, 0.05)",
      label: "DETECTOR",
    },
    aircraft: {
      primary: "#f59e0b",
      secondary: "#38bdf8",
      glow: "rgba(245, 158, 11, 0.45)",
      bg: "rgba(245, 158, 11, 0.05)",
      label: "AVIONICS",
    },
    sustainability: {
      primary: "#10b981",
      secondary: "#06b6d4",
      glow: "rgba(16, 185, 129, 0.45)",
      bg: "rgba(16, 185, 129, 0.05)",
      label: "ECO MATRIX",
    },
    contact: {
      primary: "#8b5cf6",
      secondary: "#00a9d6",
      glow: "rgba(139, 92, 246, 0.45)",
      bg: "rgba(139, 92, 246, 0.05)",
      label: "DISPATCH",
    },
    sera: {
      primary: "#7c3aed",
      secondary: "#00a9d6",
      glow: "rgba(124, 58, 237, 0.5)",
      bg: "rgba(124, 58, 237, 0.06)",
      label: "AI AGENT",
    },
    lookmefy: {
      primary: "#ec4899",
      secondary: "#8b5cf6",
      glow: "rgba(236, 72, 153, 0.45)",
      bg: "rgba(236, 72, 153, 0.05)",
      label: "LOOKMEFY",
    },
    skillomate: {
      primary: "#0ea5e9",
      secondary: "#6366f1",
      glow: "rgba(14, 165, 233, 0.45)",
      bg: "rgba(14, 165, 233, 0.05)",
      label: "SKILLOMATE",
    },
    vault: {
      primary: "#059669",
      secondary: "#d97706",
      glow: "rgba(5, 150, 105, 0.45)",
      bg: "rgba(5, 150, 105, 0.05)",
      label: "LAXVAULT",
    },
    cleanvision: {
      primary: "#14b8a6",
      secondary: "#3b82f6",
      glow: "rgba(20, 184, 166, 0.45)",
      bg: "rgba(20, 184, 166, 0.05)",
      label: "CIVIC AI",
    },
  }[variant] ?? {
    primary: "#2563eb",
    secondary: "#7c3aed",
    glow: "rgba(37, 99, 235, 0.45)",
    bg: "rgba(37, 99, 235, 0.05)",
    label: "SYSTEM",
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-full flex items-center justify-center select-none overflow-hidden"
      style={{
        perspective: 900,
        background: `radial-gradient(circle at 50% 50%, ${palettes.bg}, transparent 72%)`,
      }}
    >
      <div
        className="relative w-36 h-36 flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        }}
      >
        <div
          className="absolute inset-0 rounded-full blur-xl pointer-events-none opacity-50 transition-opacity duration-300 group-hover:opacity-80"
          style={{ background: palettes.glow }}
        />

        {variant === "detector" && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full border border-dashed animate-spin"
              style={{
                borderColor: palettes.primary,
                opacity: 0.5,
                animationDuration: "18s",
              }}
            />
            <div
              className="absolute inset-2 rounded-full border"
              style={{ borderColor: `${palettes.secondary}66` }}
            />
            <div
              className="absolute inset-5 rounded-full border border-dashed animate-spin"
              style={{
                borderColor: palettes.primary,
                opacity: 0.7,
                animationDirection: "reverse",
                animationDuration: "10s",
              }}
            />
            <div
              className="absolute inset-0 rounded-full animate-spin pointer-events-none"
              style={{
                background: `conic-gradient(from 0deg, transparent 270deg, ${palettes.primary}44 360deg)`,
                animationDuration: "3.5s",
              }}
            />
            <div
              className="relative w-8 h-8 rotate-45 border-2 flex items-center justify-center shadow-lg transition-transform duration-500"
              style={{
                borderColor: palettes.primary,
                boxShadow: `0 0 16px ${palettes.glow}`,
                background: "rgba(255, 255, 255, 0.9)",
              }}
            >
              <div
                className="w-3 h-3 rounded-full animate-ping"
                style={{ background: palettes.secondary }}
              />
            </div>
            <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2" style={{ borderColor: palettes.secondary }} />
            <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2" style={{ borderColor: palettes.secondary }} />
            <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2" style={{ borderColor: palettes.secondary }} />
            <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2" style={{ borderColor: palettes.secondary }} />
          </div>
        )}

        {variant === "aircraft" && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full border border-dashed animate-spin"
              style={{
                borderColor: palettes.primary,
                opacity: 0.55,
                animationDuration: "24s",
              }}
            />
            <div
              className="absolute inset-3 rounded-full border"
              style={{ borderColor: "rgba(245, 158, 11, 0.35)" }}
            />
            <div className="absolute w-12 h-px bg-amber-400/40 -translate-y-4" />
            <div className="absolute w-16 h-px bg-amber-400/60" />
            <div className="absolute w-12 h-px bg-amber-400/40 translate-y-4" />
            <svg
              viewBox="0 0 24 24"
              className="w-12 h-12 transition-transform duration-300 drop-shadow-md"
              style={{ filter: `drop-shadow(0 0 10px ${palettes.glow})` }}
              fill="none"
              stroke={palettes.primary}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z" fill="rgba(255,255,255,0.85)" />
              <circle cx="12" cy="12" r="2" fill={palettes.secondary} />
            </svg>
            <span className="absolute -bottom-1 w-6 h-1 rounded-full bg-amber-400/80 blur-xs animate-pulse" />
          </div>
        )}

        {variant === "sustainability" && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full border border-emerald-400/40 animate-spin"
              style={{ animationDuration: "14s" }}
            />
            <div
              className="absolute inset-0 rounded-full border border-dashed border-cyan-400/50 animate-spin"
              style={{ animationDuration: "20s", animationDirection: "reverse" }}
            />
            <div
              className="absolute inset-3 rounded-full border border-emerald-500/30"
              style={{ transform: "rotateX(60deg)" }}
            />
            <div
              className="absolute inset-3 rounded-full border border-cyan-500/30"
              style={{ transform: "rotateY(60deg)" }}
            />
            <div
              className="relative w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300"
              style={{
                background: "linear-gradient(135deg, #10b981, #06b6d4)",
                boxShadow: `0 0 20px ${palettes.glow}`,
              }}
            >
              <div className="w-4 h-4 rounded-full bg-white/90 animate-ping opacity-75" />
              <div className="absolute w-2 h-2 rounded-full bg-white" />
            </div>
          </div>
        )}

        {variant === "contact" && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full border border-dashed animate-spin"
              style={{
                borderColor: palettes.primary,
                opacity: 0.6,
                animationDuration: "16s",
              }}
            />
            <div
              className="absolute inset-3 rounded-full border border-cyan-400/40 animate-spin"
              style={{
                animationDuration: "12s",
                animationDirection: "reverse",
              }}
            />
            <div
              className="absolute w-24 h-12 rounded-full border border-violet-400/60"
              style={{ transform: "rotate(35deg)" }}
            />
            <div
              className="absolute w-24 h-12 rounded-full border border-cyan-400/50"
              style={{ transform: "rotate(-35deg)" }}
            />
            <div
              className="relative w-9 h-9 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #8b5cf6, #00a9d6)",
                boxShadow: `0 0 22px ${palettes.glow}`,
              }}
            >
              <div className="w-3.5 h-3.5 rounded-full bg-white animate-pulse" />
            </div>
          </div>
        )}

        {variant === "network" && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full border border-dashed animate-spin"
              style={{
                borderColor: palettes.primary,
                opacity: 0.5,
                animationDuration: "20s",
              }}
            />
            <div
              className="absolute inset-2 rounded-full border border-blue-400/40 animate-spin"
              style={{
                animationDuration: "12s",
                animationDirection: "reverse",
              }}
            >
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-blue-500 shadow-sm" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-purple-500 shadow-sm" />
            </div>
            <div
              className="relative w-10 h-10 rotate-45 border border-blue-400/80 flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(37,99,235,0.15), rgba(124,58,237,0.2))",
                boxShadow: `0 0 18px ${palettes.glow}`,
              }}
            >
              <div
                className="w-4 h-4 -rotate-45 rounded-full"
                style={{
                  background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                  boxShadow: "0 0 10px rgba(124,58,237,0.6)",
                }}
              />
            </div>
          </div>
        )}

        {variant === "sera" && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            {/* Outer Voice Frequency Waveform Ring */}
            <div
              className="absolute inset-0 rounded-full border border-dashed border-violet-400/50 animate-spin"
              style={{ animationDuration: "16s" }}
            />
            {/* Counter-rotating Neural Ring */}
            <div
              className="absolute inset-2 rounded-full border border-cyan-400/40 animate-spin"
              style={{ animationDuration: "10s", animationDirection: "reverse" }}
            />
            {/* Pulsing Acoustic Resonance Wave */}
            <div
              className="absolute inset-4 rounded-full border border-violet-500/30 animate-pulse"
            />
            {/* AI State Orb Core */}
            <div
              className="relative w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                boxShadow: "0 0 24px rgba(124, 58, 237, 0.6)",
              }}
            >
              <div className="w-5 h-5 rounded-full bg-white/80 animate-ping opacity-60" />
              <div className="absolute w-4 h-4 rounded-full bg-white shadow-sm flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-600" />
              </div>
            </div>
            {/* Voice Soundwave indicators */}
            <div className="absolute -left-1 flex gap-0.5 items-center h-4">
              <span className="w-0.5 h-2 bg-violet-400 rounded-full animate-pulse" />
              <span className="w-0.5 h-3.5 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: "150ms" }} />
              <span className="w-0.5 h-1.5 bg-violet-400 rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
            </div>
            <div className="absolute -right-1 flex gap-0.5 items-center h-4">
              <span className="w-0.5 h-1.5 bg-violet-400 rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
              <span className="w-0.5 h-3.5 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: "150ms" }} />
              <span className="w-0.5 h-2 bg-violet-400 rounded-full animate-pulse" />
            </div>
          </div>
        )}

        {variant === "lookmefy" && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div
              className="absolute inset-1 rounded-2xl border border-dashed animate-spin"
              style={{ borderColor: palettes.primary, opacity: 0.55, animationDuration: "20s" }}
            />
            <div
              className="relative w-16 h-22 rounded-xl border-2 flex flex-col items-center justify-between p-1.5 shadow-lg"
              style={{
                borderColor: palettes.primary,
                background: "rgba(255, 255, 255, 0.85)",
                boxShadow: `0 0 20px ${palettes.glow}`,
              }}
            >
              <div className="w-4 h-1 rounded-full bg-pink-400" />
              <div className="w-8 h-8 rounded-full border border-pink-400/50 flex items-center justify-center">
                <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-pink-500 to-violet-600 animate-pulse" />
              </div>
              <div className="w-6 h-1 rounded-full bg-violet-300" />
            </div>
          </div>
        )}

        {variant === "skillomate" && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full border border-dashed border-sky-400/50 animate-spin"
              style={{ animationDuration: "16s" }}
            />
            <div
              className="absolute inset-3 rounded-full border border-indigo-400/40 animate-spin"
              style={{ animationDuration: "12s", animationDirection: "reverse" }}
            />
            <div className="relative w-11 h-11 flex items-center justify-center">
              <span className="absolute -top-1 w-2.5 h-2.5 rounded-full bg-sky-400 shadow-sm animate-ping" />
              <span className="absolute -bottom-1 w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-sm" />
              <span className="absolute -left-1 w-2.5 h-2.5 rounded-full bg-violet-400 shadow-sm" />
              <span className="absolute -right-1 w-2.5 h-2.5 rounded-full bg-sky-500 shadow-sm" />
              <div
                className="w-5 h-5 rounded-md rotate-45 flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
                  boxShadow: `0 0 16px ${palettes.glow}`,
                }}
              />
            </div>
          </div>
        )}

        {variant === "vault" && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full border border-dashed border-emerald-500/50 animate-spin"
              style={{ animationDuration: "22s" }}
            />
            <div
              className="absolute inset-2 rounded-full border border-amber-500/40 animate-spin"
              style={{ animationDuration: "14s", animationDirection: "reverse" }}
            />
            <div
              className="relative w-10 h-10 border-2 rounded-lg flex items-center justify-center shadow-lg"
              style={{
                borderColor: palettes.primary,
                background: "rgba(255, 255, 255, 0.9)",
                boxShadow: `0 0 20px ${palettes.glow}`,
              }}
            >
              <div className="w-3.5 h-4 rounded-t-full border-2 border-emerald-600 border-b-0" />
              <div className="absolute w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            </div>
          </div>
        )}

        {variant === "cleanvision" && (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full border border-dashed border-teal-400/50 animate-spin"
              style={{ animationDuration: "18s" }}
            />
            <div
              className="absolute inset-3 rounded-full border border-blue-400/40 animate-spin"
              style={{ animationDuration: "10s", animationDirection: "reverse" }}
            />
            <div className="absolute w-20 h-px bg-teal-400/50 rotate-45" />
            <div className="absolute w-20 h-px bg-teal-400/50 -rotate-45" />
            <div
              className="relative w-9 h-9 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #14b8a6, #3b82f6)",
                boxShadow: `0 0 20px ${palettes.glow}`,
              }}
            >
              <div className="w-3.5 h-3.5 rounded-full bg-white animate-ping opacity-75" />
            </div>
          </div>
        )}

        <div
          className="absolute -bottom-5 px-2 py-0.5 rounded text-[10px] tracking-wider uppercase font-mono font-bold"
          style={{
            color: palettes.primary,
            background: "rgba(255, 255, 255, 0.8)",
            border: `1px solid ${palettes.primary}33`,
            boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
          }}
        >
          {palettes.label}
        </div>
      </div>
    </div>
  );
}
