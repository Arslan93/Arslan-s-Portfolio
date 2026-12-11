"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./hooks";

/*
 * Small canvas engine for the holographic visuals: a particle brain, a dotted
 * globe, a rotating wireframe core and the background starfield. Each scene
 * is a module-level factory, so effects only restart when the variant or the
 * reduced-motion preference changes. Scenes pause while off-screen and draw
 * a single still frame for reduced motion.
 */

interface Frame {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  /** Seconds since the scene started. */
  t: number;
  /** Smoothed pointer position relative to the canvas centre, -1..1. */
  px: number;
  py: number;
}

interface Scene {
  resize?(w: number, h: number): void;
  draw(frame: Frame): void;
}

type SceneFactory = (variant: string) => Scene;

const STILL_TIME = 6;

function useHoloCanvas(factory: SceneFactory, variant: string) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const scene = factory(variant);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let w = 0;
    let h = 0;
    let t = reduced ? STILL_TIME : 0;
    let last = 0;
    let raf = 0;
    let visible = false;

    const render = () => {
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      ctx.clearRect(0, 0, w, h);
      scene.draw({ ctx, w, h, t, px: pointer.x, py: pointer.y });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene.resize?.(w, h);
      if (reduced || !visible) render();
    };

    const loop = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      t += dt;
      render();
      if (visible) raf = requestAnimationFrame(loop);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    if (reduced) {
      return () => resizeObserver.disconnect();
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      pointer.ty = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    };

    const io = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting;
      if (visible && !wasVisible) {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [factory, variant, reduced]);

  return ref;
}

/* ------------------------------------------------------------------ helpers */

type Vec = [number, number, number];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function rotate([x, y, z]: Vec, ay: number, ax: number): Vec {
  const cy = Math.cos(ay);
  const sy = Math.sin(ay);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cx = Math.cos(ax);
  const sx = Math.sin(ax);
  return [x1, y * cx - z1 * sx, y * sx + z1 * cx];
}

const FOV = 3.2;

/** Perspective projection; returns screen x, y, scale and depth (0 near, 1 far). */
function project(p: Vec, cx: number, cy: number, size: number) {
  const s = FOV / (FOV + p[2]);
  return { x: cx + p[0] * s * size, y: cy - p[1] * s * size, s, d: (p[2] + 1) / 2 };
}

const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

const palettes = {
  blue: { line: "70, 160, 255", point: "150, 210, 255", glow: "40, 120, 255" },
  gold: { line: "235, 185, 95", point: "255, 226, 160", glow: "210, 150, 50" },
};

/* ------------------------------------------------------------------ brain */

function buildBrain(count: number) {
  const random = seeded(42);
  const lobes: { c: Vec; r: Vec }[] = [
    { c: [-0.34, 0.14, 0], r: [0.6, 0.56, 0.86] },
    { c: [0.34, 0.14, 0], r: [0.6, 0.56, 0.86] },
    { c: [0, -0.34, -0.52], r: [0.46, 0.25, 0.3] },
    { c: [0, -0.56, -0.16], r: [0.13, 0.32, 0.13] },
  ];
  const points: Vec[] = [];
  let guard = 0;
  while (points.length < count && guard++ < count * 200) {
    const p: Vec = [(random() * 2 - 1) * 1.05, (random() * 2 - 1) * 1.0, (random() * 2 - 1) * 1.0];
    const fold = 1 + 0.07 * Math.sin(p[0] * 9 + p[1] * 3) * Math.sin(p[1] * 11) * Math.sin(p[2] * 8);
    let m = Infinity;
    for (const lobe of lobes) {
      const e = Math.hypot((p[0] - lobe.c[0]) / lobe.r[0], (p[1] - lobe.c[1]) / lobe.r[1], (p[2] - lobe.c[2]) / lobe.r[2]);
      m = Math.min(m, e / fold);
    }
    if ((m > 0.88 && m < 1) || (m < 0.88 && random() < 0.05)) points.push(p);
  }

  const links: [number, number][] = [];
  for (let i = 0; i < points.length; i++) {
    const near: { j: number; d: number }[] = [];
    for (let j = i + 1; j < points.length; j++) {
      const d = Math.hypot(points[i][0] - points[j][0], points[i][1] - points[j][1], points[i][2] - points[j][2]);
      if (d < 0.2) near.push({ j, d });
    }
    near.sort((a, b) => a.d - b.d);
    near.slice(0, 2).forEach(({ j }) => links.push([i, j]));
  }
  return { points, links };
}

const brainScene: SceneFactory = (variant) => {
  const intro = variant === "intro";
  const palette = variant === "gold" || intro ? palettes.gold : palettes.blue;
  const { points, links } = buildBrain(intro ? 900 : 680);
  const random = seeded(7);
  const starts: Vec[] = points.map(() => {
    const a = random() * Math.PI * 2;
    const r = 2.5 + random() * 2;
    return [Math.cos(a) * r, -1.8 + random() * 4, Math.sin(a) * r];
  });
  const delays = points.map(() => random() * 0.9);
  const ring = Array.from({ length: 140 }, (_, i) => ({ a: (i / 140) * Math.PI * 2, r: 1.25 + random() * 0.18, y: (random() - 0.5) * 0.06 }));
  const pulses = Array.from({ length: 16 }, () => ({ link: Math.floor(random() * links.length), p: random() }));

  return {
    draw({ ctx, w, h, t, px, py }) {
      const size = Math.min(w, h) * (intro ? 0.34 : 0.4);
      const cx = w / 2;
      const cy = h / 2 - (intro ? h * 0.06 : 0);
      const ay = (intro ? 0.75 : 1.1) + t * 0.28 + px * 0.6;
      const ax = -0.18 + py * 0.25;

      // Soft glow behind the brain.
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, size * 1.3);
      glow.addColorStop(0, `rgba(${palette.glow}, 0.28)`);
      glow.addColorStop(1, `rgba(${palette.glow}, 0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Projector beam (intro only).
      if (intro) {
        const beam = ctx.createLinearGradient(0, cy + size * 1.6, 0, cy - size * 0.2);
        const strength = easeOut((t - 0.2) / 0.8);
        beam.addColorStop(0, `rgba(255, 214, 130, ${0.5 * strength})`);
        beam.addColorStop(1, "rgba(255, 214, 130, 0)");
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(cx - size * 0.06, cy + size * 1.6);
        ctx.lineTo(cx - size * 0.75, cy - size * 0.1);
        ctx.lineTo(cx + size * 0.75, cy - size * 0.1);
        ctx.lineTo(cx + size * 0.06, cy + size * 1.6);
        ctx.fill();
        const core = ctx.createRadialGradient(cx, cy + size * 1.6, 0, cx, cy + size * 1.6, size * 0.5);
        core.addColorStop(0, `rgba(255, 230, 170, ${0.9 * strength})`);
        core.addColorStop(1, "rgba(255, 200, 100, 0)");
        ctx.fillStyle = core;
        ctx.fillRect(cx - size, cy + size, size * 2, size * 1.2);
      }

      const projected = points.map((point, i) => {
        let p = point;
        let a = 1;
        if (intro) {
          const k = easeOut((t - 0.4 - delays[i]) / 1.5);
          const s = starts[i];
          p = [s[0] + (point[0] - s[0]) * k, s[1] + (point[1] - s[1]) * k, s[2] + (point[2] - s[2]) * k];
          a = k;
        }
        const r = rotate(p, ay, ax);
        return { ...project(r, cx, cy, size), a };
      });

      ctx.globalCompositeOperation = "lighter";

      // Links, batched into depth buckets.
      for (let bucket = 0; bucket < 3; bucket++) {
        ctx.beginPath();
        for (const [i, j] of links) {
          const a = projected[i];
          const b = projected[j];
          if (a.a < 0.95 || b.a < 0.95) continue;
          const depth = (a.d + b.d) / 2;
          if (Math.min(2, Math.floor((1 - depth) * 3)) !== bucket) continue;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
        ctx.strokeStyle = `rgba(${palette.line}, ${0.08 + bucket * 0.1})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Points.
      for (const p of projected) {
        const alpha = (0.25 + (1 - p.d) * 0.75) * (intro ? Math.max(0.2, p.a) : 1);
        ctx.fillStyle = `rgba(${palette.point}, ${alpha})`;
        const r = 1.3 * p.s;
        ctx.fillRect(p.x - r / 2, p.y - r / 2, r, r);
      }

      // Signals travelling along links.
      const settled = !intro || t > 2.6;
      if (settled) {
        for (const pulse of pulses) {
          pulse.p += 0.012;
          if (pulse.p > 1) {
            pulse.p = 0;
            pulse.link = Math.floor(Math.random() * links.length);
          }
          const [i, j] = links[pulse.link];
          const a = projected[i];
          const b = projected[j];
          const x = a.x + (b.x - a.x) * pulse.p;
          const y = a.y + (b.y - a.y) * pulse.p;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 6);
          g.addColorStop(0, `rgba(${palette.point}, 0.95)`);
          g.addColorStop(1, `rgba(${palette.point}, 0)`);
          ctx.fillStyle = g;
          ctx.fillRect(x - 6, y - 6, 12, 12);
        }
      }

      // Orbiting particle ring.
      if (variant !== "plain") {
        const ringAlpha = intro ? easeOut((t - 1.6) / 1) : 1;
        for (const dot of ring) {
          const a = dot.a + t * 0.35;
          const r = rotate([Math.cos(a) * dot.r, dot.y - 0.05, Math.sin(a) * dot.r], ay * 0.2, ax + 0.35);
          const p = project(r, cx, cy, size);
          ctx.fillStyle = `rgba(${palette.point}, ${(0.15 + (1 - p.d) * 0.55) * ringAlpha})`;
          ctx.fillRect(p.x - 0.8, p.y - 0.8, 1.6, 1.6);
        }
      }

      ctx.globalCompositeOperation = "source-over";
    },
  };
};

/* ------------------------------------------------------------------ globe */

function isLand(lat: number, lon: number) {
  // Smooth pseudo-continents from layered waves; deterministic.
  const v =
    Math.sin(lon * 1.7 + 0.6) * Math.cos(lat * 2.1) +
    0.6 * Math.sin(lon * 3.3 + lat * 2.4 + 1.2) +
    0.35 * Math.cos(lon * 5.1 - lat * 3.7) -
    0.25 * Math.abs(lat) * 1.2;
  return v > 0.32;
}

const globeScene: SceneFactory = () => {
  const random = seeded(11);
  const total = 1600;
  const dots: { p: Vec; land: boolean }[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < total; i++) {
    const y = 1 - (i / (total - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const p: Vec = [Math.cos(theta) * r, y, Math.sin(theta) * r];
    const lat = Math.asin(y);
    const lon = Math.atan2(p[2], p[0]);
    const land = isLand(lat, lon);
    if (land || i % 5 === 0) dots.push({ p, land });
  }
  const landDots = dots.filter((dot) => dot.land);
  const arcs = Array.from({ length: 7 }, () => ({
    a: landDots[Math.floor(random() * landDots.length)].p,
    b: landDots[Math.floor(random() * landDots.length)].p,
    offset: random(),
  }));

  const slerp = (a: Vec, b: Vec, k: number): Vec => {
    const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const omega = Math.acos(dot) || 0.0001;
    const s = Math.sin(omega);
    const f1 = Math.sin((1 - k) * omega) / s;
    const f2 = Math.sin(k * omega) / s;
    const lift = 1 + 0.22 * Math.sin(Math.PI * k);
    return [(a[0] * f1 + b[0] * f2) * lift, (a[1] * f1 + b[1] * f2) * lift, (a[2] * f1 + b[2] * f2) * lift];
  };

  return {
    draw({ ctx, w, h, t, px, py }) {
      const size = Math.min(w, h) * 0.36;
      const cx = w / 2;
      const cy = h / 2;
      const ay = t * 0.16 + px * 0.5;
      const ax = 0.32 + py * 0.15;

      const atmosphere = ctx.createRadialGradient(cx, cy, size * 0.85, cx, cy, size * 1.25);
      atmosphere.addColorStop(0, "rgba(60, 150, 255, 0.35)");
      atmosphere.addColorStop(1, "rgba(60, 150, 255, 0)");
      ctx.fillStyle = atmosphere;
      ctx.fillRect(0, 0, w, h);

      const body = ctx.createRadialGradient(cx - size * 0.3, cy - size * 0.3, size * 0.1, cx, cy, size);
      body.addColorStop(0, "rgba(30, 80, 170, 0.55)");
      body.addColorStop(1, "rgba(6, 18, 45, 0.9)");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.98, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalCompositeOperation = "lighter";
      for (const dot of dots) {
        const r = rotate(dot.p, ay, ax);
        const p = project(r, cx, cy, size);
        const front = r[2] < 0.15;
        if (!front && !dot.land) continue;
        const alpha = dot.land ? (front ? 0.35 + (1 - p.d) * 0.65 : 0.08) : 0.12;
        ctx.fillStyle = dot.land ? `rgba(150, 210, 255, ${alpha})` : `rgba(80, 150, 255, ${alpha})`;
        const s = (dot.land ? 1.7 : 1.1) * p.s;
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }

      // Arcs with travelling signals.
      for (const arc of arcs) {
        ctx.beginPath();
        let headX = 0;
        let headY = 0;
        const head = (t * 0.35 + arc.offset) % 1;
        for (let k = 0; k <= 32; k++) {
          const r = rotate(slerp(arc.a, arc.b, k / 32), ay, ax);
          const p = project(r, cx, cy, size);
          if (k === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
          if (Math.abs(k / 32 - head) < 1 / 64) {
            headX = p.x;
            headY = p.y;
          }
        }
        ctx.strokeStyle = "rgba(235, 190, 100, 0.45)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        if (headX) {
          const g = ctx.createRadialGradient(headX, headY, 0, headX, headY, 7);
          g.addColorStop(0, "rgba(255, 225, 150, 1)");
          g.addColorStop(1, "rgba(255, 225, 150, 0)");
          ctx.fillStyle = g;
          ctx.fillRect(headX - 7, headY - 7, 14, 14);
        }
      }

      // Rim.
      ctx.strokeStyle = "rgba(110, 190, 255, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.99, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalCompositeOperation = "source-over";
    },
  };
};

/* ------------------------------------------------------------------ core */

const coreScene: SceneFactory = () => {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: Vec[] = [
    [0, 1, phi], [0, -1, phi], [0, 1, -phi], [0, -1, -phi],
    [1, phi, 0], [-1, phi, 0], [1, -phi, 0], [-1, -phi, 0],
    [phi, 0, 1], [-phi, 0, 1], [phi, 0, -1], [-phi, 0, -1],
  ];
  const len = Math.hypot(0, 1, phi);
  const verts = raw.map((v) => [v[0] / len, v[1] / len, v[2] / len] as Vec);
  const edges: [number, number][] = [];
  for (let i = 0; i < raw.length; i++) {
    for (let j = i + 1; j < raw.length; j++) {
      if (Math.abs(Math.hypot(raw[i][0] - raw[j][0], raw[i][1] - raw[j][1], raw[i][2] - raw[j][2]) - 2) < 0.01) edges.push([i, j]);
    }
  }
  const linked = (a: number, b: number) => edges.some(([i, j]) => (i === a && j === b) || (i === b && j === a));
  const faces: [number, number, number][] = [];
  for (const [i, j] of edges) {
    for (let k = j + 1; k < raw.length; k++) if (linked(i, k) && linked(j, k)) faces.push([i, j, k]);
  }

  return {
    draw({ ctx, w, h, t, px, py }) {
      const size = Math.min(w, h) * 0.34;
      const cx = w / 2;
      const cy = h / 2;
      const ay = t * 0.35 + px * 0.5;
      const ax = 0.4 + py * 0.25;

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, size * 1.5);
      glow.addColorStop(0, "rgba(60, 140, 255, 0.25)");
      glow.addColorStop(1, "rgba(60, 140, 255, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const outer = verts.map((v) => project(rotate(v, ay, ax), cx, cy, size));
      const inner = verts.map((v) => project(rotate([v[0] * 0.5, v[1] * 0.5, v[2] * 0.5], -ay * 1.4, ax + 0.6), cx, cy, size));

      ctx.globalCompositeOperation = "lighter";
      const face = faces[Math.floor(t / 1.6) % faces.length];

      // Highlighted face.
      ctx.beginPath();
      face.forEach((index, n) => (n ? ctx.lineTo(outer[index].x, outer[index].y) : ctx.moveTo(outer[index].x, outer[index].y)));
      ctx.closePath();
      ctx.fillStyle = "rgba(235, 185, 95, 0.14)";
      ctx.fill();

      for (const [list, alpha] of [
        [outer, 0.75],
        [inner, 0.4],
      ] as const) {
        for (const [i, j] of edges) {
          const a = list[i];
          const b = list[j];
          const gold = list === outer && face.includes(i) && face.includes(j);
          ctx.strokeStyle = gold
            ? "rgba(245, 200, 110, 0.95)"
            : `rgba(90, 170, 255, ${alpha * (0.3 + (1 - (a.d + b.d) / 2) * 0.7)})`;
          ctx.lineWidth = gold ? 1.8 : 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Spokes from inner to outer.
      ctx.strokeStyle = "rgba(90, 170, 255, 0.12)";
      ctx.beginPath();
      outer.forEach((p, i) => {
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(inner[i].x, inner[i].y);
      });
      ctx.stroke();

      for (const [index, p] of outer.entries()) {
        const gold = face.includes(index);
        const r = (gold ? 7 : 5) * p.s;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        g.addColorStop(0, gold ? "rgba(255, 225, 150, 1)" : "rgba(170, 220, 255, 0.95)");
        g.addColorStop(1, "rgba(120, 190, 255, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2);
      }
      ctx.globalCompositeOperation = "source-over";
    },
  };
};

/* ------------------------------------------------------------------ starfield */

const starScene: SceneFactory = () => {
  const random = seeded(3);
  let stars: { x: number; y: number; r: number; tw: number; gold: boolean; v: number }[] = [];
  return {
    resize(w, h) {
      const count = Math.min(160, Math.round((w * h) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: random() * w,
        y: random() * h,
        r: 0.4 + random() * 1.2,
        tw: random() * Math.PI * 2,
        gold: random() < 0.35,
        v: 0.02 + random() * 0.08,
      }));
    },
    draw({ ctx, h, t }) {
      for (const star of stars) {
        const y = (((star.y - t * star.v * 20) % h) + h) % h;
        const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.2 + star.tw));
        ctx.fillStyle = star.gold ? `rgba(240, 200, 120, ${alpha})` : `rgba(150, 200, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
    },
  };
};

/* ------------------------------------------------------------------ components */

export function HoloBrain({ variant = "blue", className = "" }: { variant?: "blue" | "gold" | "intro" | "plain"; className?: string }) {
  const ref = useHoloCanvas(brainScene, variant);
  return <canvas ref={ref} className={`holo-canvas ${className}`} aria-hidden="true" />;
}

export function HoloGlobe({ className = "" }: { className?: string }) {
  const ref = useHoloCanvas(globeScene, "globe");
  return <canvas ref={ref} className={`holo-canvas ${className}`} aria-hidden="true" />;
}

export function HoloCore({ className = "" }: { className?: string }) {
  const ref = useHoloCanvas(coreScene, "core");
  return <canvas ref={ref} className={`holo-canvas ${className}`} aria-hidden="true" />;
}

export function Starfield() {
  const ref = useHoloCanvas(starScene, "stars");
  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}

/** Glowing elliptical platform drawn under the holograms. */
export function HoloPlatform({ label }: { label?: string }) {
  return (
    <div className="holo-platform" aria-hidden="true">
      <span className="holo-beam" />
      <svg viewBox="0 0 400 110" preserveAspectRatio="xMidYMid meet">
        <ellipse className="pf-fill" cx="200" cy="55" rx="150" ry="30" />
        <ellipse className="pf-ring pf-outer" cx="200" cy="55" rx="190" ry="42" />
        <ellipse className="pf-ring pf-dash" cx="200" cy="55" rx="168" ry="36" />
        <ellipse className="pf-ring pf-inner" cx="200" cy="55" rx="120" ry="24" />
      </svg>
      {label && <span className="pf-label">{label}</span>}
    </div>
  );
}
