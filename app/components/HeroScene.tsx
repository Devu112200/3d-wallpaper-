"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";
import type { Mesh } from "three";

function AiCore() {
  const coreRef = useRef<Mesh>(null);
  const ringRef = useRef<Mesh>(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.45 + pointer.y * 0.4;
      coreRef.current.rotation.y = t * 0.35 + pointer.x * 0.4;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2 + t * 0.18;
      ringRef.current.rotation.z = t * 0.45;
    }
  });

  return (
    <group>
      <Float speed={2.2} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.25, 5]} />
          <MeshDistortMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.3} roughness={0.18} metalness={0.72} distort={0.34} speed={2} />
        </mesh>
        <mesh ref={ringRef}>
          <torusGeometry args={[1.9, 0.018, 16, 180]} />
          <meshBasicMaterial color="#7B61FF" transparent opacity={0.95} />
        </mesh>
      </Float>
      {Array.from({ length: 18 }).map((_, index) => {
        const angle = (index / 18) * Math.PI * 2;
        return (
          <mesh key={index} position={[Math.cos(angle) * 2.7, Math.sin(index) * 0.35, Math.sin(angle) * 2.7]}>
            <boxGeometry args={[0.035, 0.035, 0.8]} />
            <meshBasicMaterial color={index % 2 ? "#00D9FF" : "#7B61FF"} transparent opacity={0.75} />
          </mesh>
        );
      })}
    </group>
  );
}

function NeuralLines() {
  const points = useMemo(
    () => Array.from({ length: 34 }, (_, index) => [Math.sin(index * 2.1) * 4, Math.cos(index * 1.7) * 2.2, -2 - (index % 6) * 0.35] as [number, number, number]),
    [],
  );

  return (
    <group>
      {points.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.025 + (index % 3) * 0.012, 12, 12]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.35} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10 opacity-95">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
        <color attach="background" args={["#050505"]} />
        <ambientLight intensity={0.65} />
        <pointLight position={[4, 4, 5]} intensity={35} color="#00D9FF" />
        <pointLight position={[-4, -2, 3]} intensity={25} color="#7B61FF" />
        <Stars radius={70} depth={40} count={1200} factor={4} saturation={0} fade speed={0.7} />
        <NeuralLines />
        <AiCore />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.55} />
      </Canvas>
    </div>
  );
}
