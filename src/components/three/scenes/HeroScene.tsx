"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createDSSMonogramShape } from "../ThreeUtils";

interface HeroSceneProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

export function HeroScene({ pointer }: HeroSceneProps) {
  const logoGroupRef = useRef<THREE.Group>(null!);
  const outerRingRef = useRef<THREE.Mesh>(null!);
  const innerRingRef = useRef<THREE.Mesh>(null!);
  const spotLightRef = useRef<THREE.SpotLight>(null!);

  // DSS Monogram 3D Geometry
  const logoGeometry = useMemo(() => {
    const shape = createDSSMonogramShape();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.35,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 2,
      bevelSize: 0.08,
      bevelThickness: 0.08,
    });
  }, []);

  // Premium Gold Metallic Material inspired by NEON / Apple keynotes
  const goldMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color("#D4AF37"),
      metalness: 0.88,
      roughness: 0.18,
      emissive: new THREE.Color("#2a2007"),
      emissiveIntensity: 0.25,
      wireframe: false,
    });
  }, []);

  const darkAccentMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color("#0c0c0e"),
      metalness: 0.95,
      roughness: 0.1,
    });
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (logoGroupRef.current) {
      // Gentle floating animation
      logoGroupRef.current.position.y = Math.sin(time * 1.2) * 0.15;

      // Mouse Parallax lerp
      const targetRotationY = pointer.current.x * 0.45;
      const targetRotationX = -pointer.current.y * 0.3;

      logoGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        logoGroupRef.current.rotation.y,
        targetRotationY,
        delta * 3
      );
      logoGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        logoGroupRef.current.rotation.x,
        targetRotationX,
        delta * 3
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = time * 0.2;
      outerRingRef.current.rotation.x = Math.sin(time * 0.5) * 0.1;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -time * 0.3;
    }

    if (spotLightRef.current) {
      spotLightRef.current.position.x = Math.sin(time * 0.8) * 4;
      spotLightRef.current.position.y = 5 + Math.cos(time * 0.6) * 1.5;
    }
  });

  return (
    <group position={[0, 0.2, 0]}>
      {/* Dynamic Key Spotlight */}
      <spotLight
        ref={spotLightRef}
        position={[3, 6, 5]}
        angle={0.6}
        penumbra={0.8}
        intensity={18}
        color="#fff4d0"
        castShadow
      />

      {/* Golden Rim Light */}
      <spotLight
        position={[-5, -2, -3]}
        angle={0.8}
        penumbra={1}
        intensity={12}
        color="#D4AF37"
      />

      {/* Main Floating 3D Monogram Group */}
      <group ref={logoGroupRef} scale={0.75}>
        {/* Extruded DSS Shield Monogram */}
        <mesh geometry={logoGeometry} material={goldMaterial} castShadow receiveShadow />

        {/* Inner Engraved Text Badge */}
        <group position={[0, 0, 0.22]}>
          {/* Decorative Gold Crest Spheres */}
          <mesh position={[-0.8, 1.0, 0]} material={goldMaterial}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>
          <mesh position={[0.8, 1.0, 0]} material={goldMaterial}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>
          <mesh position={[0, -1.0, 0]} material={goldMaterial}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>
        </group>
      </group>

      {/* Orbiting Orbital Rings */}
      <mesh ref={outerRingRef} position={[0, 0, -0.2]}>
        <torusGeometry args={[2.2, 0.018, 16, 100]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>

      <mesh ref={innerRingRef} position={[0, 0, -0.4]} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.8, 0.012, 16, 100]} />
        <primitive object={darkAccentMaterial} attach="material" />
      </mesh>
    </group>
  );
}
