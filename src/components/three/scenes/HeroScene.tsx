"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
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
  const midRingRef = useRef<THREE.Mesh>(null!);
  const spotLightRef = useRef<THREE.SpotLight>(null!);
  const starsRef = useRef<THREE.Points>(null!);
  const cosmicRef = useRef<THREE.Group>(null!);

  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    // Scroll can be on window OR on the .reel container
    const onScroll = () => {
      const reel = document.querySelector(".reel") as HTMLElement | null;
      setScrollY(reel ? reel.scrollTop : window.scrollY);
    };
    const reel = document.querySelector(".reel") as HTMLElement | null;
    (reel ?? window).addEventListener("scroll", onScroll, { passive: true });
    return () => (reel ?? window).removeEventListener("scroll", onScroll);
  }, []);

  const logoGeometry = useMemo(() => {
    const shape = createDSSMonogramShape();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.4,
      bevelEnabled: true,
      bevelSegments: 10,
      steps: 2,
      bevelSize: 0.09,
      bevelThickness: 0.09,
    });
  }, []);

  // Brushed chrome / white ink
  const whiteMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#FAFAF7"),
        metalness: 0.9,
        roughness: 0.22,
        emissive: new THREE.Color("#101010"),
        emissiveIntensity: 0.1,
      }),
    []
  );
  const silverMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#CFCFCF"),
        metalness: 0.95,
        roughness: 0.18,
      }),
    []
  );
  const inkMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#0A0A0A"),
        metalness: 0.85,
        roughness: 0.3,
      }),
    []
  );

  const starPositions = useMemo(() => {
    const count = 420;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scrollFactor = Math.min(scrollY / 800, 1);

    if (logoGroupRef.current) {
      logoGroupRef.current.position.y = Math.sin(t * 1.2) * 0.15 - scrollFactor * 1.4;
      logoGroupRef.current.position.z = -scrollFactor * 1.8;

      const targetRotationY = pointer.current.x * 0.5 + scrollFactor * 0.6;
      const targetRotationX = -pointer.current.y * 0.3;
      logoGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        logoGroupRef.current.rotation.y, targetRotationY, delta * 3
      );
      logoGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        logoGroupRef.current.rotation.x, targetRotationX, delta * 3
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.2;
      outerRingRef.current.rotation.x = Math.sin(t * 0.5) * 0.1;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.z = -t * 0.14;
      midRingRef.current.rotation.y = Math.cos(t * 0.3) * 0.2;
    }
    if (innerRingRef.current) innerRingRef.current.rotation.z = -t * 0.3;

    if (spotLightRef.current) {
      spotLightRef.current.position.x = Math.sin(t * 0.8) * 4;
      spotLightRef.current.position.y = 5 + Math.cos(t * 0.6) * 1.5;
    }
    if (starsRef.current) starsRef.current.rotation.y += delta * 0.02;
    if (cosmicRef.current) cosmicRef.current.rotation.z = t * 0.06;
  });

  return (
    <group position={[0, 0.2, 0]}>
      <spotLight
        ref={spotLightRef}
        position={[3, 6, 5]}
        angle={0.6}
        penumbra={0.9}
        intensity={22}
        color="#ffffff"
        castShadow
      />
      <spotLight position={[-5, -2, -3]} angle={0.8} penumbra={1} intensity={14} color="#cfcfcf" />
      <pointLight position={[0, 0, 3]} intensity={1.2} color="#ffffff" />

      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.03}
          color="#FFFFFF"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <group ref={cosmicRef}>
        <mesh ref={outerRingRef} position={[0, 0, -0.2]}>
          <torusGeometry args={[2.2, 0.018, 16, 100]} />
          <primitive object={silverMaterial} attach="material" />
        </mesh>
        <mesh ref={midRingRef} position={[0, 0, -0.3]} rotation={[Math.PI / 6, 0, 0]}>
          <torusGeometry args={[2.55, 0.012, 16, 100]} />
          <primitive object={whiteMaterial} attach="material" />
        </mesh>
        <mesh ref={innerRingRef} position={[0, 0, -0.4]} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[2.95, 0.012, 16, 100]} />
          <primitive object={inkMaterial} attach="material" />
        </mesh>

        {[0, 1, 2, 3].map((i) => {
          const angle = (i / 4) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 2.2, Math.sin(angle) * 2.2, -0.2]}
              material={whiteMaterial}
            >
              <sphereGeometry args={[0.055, 16, 16]} />
            </mesh>
          );
        })}
      </group>

      <group ref={logoGroupRef} scale={0.75}>
        <mesh geometry={logoGeometry} material={whiteMaterial} castShadow receiveShadow />
        <group position={[0, 0, 0.25]}>
          <mesh position={[-0.8, 1.0, 0]} material={silverMaterial}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>
          <mesh position={[0.8, 1.0, 0]} material={silverMaterial}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>
          <mesh position={[0, -1.0, 0]} material={silverMaterial}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
