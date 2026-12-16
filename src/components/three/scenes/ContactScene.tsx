"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ContactSceneProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

export function ContactScene({ pointer }: ContactSceneProps) {
  const envelopeGroupRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (envelopeGroupRef.current) {
      envelopeGroupRef.current.position.y = Math.sin(time * 1.5) * 0.15;
      envelopeGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        envelopeGroupRef.current.rotation.y,
        pointer.current.x * 0.5 + Math.sin(time * 0.5) * 0.2,
        delta * 3
      );
      envelopeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        envelopeGroupRef.current.rotation.x,
        -pointer.current.y * 0.3,
        delta * 3
      );
    }
  });

  return (
    <group position={[0, 0.3, 0]}>
      <spotLight position={[2, 4, 3]} intensity={14} color="#fff4d0" angle={0.6} penumbra={0.8} />
      <pointLight position={[-2, -1, -1]} intensity={5} color="#8A2BE2" />

      {/* Floating 3D Gold Envelope / Prism */}
      <group ref={envelopeGroupRef} scale={0.9}>
        {/* Envelope Backing */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.4, 1.6, 0.12]} />
          <meshStandardMaterial color="#0c0c0e" metalness={0.9} roughness={0.15} />
        </mesh>

        {/* Golden Front V-Flap */}
        <mesh position={[0, 0, 0.07]} rotation={[0, 0, Math.PI / 4]}>
          <planeGeometry args={[1.2, 1.2]} />
          <meshStandardMaterial color="#8A2BE2" metalness={0.9} roughness={0.1} emissive="#2B0E4A" emissiveIntensity={0.25} />
        </mesh>

        {/* DSS Wax Seal Emblem */}
        <mesh position={[0, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.06, 32]} />
          <meshStandardMaterial color="#8A2BE2" metalness={0.95} roughness={0.1} />
        </mesh>
      </group>
    </group>
  );
}
