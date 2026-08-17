"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CinemaRoomSceneProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

export function CinemaRoomScene({ pointer }: CinemaRoomSceneProps) {
  const screenRef = useRef<THREE.Mesh>(null!);
  const lightBeamRef = useRef<THREE.SpotLight>(null!);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (screenRef.current) {
      screenRef.current.position.y = Math.sin(time * 0.8) * 0.08;
      screenRef.current.rotation.y = THREE.MathUtils.lerp(
        screenRef.current.rotation.y,
        pointer.current.x * 0.15,
        delta * 3
      );
    }
    if (lightBeamRef.current) {
      lightBeamRef.current.intensity = 18 + Math.sin(time * 3) * 3;
    }
  });

  return (
    <group position={[0, 0.2, -1]}>
      {/* Volumetric Projector Spotlight Beam */}
      <spotLight
        ref={lightBeamRef}
        position={[0, 4, 6]}
        target-position={[0, 0, 0]}
        angle={0.6}
        penumbra={0.5}
        intensity={20}
        color="#fff5db"
        castShadow
      />

      {/* Side Atmosphere Accent Lights */}
      <pointLight position={[-5, -1, 0]} intensity={4} color="#D4AF37" />
      <pointLight position={[5, -1, 0]} intensity={4} color="#D4AF37" />

      {/* Floating 3D Curved Cinema Screen */}
      <group ref={screenRef}>
        {/* Screen Bevel Outer Frame */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[7.2, 4.2, 0.15]} />
          <meshStandardMaterial color="#0b0b0d" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Golden Anamorphic Inner Rim */}
        <mesh position={[0, 0, 0.08]}>
          <planeGeometry args={[7.08, 4.08]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.1} />
        </mesh>

        {/* Projection Screen White Canvas */}
        <mesh position={[0, 0, 0.085]}>
          <planeGeometry args={[7.0, 4.0]} />
          <meshStandardMaterial
            color="#141418"
            emissive="#1a1812"
            emissiveIntensity={0.6}
            roughness={0.3}
          />
        </mesh>
      </group>
    </group>
  );
}
