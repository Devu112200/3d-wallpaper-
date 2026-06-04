"use client";

import { Float, MeshDistortMaterial } from "@react-three/drei";

export function AiCoreModel() {
  return (
    <Float speed={2.2} rotationIntensity={0.8} floatIntensity={1.2}>
      <mesh>
        <icosahedronGeometry args={[1.25, 5]} />
        <MeshDistortMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.3} roughness={0.18} metalness={0.72} distort={0.34} speed={2} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.9, 0.018, 16, 180]} />
        <meshBasicMaterial color="#7B61FF" transparent opacity={0.95} />
      </mesh>
    </Float>
  );
}
