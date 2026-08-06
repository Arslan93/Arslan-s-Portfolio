"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useRef } from "react";
import * as THREE from "three";

type MiniGlyphSceneProps = {
  variant?: "network" | "detector" | "aircraft" | "sustainability" | "contact";
};

function Glyph({ variant = "network" }: MiniGlyphSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.36;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.18,
      0.06,
    );
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      state.pointer.x * 0.12,
      0.06,
    );
  });

  const color =
    variant === "sustainability" ? "#34d399" : variant === "aircraft" ? "#f7c948" : "#22d3ee";
  const accent = variant === "detector" ? "#fb7185" : "#7c3aed";

  return (
    <Float floatIntensity={1.7} rotationIntensity={0.7} speed={1.6}>
      <group ref={groupRef}>
        {variant === "aircraft" ? (
          <>
            <mesh rotation={[0, 0, Math.PI / 4]} scale={[1.7, 0.12, 0.1]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.9}
                metalness={0.6}
                roughness={0.22}
              />
            </mesh>
            <mesh scale={[0.18, 1.15, 0.12]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={accent}
                emissiveIntensity={0.75}
                metalness={0.5}
                roughness={0.24}
              />
            </mesh>
          </>
        ) : variant === "sustainability" ? (
          <>
            <mesh scale={1.05}>
              <icosahedronGeometry args={[1, 2]} />
              <meshStandardMaterial
                color="#0d261e"
                emissive={color}
                emissiveIntensity={0.72}
                metalness={0.28}
                roughness={0.3}
                wireframe
              />
            </mesh>
            <mesh rotation={[0.2, 0.5, 0.1]} scale={[0.72, 1.28, 0.72]}>
              <sphereGeometry args={[0.55, 32, 16]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} opacity={0.58} transparent />
            </mesh>
          </>
        ) : variant === "contact" ? (
          <>
            <mesh scale={1.1}>
              <torusKnotGeometry args={[0.86, 0.09, 160, 12]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.88}
                metalness={0.72}
                roughness={0.2}
              />
            </mesh>
            <mesh scale={0.42}>
              <sphereGeometry args={[1, 24, 16]} />
              <meshBasicMaterial color={accent} opacity={0.62} transparent />
            </mesh>
          </>
        ) : (
          <>
            <mesh scale={variant === "detector" ? [1, 1, 0.22] : [1, 1, 1]}>
              <octahedronGeometry args={[1, 1]} />
              <meshStandardMaterial
                color="#101827"
                emissive={color}
                emissiveIntensity={0.9}
                metalness={0.65}
                roughness={0.2}
                wireframe
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} scale={1.28}>
              <torusGeometry args={[0.9, 0.018, 12, 96]} />
              <meshBasicMaterial color={accent} opacity={0.78} transparent />
            </mesh>
            <mesh scale={0.34}>
              <sphereGeometry args={[1, 24, 16]} />
              <meshStandardMaterial color="#ffffff" emissive={accent} emissiveIntensity={1.2} />
            </mesh>
          </>
        )}
      </group>
    </Float>
  );
}

export default function MiniGlyphScene({ variant = "network" }: MiniGlyphSceneProps) {
  return (
    <Canvas
      camera={{ fov: 42, position: [0, 0, 5] }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.55} />
      <pointLight color="#22d3ee" intensity={6} position={[3, 2, 4]} />
      <pointLight color="#7c3aed" intensity={4} position={[-2, -2, 3]} />
      <Glyph variant={variant} />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.95} luminanceSmoothing={0.35} luminanceThreshold={0.16} mipmapBlur />
      </EffectComposer>
    </Canvas>
  );
}
