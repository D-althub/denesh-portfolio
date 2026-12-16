"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface WorkspaceSceneProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

export function WorkspaceScene({ pointer }: WorkspaceSceneProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const laptopScreenRef = useRef<THREE.Mesh>(null!);
  const cameraTripodRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.current.x * 0.2,
        delta * 2
      );
    }
    if (laptopScreenRef.current) {
      (laptopScreenRef.current.material as THREE.MeshBasicMaterial).color.setHSL(
        (time * 0.05) % 1,
        0.5,
        0.5
      );
    }
    if (cameraTripodRef.current) {
      cameraTripodRef.current.rotation.y = Math.sin(time * 0.8) * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.6, -1]}>
      {/* Studio Key Spotlight */}
      <spotLight position={[3, 5, 4]} intensity={16} color="#fff4d0" angle={0.7} penumbra={0.8} castShadow />
      <pointLight position={[-3, 2, -1]} intensity={6} color="#8A2BE2" />

      {/* 1. Director's Desk */}
      <mesh position={[0, -0.8, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.2, 0.12, 2.2]} />
        <meshStandardMaterial color="#1a1410" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Desk Legs */}
      <mesh position={[-1.9, -1.6, -0.9]} castShadow>
        <boxGeometry args={[0.1, 1.6, 0.1]} />
        <meshStandardMaterial color="#0c0c0e" metalness={0.9} />
      </mesh>
      <mesh position={[1.9, -1.6, -0.9]} castShadow>
        <boxGeometry args={[0.1, 1.6, 0.1]} />
        <meshStandardMaterial color="#0c0c0e" metalness={0.9} />
      </mesh>
      <mesh position={[-1.9, -1.6, 0.9]} castShadow>
        <boxGeometry args={[0.1, 1.6, 0.1]} />
        <meshStandardMaterial color="#0c0c0e" metalness={0.9} />
      </mesh>
      <mesh position={[1.9, -1.6, 0.9]} castShadow>
        <boxGeometry args={[0.1, 1.6, 0.1]} />
        <meshStandardMaterial color="#0c0c0e" metalness={0.9} />
      </mesh>

      {/* 2. Laptop with Glowing Screen */}
      <group position={[0, -0.72, 0.2]}>
        {/* Laptop Base */}
        <mesh castShadow>
          <boxGeometry args={[0.8, 0.02, 0.55]} />
          <meshStandardMaterial color="#27272a" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Laptop Lid */}
        <mesh position={[0, 0.24, -0.26]} rotation={[0.2, 0, 0]} castShadow>
          <boxGeometry args={[0.8, 0.5, 0.02]} />
          <meshStandardMaterial color="#18181b" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Screen Display Glow */}
        <mesh ref={laptopScreenRef} position={[0, 0.24, -0.24]} rotation={[0.2, 0, 0]}>
          <planeGeometry args={[0.74, 0.44]} />
          <meshBasicMaterial color="#8A2BE2" />
        </mesh>
      </group>

      {/* 3. Film Reels Stack */}
      <group position={[-1.3, -0.65, -0.4]}>
        {[0, 0.08, 0.16].map((offsetY, i) => (
          <mesh key={i} position={[0, offsetY, 0]} rotation={[Math.PI / 2, 0, i * 0.5]} castShadow>
            <cylinderGeometry args={[0.35, 0.35, 0.06, 32]} />
            <meshStandardMaterial color={i === 2 ? "#8A2BE2" : "#27272a"} metalness={0.85} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* 4. Film Screenplay Scripts */}
      <group position={[1.2, -0.7, 0.3]} rotation={[0, -0.2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.6, 0.08, 0.85]} />
          <meshStandardMaterial color="#f4f4f5" roughness={0.8} />
        </mesh>
        {/* Gold Script Binder Strap */}
        <mesh position={[0, 0.042, 0]}>
          <boxGeometry args={[0.62, 0.01, 0.15]} />
          <meshStandardMaterial color="#8A2BE2" metalness={0.9} />
        </mesh>
      </group>

      {/* 5. Classic Cinema Camera on Tripod */}
      <group ref={cameraTripodRef} position={[2.5, 0.2, -0.8]}>
        {/* Camera Body */}
        <mesh castShadow>
          <boxGeometry args={[0.7, 0.5, 0.9]} />
          <meshStandardMaterial color="#09090b" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Anamorphic Lens */}
        <mesh position={[0, 0, 0.6]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.4, 24]} />
          <meshStandardMaterial color="#8A2BE2" metalness={0.95} roughness={0.1} />
        </mesh>
        {/* Top Magazine Reels */}
        <mesh position={[-0.15, 0.35, -0.1]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.1, 24]} />
          <meshStandardMaterial color="#18181b" metalness={0.9} />
        </mesh>
        <mesh position={[0.15, 0.35, -0.1]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.1, 24]} />
          <meshStandardMaterial color="#18181b" metalness={0.9} />
        </mesh>
        {/* Tripod Stand */}
        <mesh position={[0, -1.0, 0]} rotation={[0.2, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.05, 1.8, 8]} />
          <meshStandardMaterial color="#27272a" metalness={0.8} />
        </mesh>
        <mesh position={[-0.4, -1.0, 0]} rotation={[0, 0, 0.2]}>
          <cylinderGeometry args={[0.03, 0.05, 1.8, 8]} />
          <meshStandardMaterial color="#27272a" metalness={0.8} />
        </mesh>
        <mesh position={[0.4, -1.0, 0]} rotation={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.03, 0.05, 1.8, 8]} />
          <meshStandardMaterial color="#27272a" metalness={0.8} />
        </mesh>
      </group>

      {/* 6. Director's Chair */}
      <group position={[-2.4, -0.2, 0.2]} rotation={[0, 0.5, 0]}>
        {/* Canvas Seat & Backrest */}
        <mesh position={[0, -0.2, 0]} castShadow>
          <boxGeometry args={[0.7, 0.04, 0.6]} />
          <meshStandardMaterial color="#09090b" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.35, -0.28]} castShadow>
          <boxGeometry args={[0.7, 0.35, 0.04]} />
          <meshStandardMaterial color="#09090b" roughness={0.9} />
        </mesh>
        {/* Wooden Frame Legs */}
        <mesh position={[-0.3, -0.7, 0]}>
          <boxGeometry args={[0.06, 1.0, 0.06]} />
          <meshStandardMaterial color="#3f2e21" roughness={0.5} />
        </mesh>
        <mesh position={[0.3, -0.7, 0]}>
          <boxGeometry args={[0.06, 1.0, 0.06]} />
          <meshStandardMaterial color="#3f2e21" roughness={0.5} />
        </mesh>
      </group>

      {/* 7. Awards Shelf with Trophies */}
      <group position={[0, 1.2, -1.2]}>
        {/* Shelf Plank */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.8, 0.08, 0.4]} />
          <meshStandardMaterial color="#8A2BE2" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* 3 Gold Film Trophies */}
        {[-1.2, 0, 1.2].map((x, i) => (
          <group key={i} position={[x, 0.3, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.12, 0.16, 0.15, 16]} />
              <meshStandardMaterial color="#18181b" metalness={0.9} />
            </mesh>
            <mesh position={[0, 0.25, 0]} castShadow>
              <sphereGeometry args={[0.14, 16, 16]} />
              <meshStandardMaterial color="#8A2BE2" metalness={0.95} roughness={0.1} emissive="#2B0E4A" emissiveIntensity={0.3} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
