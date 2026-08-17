"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ProjectDetailSceneProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

export function ProjectDetailScene({ pointer }: ProjectDetailSceneProps) {
  const posterMeshRef = useRef<THREE.Group>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (posterMeshRef.current) {
      posterMeshRef.current.position.y = Math.sin(time * 1.2) * 0.1;
      posterMeshRef.current.rotation.y = THREE.MathUtils.lerp(
        posterMeshRef.current.rotation.y,
        pointer.current.x * 0.3,
        delta * 3
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.15;
    }
  });

  return (
    <group position={[2.2, 0, -1]}>
      <spotLight position={[3, 5, 4]} intensity={12} color="#fff4d0" angle={0.6} penumbra={0.8} />
      <pointLight position={[-3, -1, -2]} intensity={4} color="#D4AF37" />

      {/* Hero 3D Poster Display */}
      <group ref={posterMeshRef}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.4, 3.6, 0.1]} />
          <meshStandardMaterial color="#121215" metalness={0.85} roughness={0.15} />
        </mesh>

        <mesh position={[0, 0, 0.055]}>
          <planeGeometry args={[2.3, 3.5]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} emissive="#3d2e05" emissiveIntensity={0.2} />
        </mesh>
      </group>

      {/* Background Exhibition Ring */}
      <mesh ref={ringRef} position={[0, 0, -0.6]}>
        <torusGeometry args={[3.2, 0.02, 16, 100]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}
