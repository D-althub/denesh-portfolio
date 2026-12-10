"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HeroSceneProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

const BLADE_COUNT = 9;
const KNURL_COUNT = 48;
const TICK_COUNT = 24;

export function HeroScene({ pointer }: HeroSceneProps) {
  const lensGroupRef = useRef<THREE.Group>(null!);
  const focusRingRef = useRef<THREE.Group>(null!);
  const irisRingRef = useRef<THREE.Group>(null!);
  const zoomBarrelRef = useRef<THREE.Group>(null!);
  const bladesRef = useRef<(THREE.Mesh | null)[]>([]);
  const outerRingRef = useRef<THREE.Mesh>(null!);
  const midRingRef = useRef<THREE.Mesh>(null!);
  const spotLightRef = useRef<THREE.SpotLight>(null!);
  const rimLightRef = useRef<THREE.PointLight>(null!);
  const starsRef = useRef<THREE.Points>(null!);

  // Track .reel scroll position smoothly via ref (no React re-renders per frame)
  const scrollYRef = useRef(0);
  const viewportHRef = useRef(900);

  useEffect(() => {
    viewportHRef.current = window.innerHeight || 900;
    const onResize = () => {
      viewportHRef.current = window.innerHeight || 900;
    };
    const onScroll = () => {
      const reel = document.querySelector(".reel") as HTMLElement | null;
      scrollYRef.current = reel ? reel.scrollTop : window.scrollY;
    };
    const reel = document.querySelector(".reel") as HTMLElement | null;
    (reel ?? window).addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    onScroll();
    return () => {
      (reel ?? window).removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Materials matching Ink & Paper / Chrome & Smoked Cinema Glass aesthetic
  const materials = useMemo(() => {
    const matteAnodized = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#111113"),
      metalness: 0.82,
      roughness: 0.38,
    });
    const deepBarrel = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#070708"),
      metalness: 0.75,
      roughness: 0.55,
    });
    const brushedChrome = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#DCDCD8"),
      metalness: 0.96,
      roughness: 0.18,
    });
    const darkChrome = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#5A5A5E"),
      metalness: 0.92,
      roughness: 0.24,
    });
    const boneMark = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#FAFAF7"),
      metalness: 0.2,
      roughness: 0.4,
      emissive: new THREE.Color("#FAFAF7"),
      emissiveIntensity: 0.25,
    });
    const bladeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#18181B"),
      metalness: 0.88,
      roughness: 0.32,
      side: THREE.DoubleSide,
    });
    const frontGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#88A8C8"),
      metalness: 0.08,
      roughness: 0.04,
      transmission: 0.72,
      transparent: true,
      opacity: 0.88,
      ior: 1.54,
      thickness: 0.65,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      emissive: new THREE.Color("#0E1A28"),
      emissiveIntensity: 0.35,
    });
    const innerGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#A698C8"),
      metalness: 0.1,
      roughness: 0.06,
      transmission: 0.65,
      transparent: true,
      opacity: 0.8,
      ior: 1.52,
      thickness: 0.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      emissive: new THREE.Color("#181228"),
      emissiveIntensity: 0.3,
    });

    return {
      matteAnodized,
      deepBarrel,
      brushedChrome,
      darkChrome,
      boneMark,
      bladeMat,
      frontGlass,
      innerGlass,
    };
  }, []);

  const starPositions = useMemo(() => {
    const count = 420;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  const knurlAngles = useMemo(
    () => Array.from({ length: KNURL_COUNT }, (_, i) => (i / KNURL_COUNT) * Math.PI * 2),
    []
  );
  const tickAngles = useMemo(
    () => Array.from({ length: TICK_COUNT }, (_, i) => (i / TICK_COUNT) * Math.PI * 2),
    []
  );
  const bladeAngles = useMemo(
    () => Array.from({ length: BLADE_COUNT }, (_, i) => (i / BLADE_COUNT) * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const vh = Math.max(viewportHRef.current, 1);
    // Hero has 3 scroll frames: 0 -> 1 -> 2 (in viewport-height units)
    const scrollProgress = Math.max(0, scrollYRef.current / vh);
    // Clamp 0..2 for the 3 hero frames, and track post-hero fade
    const heroProgress = Math.min(scrollProgress, 2);
    const postHero = Math.max(0, scrollProgress - 2);

    if (lensGroupRef.current) {
      // Smoothly transition lens pose across the 3 starting-page scrolls:
      // Frame 1 (0): 3/4 establishing angle, slightly right/center
      // Frame 2 (1): Pulls forward, rotates toward front-center, focus ring turns
      // Frame 3 (2): Close-up into the glass optics, dramatic rim light
      const targetZ =
        heroProgress < 1
          ? THREE.MathUtils.lerp(-0.4, 0.55, heroProgress)
          : THREE.MathUtils.lerp(0.55, 1.35, heroProgress - 1) - postHero * 2.2;

      const targetY =
        Math.sin(t * 0.9) * 0.08 +
        (heroProgress < 1
          ? THREE.MathUtils.lerp(0.05, -0.05, heroProgress)
          : THREE.MathUtils.lerp(-0.05, 0.0, heroProgress - 1)) -
        postHero * 1.4;

      const baseRotY =
        heroProgress < 1
          ? THREE.MathUtils.lerp(-0.42, 0.14, heroProgress)
          : THREE.MathUtils.lerp(0.14, 0.0, heroProgress - 1);

      const baseRotX =
        heroProgress < 1
          ? THREE.MathUtils.lerp(0.22, -0.06, heroProgress)
          : THREE.MathUtils.lerp(-0.06, 0.04, heroProgress - 1);

      const targetRotY = baseRotY + pointer.current.x * 0.42;
      const targetRotX = baseRotX - pointer.current.y * 0.28;

      lensGroupRef.current.position.z = THREE.MathUtils.lerp(
        lensGroupRef.current.position.z,
        targetZ,
        delta * 4
      );
      lensGroupRef.current.position.y = THREE.MathUtils.lerp(
        lensGroupRef.current.position.y,
        targetY,
        delta * 4
      );
      lensGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        lensGroupRef.current.rotation.y,
        targetRotY,
        delta * 3.5
      );
      lensGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        lensGroupRef.current.rotation.x,
        targetRotX,
        delta * 3.5
      );
      lensGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        lensGroupRef.current.rotation.z,
        pointer.current.x * -0.08,
        delta * 3
      );
    }

    // Rotate focus ring & iris ring with scroll + gentle idle breathing
    if (focusRingRef.current) {
      const targetFocusRot = heroProgress * 1.35 + Math.sin(t * 0.4) * 0.06;
      focusRingRef.current.rotation.z = THREE.MathUtils.lerp(
        focusRingRef.current.rotation.z,
        targetFocusRot,
        delta * 4
      );
    }

    if (irisRingRef.current) {
      const targetIrisRot = -heroProgress * 0.9 + Math.cos(t * 0.5) * 0.05;
      irisRingRef.current.rotation.z = THREE.MathUtils.lerp(
        irisRingRef.current.rotation.z,
        targetIrisRot,
        delta * 4
      );
    }

    // Subtle zoom extension of front barrel on scroll
    if (zoomBarrelRef.current) {
      const targetExt = heroProgress * 0.16;
      zoomBarrelRef.current.position.z = THREE.MathUtils.lerp(
        zoomBarrelRef.current.position.z,
        targetExt,
        delta * 4
      );
    }

    // Mechanical aperture blades open/close across the 3 scrolls
    // Frame 1: wide f/1.4, Frame 2: stopped down f/4, Frame 3: wide open f/1.2
    const apertureCurve =
      heroProgress < 1
        ? THREE.MathUtils.lerp(0.25, 0.72, heroProgress)
        : THREE.MathUtils.lerp(0.72, 0.18, heroProgress - 1);
    const bladeTilt = apertureCurve + Math.sin(t * 1.1) * 0.04;

    bladesRef.current.forEach((blade, i) => {
      if (!blade) return;
      const baseAngle = (i / BLADE_COUNT) * Math.PI * 2;
      blade.rotation.z = baseAngle + bladeTilt;
    });

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.14 + heroProgress * 0.5;
      outerRingRef.current.rotation.x = Math.sin(t * 0.4) * 0.08;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.z = -t * 0.1 - heroProgress * 0.35;
      midRingRef.current.rotation.y = Math.cos(t * 0.3) * 0.15;
    }

    if (spotLightRef.current) {
      spotLightRef.current.position.x = Math.sin(t * 0.7) * 4.5 + pointer.current.x * 2;
      spotLightRef.current.position.y = 4.5 + Math.cos(t * 0.5) * 1.5 + pointer.current.y * 1.5;
    }
    if (rimLightRef.current) {
      rimLightRef.current.position.x = -3.5 + Math.cos(t * 0.6) * 1.2;
    }
    if (starsRef.current) {
      starsRef.current.rotation.y += delta * 0.018;
    }
  });

  return (
    <group position={[0, 0.1, 0]}>
      {/* Studio key light + cool rim lights to catch chrome knurling & glass coatings */}
      <spotLight
        ref={spotLightRef}
        position={[3.5, 5, 6]}
        angle={0.55}
        penumbra={0.85}
        intensity={32}
        color="#FFFFFF"
        castShadow
      />
      <spotLight
        position={[-5, -3, 4]}
        angle={0.75}
        penumbra={1}
        intensity={18}
        color="#C8D6E8"
      />
      <pointLight ref={rimLightRef} position={[-3.5, 2.5, -1.5]} intensity={14} color="#E6E2D8" />
      <pointLight position={[2.5, -2, 3.5]} intensity={6} color="#9BB8D8" />

      {/* Cinema dust / starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color="#FFFFFF"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Orbital framing rings around the lens */}
      <mesh ref={outerRingRef} position={[0, 0, -0.8]}>
        <torusGeometry args={[2.65, 0.012, 16, 120]} />
        <primitive object={materials.darkChrome} attach="material" />
      </mesh>
      <mesh ref={midRingRef} position={[0, 0, -1.0]} rotation={[Math.PI / 7, 0, 0]}>
        <torusGeometry args={[3.1, 0.008, 16, 120]} />
        <primitive object={materials.brushedChrome} attach="material" />
      </mesh>

      {/* ============================================================
          3D ANAMORPHIC / PRIME CINEMA CAMERA LENS
          ============================================================ */}
      <group ref={lensGroupRef} scale={0.92}>
        {/* Rear mount & main body barrel */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.95]} material={materials.brushedChrome}>
          <cylinderGeometry args={[1.05, 1.0, 0.22, 64]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.55]} material={materials.matteAnodized}>
          <cylinderGeometry args={[1.18, 1.12, 0.65, 64]} />
        </mesh>

        {/* Iris / Aperture Control Ring with knurled ridges */}
        <group ref={irisRingRef} position={[0, 0, -0.25]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.darkChrome}>
            <cylinderGeometry args={[1.24, 1.24, 0.24, 64]} />
          </mesh>
          {knurlAngles.map((angle, idx) => (
            <mesh
              key={`iris-knurl-${idx}`}
              position={[Math.cos(angle) * 1.245, Math.sin(angle) * 1.245, 0]}
              rotation={[0, 0, angle]}
              material={materials.brushedChrome}
            >
              <boxGeometry args={[0.03, 0.025, 0.22]} />
            </mesh>
          ))}
        </group>

        {/* Engraved focal/distance tick ring */}
        <group position={[0, 0, -0.02]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.matteAnodized}>
            <cylinderGeometry args={[1.22, 1.22, 0.2, 64]} />
          </mesh>
          {tickAngles.map((angle, idx) => (
            <mesh
              key={`tick-${idx}`}
              position={[Math.cos(angle) * 1.228, Math.sin(angle) * 1.228, 0]}
              rotation={[0, 0, angle]}
              material={materials.boneMark}
            >
              <boxGeometry args={[0.012, idx % 3 === 0 ? 0.045 : 0.022, 0.08]} />
            </mesh>
          ))}
        </group>

        {/* Extending front barrel + Focus Gear Ring + Hood + Glass Optics */}
        <group ref={zoomBarrelRef} position={[0, 0, 0]}>
          {/* Focus Gear Ring */}
          <group ref={focusRingRef} position={[0, 0, 0.26]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.brushedChrome}>
              <cylinderGeometry args={[1.28, 1.28, 0.34, 64]} />
            </mesh>
            {knurlAngles.map((angle, idx) => (
              <mesh
                key={`focus-knurl-${idx}`}
                position={[Math.cos(angle) * 1.29, Math.sin(angle) * 1.29, 0]}
                rotation={[0, 0, angle]}
                material={materials.matteAnodized}
              >
                <boxGeometry args={[0.035, 0.03, 0.3]} />
              </mesh>
            ))}
          </group>

          {/* Front Matte-Black Hood / Bezel */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.62]} material={materials.matteAnodized}>
            <cylinderGeometry args={[1.34, 1.26, 0.42, 64, 1, true]} />
          </mesh>
          {/* Brushed Chrome Front Filter Rim */}
          <mesh position={[0, 0, 0.83]} material={materials.brushedChrome}>
            <torusGeometry args={[1.31, 0.032, 20, 72]} />
          </mesh>

          {/* Inner Dark Baffle Rings */}
          <mesh position={[0, 0, 0.65]} material={materials.deepBarrel}>
            <torusGeometry args={[1.16, 0.045, 16, 64]} />
          </mesh>
          <mesh position={[0, 0, 0.48]} material={materials.deepBarrel}>
            <torusGeometry args={[1.02, 0.04, 16, 64]} />
          </mesh>

          {/* 9-Blade Mechanical Iris Diaphragm */}
          <group position={[0, 0, 0.24]}>
            {bladeAngles.map((angle, idx) => (
              <mesh
                key={`blade-${idx}`}
                ref={(el) => {
                  bladesRef.current[idx] = el;
                }}
                position={[Math.cos(angle) * 0.56, Math.sin(angle) * 0.56, idx * 0.002]}
                rotation={[0, 0, angle + 0.35]}
                material={materials.bladeMat}
              >
                <boxGeometry args={[0.72, 0.34, 0.008]} />
              </mesh>
            ))}
          </group>

          {/* Inner Secondary Curved Glass Element */}
          <mesh position={[0, 0, 0.08]} scale={[1, 1, 0.22]} material={materials.innerGlass}>
            <sphereGeometry args={[0.92, 48, 32]} />
          </mesh>

          {/* Primary Front Convex Cinema Glass Element */}
          <mesh position={[0, 0, 0.52]} scale={[1, 1, 0.26]} material={materials.frontGlass}>
            <sphereGeometry args={[1.14, 64, 40]} />
          </mesh>

          {/* Subtle Optical Specular Rim Ring */}
          <mesh position={[0, 0, 0.55]} material={materials.boneMark}>
            <torusGeometry args={[1.12, 0.006, 12, 72]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
