"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Bloom,
  ChromaticAberration,
  DepthOfField,
  EffectComposer,
  Noise,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 1800;
    const buffer = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const radius = 5 + Math.random() * 16;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      buffer[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      buffer[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.65;
      buffer[index * 3 + 2] = radius * Math.cos(phi) - 4;
    }

    return buffer;
  }, []);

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
        color="#8ee7ff"
        depthWrite={false}
        opacity={0.56}
        size={0.026}
        sizeAttenuation
        transparent
      />
    </points>
  );
}

function FracturedCore() {
  const groupRef = useRef<THREE.Group>(null);
  const shards = useMemo(
    () =>
      Array.from({ length: 34 }, (_, index) => {
        const angle = (index / 34) * Math.PI * 2;
        const ring = index % 3;
        const radius = 1.45 + ring * 0.34 + Math.random() * 0.32;

        return {
          color:
            index % 4 === 0 ? "#f7c948" : index % 3 === 0 ? "#9f7aea" : "#22d3ee",
          position: [
            Math.cos(angle) * radius,
            Math.sin(angle * 1.7) * 0.72 + (Math.random() - 0.5) * 0.75,
            Math.sin(angle) * radius,
          ] as [number, number, number],
          rotation: [
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI,
          ] as [number, number, number],
          scale: 0.13 + Math.random() * 0.24,
        };
      }),
    [],
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.22;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.18,
      0.06,
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -state.pointer.x * 0.16,
      0.06,
    );
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      state.pointer.x * 0.22,
      0.05,
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      state.pointer.y * 0.16,
      0.05,
    );
  });

  return (
    <group ref={groupRef} position={[1.9, 0.1, 0]}>
      <mesh>
        <icosahedronGeometry args={[1.08, 1]} />
        <meshStandardMaterial
          color="#111827"
          emissive="#22d3ee"
          emissiveIntensity={0.7}
          metalness={0.82}
          opacity={0.68}
          roughness={0.2}
          transparent
          wireframe
        />
      </mesh>
      <mesh scale={0.54}>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#7c3aed"
          emissiveIntensity={1.65}
          metalness={0.4}
          roughness={0.18}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={1.7}>
        <torusGeometry args={[1.08, 0.014, 12, 128]} />
        <meshBasicMaterial color="#22d3ee" opacity={0.72} transparent />
      </mesh>
      <mesh rotation={[0.4, 0.7, 0.2]} scale={2.05}>
        <torusGeometry args={[1.08, 0.009, 12, 128]} />
        <meshBasicMaterial color="#7c3aed" opacity={0.56} transparent />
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
            emissiveIntensity={0.82}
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

function OrbitingNodes() {
  const groupRef = useRef<THREE.Group>(null);
  const nodes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => {
        const angle = (index / 18) * Math.PI * 2;
        const radius = 2.8 + (index % 4) * 0.28;

        return {
          color: index % 5 === 0 ? "#f7c948" : index % 3 === 0 ? "#fb7185" : "#22d3ee",
          position: [
            Math.cos(angle) * radius,
            Math.sin(angle * 1.4) * 0.62,
            Math.sin(angle) * radius,
          ] as [number, number, number],
          scale: 0.045 + (index % 3) * 0.018,
        };
      }),
    [],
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
        <torusGeometry args={[2.72, 0.006, 8, 160]} />
        <meshBasicMaterial color="#60a5fa" opacity={0.42} transparent />
      </mesh>
      <mesh rotation={[1.1, 0.4, 0.7]}>
        <torusGeometry args={[3.16, 0.005, 8, 160]} />
        <meshBasicMaterial color="#f7c948" opacity={0.28} transparent />
      </mesh>
      {nodes.map((node, index) => (
        <mesh key={index} position={node.position} scale={node.scale}>
          <sphereGeometry args={[1, 18, 12]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={1.45}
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

  useFrame((state, delta) => {
    if (!railsRef.current) return;
    railsRef.current.rotation.y += delta * 0.035;
    railsRef.current.position.z = Math.sin(state.clock.elapsedTime * 0.9) * 0.18 - 1.4;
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
            color={index % 2 === 0 ? "#22d3ee" : "#f7c948"}
            opacity={0.18}
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroCoreScene() {
  return (
    <Canvas
      camera={{ fov: 48, position: [0, 0, 7.2] }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#050609"]} />
      <ambientLight intensity={0.42} />
      <pointLight color="#22d3ee" intensity={9} position={[4, 3, 4]} />
      <pointLight color="#7c3aed" intensity={7} position={[-3, -1.8, 3]} />
      <pointLight color="#f7c948" intensity={2.3} position={[1, -3, 2]} />
      <ParticleField />
      <HologramRails />
      <OrbitingNodes />
      <FracturedCore />
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={1.25}
          luminanceSmoothing={0.28}
          luminanceThreshold={0.2}
          mipmapBlur
        />
        <ChromaticAberration
          modulationOffset={0.22}
          offset={[0.0014, 0.0008]}
          radialModulation
        />
        <DepthOfField bokehScale={1.45} focalLength={0.025} focusDistance={0.02} />
        <Noise blendFunction={BlendFunction.SCREEN} opacity={0.08} premultiply />
      </EffectComposer>
    </Canvas>
  );
}
