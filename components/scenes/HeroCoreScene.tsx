"use client";

import React, { Component, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";

// Safe WebGL check
function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

const subscribeToWebGLCapability = () => () => undefined;

// React Error Boundary for 3D Canvas
class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn("3D Canvas fallback activated:", error.message);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// High-tech CSS Holographic Core Fallback
function HeroFallbackScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#f7fbff]">
      <div className="relative w-72 h-72 flex items-center justify-center">
        {/* Glow backdrop */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400/20 to-purple-500/20 blur-3xl animate-pulse" />
        
        {/* Orbital rings */}
        <div className="absolute inset-4 rounded-full border border-dashed border-cyan-400/40 animate-spin" style={{ animationDuration: "25s" }} />
        <div className="absolute inset-10 rounded-full border border-purple-500/40 animate-spin" style={{ animationDuration: "18s", animationDirection: "reverse" }} />
        <div className="absolute inset-16 rounded-full border border-dashed border-amber-400/30 animate-spin" style={{ animationDuration: "30s" }} />

        {/* Central Core */}
        <div className="relative w-24 h-24 rounded-2xl rotate-45 border border-cyan-400/60 bg-gradient-to-br from-white/90 via-cyan-100/50 to-purple-200/40 shadow-[0_0_40px_rgba(0,169,214,0.35)] flex items-center justify-center backdrop-blur-sm">
          <div className="w-10 h-10 -rotate-45 rounded-full bg-gradient-to-tr from-blue-600 to-violet-600 shadow-[0_0_20px_rgba(103,87,232,0.6)] animate-pulse" />
        </div>
      </div>
    </div>
  );
}

// Deterministic Pseudo-Random Generator for React 19 pure component rendering
function createSeededRandom(seed = 12345) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function ParticleField({ compact }: { compact: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const random = createSeededRandom(42);
    const count = compact ? 480 : 900;
    const buffer = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const radius = 5 + random() * 14;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);

      buffer[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      buffer[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.65;
      buffer[index * 3 + 2] = radius * Math.cos(phi) - 4;
    }

    return buffer;
  }, [compact]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.012;
    pointsRef.current.rotation.x += delta * 0.004;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#2563eb"
        depthWrite={false}
        opacity={0.22}
        size={0.022}
        sizeAttenuation
        transparent
      />
    </points>
  );
}

function FracturedCore({ compact }: { compact: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const shards = useMemo(() => {
    const random = createSeededRandom(999);
    const shardCount = compact ? 16 : 24;
    return Array.from({ length: shardCount }, (_, index) => {
      const angle = (index / shardCount) * Math.PI * 2;
      const ring = index % 3;
      const radius = 1.45 + ring * 0.34 + random() * 0.32;

      return {
        color:
          index % 4 === 0 ? "#f59e0b" : index % 3 === 0 ? "#6757e8" : "#00a9d6",
        position: [
          Math.cos(angle) * radius,
          Math.sin(angle * 1.7) * 0.72 + (random() - 0.5) * 0.75,
          Math.sin(angle) * radius,
        ] as [number, number, number],
        rotation: [
          random() * Math.PI,
          random() * Math.PI,
          random() * Math.PI,
        ] as [number, number, number],
        scale: 0.13 + random() * 0.24,
      };
    });
  }, [compact]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.22;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.16,
      0.05,
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -state.pointer.x * 0.14,
      0.05,
    );
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      state.pointer.x * 0.2,
      0.04,
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      state.pointer.y * 0.14,
      0.04,
    );
  });

  return (
    <group ref={groupRef} position={[1.9, 0.1, 0]}>
      <mesh>
        <icosahedronGeometry args={[1.08, 1]} />
        <meshStandardMaterial
          color="#111827"
          emissive="#00a9d6"
          emissiveIntensity={0.36}
          metalness={0.72}
          opacity={0.5}
          roughness={0.18}
          transparent
          wireframe
        />
      </mesh>
      <mesh scale={0.54}>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#2563eb"
          emissiveIntensity={0.72}
          metalness={0.4}
          roughness={0.18}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={1.7}>
        <torusGeometry args={[1.08, 0.014, 12, 96]} />
        <meshBasicMaterial color="#00a9d6" opacity={0.54} transparent />
      </mesh>
      <mesh rotation={[0.4, 0.7, 0.2]} scale={2.05}>
        <torusGeometry args={[1.08, 0.009, 12, 96]} />
        <meshBasicMaterial color="#6757e8" opacity={0.42} transparent />
      </mesh>
      {shards.map((shard, index) => (
        <mesh
          key={index}
          position={shard.position}
          rotation={shard.rotation}
          scale={shard.scale}
        >
          <tetrahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={shard.color}
            emissive={shard.color}
            emissiveIntensity={0.5}
            metalness={0.58}
            opacity={0.82}
            roughness={0.25}
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}

function OrbitingNodes({ compact }: { compact: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const nodes = useMemo(
    () =>
      Array.from({ length: compact ? 10 : 14 }, (_, index) => {
        const angle = (index / (compact ? 10 : 14)) * Math.PI * 2;
        const radius = 2.8 + (index % 4) * 0.28;

        return {
          color: index % 5 === 0 ? "#f59e0b" : index % 3 === 0 ? "#6757e8" : "#00a9d6",
          position: [
            Math.cos(angle) * radius,
            Math.sin(angle * 1.4) * 0.62,
            Math.sin(angle) * radius,
          ] as [number, number, number],
          scale: 0.045 + (index % 3) * 0.018,
        };
      }),
    [compact],
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y -= delta * 0.16;
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      state.pointer.x * 0.08,
      0.05,
    );
  });

  return (
    <group ref={groupRef} position={[1.9, 0.08, -0.1]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.72, 0.006, 8, 120]} />
        <meshBasicMaterial color="#2563eb" opacity={0.28} transparent />
      </mesh>
      <mesh rotation={[1.1, 0.4, 0.7]}>
        <torusGeometry args={[3.16, 0.005, 8, 120]} />
        <meshBasicMaterial color="#f59e0b" opacity={0.22} transparent />
      </mesh>
      {nodes.map((node, index) => (
        <mesh key={index} position={node.position} scale={node.scale}>
          <sphereGeometry args={[1, 14, 10]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={0.86}
            metalness={0.2}
            roughness={0.18}
          />
        </mesh>
      ))}
    </group>
  );
}

function HologramRails() {
  const railsRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    if (!railsRef.current) return;
    elapsedRef.current += delta;
    railsRef.current.rotation.y += delta * 0.035;
    railsRef.current.position.z = Math.sin(elapsedRef.current * 0.9) * 0.18 - 1.4;
  });

  return (
    <group ref={railsRef} position={[1.9, 0, -1.4]}>
      {Array.from({ length: 9 }, (_, index) => (
        <mesh
          key={index}
          position={[0, (index - 4) * 0.34, 0]}
          rotation={[0, 0, (index - 4) * 0.08]}
          scale={[3.8 - Math.abs(index - 4) * 0.24, 0.008, 0.008]}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial
            color={index % 2 === 0 ? "#00a9d6" : "#f59e0b"}
            opacity={0.14}
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}

function HeroSceneContent({ compact }: { compact: boolean }) {
  return (
    <>
      <color attach="background" args={["#f7fbff"]} />
      <ambientLight intensity={0.82} />
      <pointLight color="#00a9d6" intensity={5.6} position={[4, 3, 4]} />
      <pointLight color="#6757e8" intensity={4.2} position={[-3, -1.8, 3]} />
      <pointLight color="#f59e0b" intensity={1.8} position={[1, -3, 2]} />
      <ParticleField compact={compact} />
      <HologramRails />
      <OrbitingNodes compact={compact} />
      <FracturedCore compact={compact} />
      {!compact && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.5}
            luminanceSmoothing={0.3}
            luminanceThreshold={0.25}
            mipmapBlur
          />
        </EffectComposer>
      )}
    </>
  );
}

export default function HeroCoreScene() {
  const supported = useSyncExternalStore(
    subscribeToWebGLCapability,
    isWebGLAvailable,
    () => true,
  );
  const [isVisible, setIsVisible] = useState(true);
  const [isCompact, setIsCompact] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Pause render loop when scrolled offscreen
  useEffect(() => {
    if (!containerRef.current || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    const updateMode = () => setIsCompact(mediaQuery.matches);
    updateMode();
    mediaQuery.addEventListener("change", updateMode);
    return () => mediaQuery.removeEventListener("change", updateMode);
  }, []);

  if (supported === false) {
    return <HeroFallbackScene />;
  }

  return (
    <div ref={containerRef} className="w-full h-full">
      <CanvasErrorBoundary fallback={<HeroFallbackScene />}>
        <Canvas
          camera={{ fov: 48, position: [0, 0, 7.2] }}
          dpr={isCompact ? 1 : [1, typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 1.25) : 1]}
          frameloop={isVisible ? "always" : "never"}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "high-performance",
            failIfMajorPerformanceCaveat: false,
          }}
          onCreated={({ gl }) => {
            const handleContextLost = (event: Event) => {
              event.preventDefault();
              console.warn("WebGL context lost. Handling gracefully.");
            };
            gl.domElement.addEventListener("webglcontextlost", handleContextLost, false);
          }}
        >
          <HeroSceneContent compact={isCompact} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
