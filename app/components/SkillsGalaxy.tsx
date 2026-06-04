"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, Sphere } from "@react-three/drei";
import { useRef, useState } from "react";
import type { Group } from "three";
import { skills } from "../lib/data";

function GalaxyPlanets() {
  const groupRef = useRef<Group>(null);
  const [active, setActive] = useState(skills[0]);

  useFrame(({ clock }) => {
    if (groupRef.current) groupRef.current.rotation.y = clock.getElapsedTime() * 0.08;
  });

  return (
    <group ref={groupRef}>
      {skills.map((skill, index) => {
        const angle = (index / skills.length) * Math.PI * 2;
        const radius = 3.1 + (index % 2) * 0.75;
        return (
          <Float key={skill.name} speed={1.6 + index * 0.08} floatIntensity={0.7}>
            <group position={[Math.cos(angle) * radius, Math.sin(index * 1.4) * 0.8, Math.sin(angle) * radius]} onClick={() => setActive(skill)}>
              <Sphere args={[0.28 + (index % 3) * 0.04, 32, 32]}>
                <meshStandardMaterial color={index % 2 ? "#7B61FF" : "#00D9FF"} emissive={index % 2 ? "#7B61FF" : "#00D9FF"} emissiveIntensity={0.75} roughness={0.2} metalness={0.45} />
              </Sphere>
              <Html center distanceFactor={7} className="pointer-events-none select-none whitespace-nowrap rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs text-white backdrop-blur">
                {skill.name}
              </Html>
            </group>
          </Float>
        );
      })}
      <Html center position={[0, -2.25, 0]} className="w-72 rounded-2xl border border-electric/30 bg-black/75 p-4 text-center text-white shadow-glow backdrop-blur">
        <p className="text-sm font-semibold text-electric">{active.name}</p>
        <p className="mt-2 text-xs leading-5 text-white/70">{active.detail}</p>
      </Html>
    </group>
  );
}

export function SkillsGalaxy() {
  return (
    <div className="h-[540px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
      <Canvas camera={{ position: [0, 2.3, 7.2], fov: 48 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[3, 5, 4]} intensity={45} color="#00D9FF" />
        <pointLight position={[-4, 0, -3]} intensity={35} color="#7B61FF" />
        <GalaxyPlanets />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
