"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HeroSceneProps {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

const BLADE_COUNT = 9;
const KNURL_COUNT = 54;
const TICK_COUNT = 28;
const BAFFLE_Z = [0.68, 0.56, 0.44, 0.32];
const SLOT_COUNT = 6;
const SCREW_COUNT = 12;

export function HeroScene({ pointer }: HeroSceneProps) {
  const lensGroupRef = useRef<THREE.Group>(null!);
  const focusRingRef = useRef<THREE.Group>(null!);
  const irisRingRef = useRef<THREE.Group>(null!);
  const zoomBarrelRef = useRef<THREE.Group>(null!);

  // Independent internal optical groups that travel inside the barrel on scroll
  const frontOpticsRef = useRef<THREE.Group>(null!);
  const middleOpticsRef = useRef<THREE.Group>(null!);
  const rearOpticsRef = useRef<THREE.Group>(null!);
  const irisGroupRef = useRef<THREE.Group>(null!);
  const bladesRef = useRef<(THREE.Mesh | null)[]>([]);

  const outerRingRef = useRef<THREE.Mesh>(null!);
  const midRingRef = useRef<THREE.Mesh>(null!);
  const spotLightRef = useRef<THREE.SpotLight>(null!);
  const rimLightRef = useRef<THREE.PointLight>(null!);
  const starsRef = useRef<THREE.Points>(null!);

  // Track .reel scroll position smoothly via ref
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

  // Realistic anodized metal, brushed chrome, brass cam & multi-coated glass materials
  const materials = useMemo(() => {
    const matteAnodized = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#141418"),
      metalness: 0.85,
      roughness: 0.34,
    });
    const deepBarrel = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#08080A"),
      metalness: 0.72,
      roughness: 0.62,
    });
    const brushedChrome = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#F4F6FC"),
      metalness: 0.95,
      roughness: 0.16,
    });
    const gunmetal = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#363842"),
      metalness: 0.92,
      roughness: 0.24,
    });
    const neonAccent = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#8A2BE2"),
      metalness: 0.85,
      roughness: 0.22,
      emissive: new THREE.Color("#8A2BE2"),
      emissiveIntensity: 0.35,
    });
    const boneMark = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#F4F6FC"),
      metalness: 0.2,
      roughness: 0.35,
      emissive: new THREE.Color("#F4F6FC"),
      emissiveIntensity: 0.3,
    });
    const brassPin = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#C6A664"),
      metalness: 0.94,
      roughness: 0.22,
    });
    const bladeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#2A2C34"),
      metalness: 0.92,
      roughness: 0.28,
      side: THREE.DoubleSide,
    });
    const frontGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#D8C8F8"),
      metalness: 0.05,
      roughness: 0.03,
      transmission: 0.82,
      transparent: true,
      opacity: 0.78,
      ior: 1.56,
      thickness: 0.55,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      emissive: new THREE.Color("#220A3D"),
      emissiveIntensity: 0.28,
    });
    const middleGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#9B64E8"),
      metalness: 0.08,
      roughness: 0.04,
      transmission: 0.76,
      transparent: true,
      opacity: 0.8,
      ior: 1.52,
      thickness: 0.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      emissive: new THREE.Color("#2D1052"),
      emissiveIntensity: 0.42,
    });
    const rearGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#7CE0FF"),
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.7,
      transparent: true,
      opacity: 0.82,
      ior: 1.5,
      thickness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      emissive: new THREE.Color("#1A1038"),
      emissiveIntensity: 0.38,
    });

    return {
      matteAnodized,
      deepBarrel,
      brushedChrome,
      gunmetal,
      neonAccent,
      boneMark,
      brassPin,
      bladeMat,
      frontGlass,
      middleGlass,
      rearGlass,
    };
  }, []);

  // Custom curved iris-blade geometry for realistic overlapping aperture leaves
  const bladeGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.08);
    shape.quadraticCurveTo(0.45, -0.22, 0.86, 0.02);
    shape.lineTo(0.82, 0.32);
    shape.quadraticCurveTo(0.35, 0.16, 0, 0.14);
    shape.closePath();
    return new THREE.ShapeGeometry(shape, 12);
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
  const slotAngles = useMemo(
    () => Array.from({ length: SLOT_COUNT }, (_, i) => (i / SLOT_COUNT) * Math.PI * 2),
    []
  );
  const screwAngles = useMemo(
    () => Array.from({ length: SCREW_COUNT }, (_, i) => (i / SCREW_COUNT) * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const vh = Math.max(viewportHRef.current, 1);
    const scrollProgress = Math.max(0, scrollYRef.current / vh);
    const heroProgress = Math.min(scrollProgress, 2); // 0 (Scroll 1) -> 1 (Scroll 2) -> 2 (Scroll 3)
    const postHero = Math.max(0, scrollProgress - 2);

    if (lensGroupRef.current) {
      // Scroll 1 (0): Oblique 3/4 side view showing full barrel & gears
      // Scroll 2 (1): Swings toward front-right, closer, focus pulls
      // Scroll 3 (2): Deep macro close-up straight into the multi-coated internal glass
      const targetZ =
        heroProgress < 1
          ? THREE.MathUtils.lerp(-0.35, 0.65, heroProgress)
          : THREE.MathUtils.lerp(0.65, 1.58, heroProgress - 1) - postHero * 2.4;

      const targetY =
        Math.sin(t * 0.85) * 0.06 +
        (heroProgress < 1
          ? THREE.MathUtils.lerp(0.06, -0.04, heroProgress)
          : THREE.MathUtils.lerp(-0.04, 0.02, heroProgress - 1)) -
        postHero * 1.4;

      const baseRotY =
        heroProgress < 1
          ? THREE.MathUtils.lerp(-0.54, 0.22, heroProgress)
          : THREE.MathUtils.lerp(0.22, 0.0, heroProgress - 1);

      const baseRotX =
        heroProgress < 1
          ? THREE.MathUtils.lerp(0.24, -0.08, heroProgress)
          : THREE.MathUtils.lerp(-0.08, 0.03, heroProgress - 1);

      const targetRotY = baseRotY + pointer.current.x * 0.44;
      const targetRotX = baseRotX - pointer.current.y * 0.28;

      lensGroupRef.current.position.z = THREE.MathUtils.lerp(
        lensGroupRef.current.position.z,
        targetZ,
        delta * 4.5
      );
      lensGroupRef.current.position.y = THREE.MathUtils.lerp(
        lensGroupRef.current.position.y,
        targetY,
        delta * 4.5
      );
      lensGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        lensGroupRef.current.rotation.y,
        targetRotY,
        delta * 4
      );
      lensGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        lensGroupRef.current.rotation.x,
        targetRotX,
        delta * 4
      );
      lensGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        lensGroupRef.current.rotation.z,
        pointer.current.x * -0.08,
        delta * 3.5
      );
    }

    // 1. External Focus Gear Ring & Iris Ring rotate smoothly across scrolls
    if (focusRingRef.current) {
      const targetFocusRot = heroProgress * 1.65 + Math.sin(t * 0.4) * 0.04;
      focusRingRef.current.rotation.z = THREE.MathUtils.lerp(
        focusRingRef.current.rotation.z,
        targetFocusRot,
        delta * 5
      );
    }

    if (irisRingRef.current) {
      const targetIrisRot =
        heroProgress < 1
          ? THREE.MathUtils.lerp(0.0, -1.1, heroProgress)
          : THREE.MathUtils.lerp(-1.1, 0.35, heroProgress - 1);
      irisRingRef.current.rotation.z = THREE.MathUtils.lerp(
        irisRingRef.current.rotation.z,
        targetIrisRot,
        delta * 5
      );
    }

    // 2. Outer telescoping front barrel extends forward on Scroll 2 (exploded view) and seats for Scroll 3 macro
    const explodePeak = Math.sin(Math.min(heroProgress, 2) * Math.PI * 0.5); // 0 -> 1 at Scroll 2 -> 0 at Scroll 3
    if (zoomBarrelRef.current) {
      const targetExt = heroProgress * 0.18 + explodePeak * 0.38;
      zoomBarrelRef.current.position.z = THREE.MathUtils.lerp(
        zoomBarrelRef.current.position.z,
        targetExt,
        delta * 4.5
      );
    }

    // 3. INNER OPTICAL ELEMENTS MOVE INDEPENDENTLY ON SCROLL (Image 2 Exploded Optical Stack!)
    if (frontOpticsRef.current) {
      const targetFrontZ = 0.56 + explodePeak * 0.42 + heroProgress * 0.08;
      frontOpticsRef.current.position.z = THREE.MathUtils.lerp(
        frontOpticsRef.current.position.z,
        targetFrontZ,
        delta * 5
      );
    }

    if (middleOpticsRef.current) {
      const targetMidZ =
        heroProgress < 1
          ? THREE.MathUtils.lerp(0.16, 0.36, heroProgress)
          : THREE.MathUtils.lerp(0.36, 0.04, heroProgress - 1);
      middleOpticsRef.current.position.z = THREE.MathUtils.lerp(
        middleOpticsRef.current.position.z,
        targetMidZ,
        delta * 5
      );
      middleOpticsRef.current.rotation.z = THREE.MathUtils.lerp(
        middleOpticsRef.current.rotation.z,
        heroProgress * 0.9,
        delta * 4
      );
    }

    if (rearOpticsRef.current) {
      const targetRearZ = -0.18 - explodePeak * 0.38 - heroProgress * 0.08;
      rearOpticsRef.current.position.z = THREE.MathUtils.lerp(
        rearOpticsRef.current.position.z,
        targetRearZ,
        delta * 5
      );
    }

    // 4. 9-Blade Mechanical Iris Diaphragm opens/closes with T-stop across the 3 scrolls
    // Scroll 1 (24mm T1.4): wide open -> Scroll 2 (50mm T4.0): stopped down -> Scroll 3 (85mm T1.2): wide open
    const apertureStop =
      heroProgress < 1
        ? THREE.MathUtils.lerp(0.18, 0.78, heroProgress)
        : THREE.MathUtils.lerp(0.78, 0.12, heroProgress - 1);
    const bladeSwing = apertureStop + Math.sin(t * 1.1) * 0.025;

    if (irisGroupRef.current) {
      irisGroupRef.current.position.z = THREE.MathUtils.lerp(
        irisGroupRef.current.position.z,
        0.26 + heroProgress * 0.04,
        delta * 5
      );
    }

    bladesRef.current.forEach((blade, i) => {
      if (!blade) return;
      const baseAngle = (i / BLADE_COUNT) * Math.PI * 2;
      blade.rotation.z = THREE.MathUtils.lerp(
        blade.rotation.z,
        baseAngle + bladeSwing,
        delta * 6
      );
    });

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.12 + heroProgress * 0.55;
      outerRingRef.current.rotation.x = Math.sin(t * 0.4) * 0.08;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.z = -t * 0.09 - heroProgress * 0.35;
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
      {/* Studio key light + Neon Purple rim & optical coating lights */}
      <spotLight
        ref={spotLightRef}
        position={[3.5, 5, 6]}
        angle={0.55}
        penumbra={0.85}
        intensity={36}
        color="#F4F6FC"
        castShadow
      />
      <spotLight
        position={[-5, -3, 4]}
        angle={0.75}
        penumbra={1}
        intensity={26}
        color="#8A2BE2"
      />
      <pointLight ref={rimLightRef} position={[-3.5, 2.5, -1.5]} intensity={18} color="#F4F6FC" />
      <pointLight position={[2.5, -2, 3.5]} intensity={12} color="#8A2BE2" />
      <pointLight position={[0, 0, 2.2]} intensity={3.5} color="#D8C8F8" />

      {/* Cinema dust / starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color="#F4F6FC"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Orbital framing rings around the lens */}
      <mesh ref={outerRingRef} position={[0, 0, -0.8]}>
        <torusGeometry args={[2.65, 0.012, 16, 120]} />
        <primitive object={materials.neonAccent} attach="material" />
      </mesh>
      <mesh ref={midRingRef} position={[0, 0, -1.0]} rotation={[Math.PI / 7, 0, 0]}>
        <torusGeometry args={[3.1, 0.008, 16, 120]} />
        <primitive object={materials.brushedChrome} attach="material" />
      </mesh>

      {/* ============================================================
          3D REALISTIC CINEMA PRIME LENS WITH MOVING INTERNAL OPTICS
          ============================================================ */}
      <group ref={lensGroupRef} scale={0.94}>
        {/* PL Stainless Mount & Rear Housing */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -1.05]} material={materials.brushedChrome}>
          <cylinderGeometry args={[1.02, 0.96, 0.24, 64]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.62]} material={materials.matteAnodized}>
          <cylinderGeometry args={[1.18, 1.1, 0.72, 64]} />
        </mesh>

        {/* Stationary Witness Mark */}
        <mesh position={[0, 1.25, -0.02]} material={materials.neonAccent}>
          <boxGeometry args={[0.025, 0.06, 0.12]} />
        </mesh>

        {/* T-Stop Iris Control Ring with 0.8 MOD follow-focus teeth */}
        <group ref={irisRingRef} position={[0, 0, -0.26]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.gunmetal}>
            <cylinderGeometry args={[1.24, 1.24, 0.24, 64]} />
          </mesh>
          {knurlAngles.map((angle, idx) => (
            <mesh
              key={`iris-knurl-${idx}`}
              position={[Math.cos(angle) * 1.248, Math.sin(angle) * 1.248, 0]}
              rotation={[0, 0, angle]}
              material={materials.brushedChrome}
            >
              <boxGeometry args={[0.028, 0.022, 0.2]} />
            </mesh>
          ))}
        </group>

        {/* Engraved Distance Scale Ring */}
        <group position={[0, 0, -0.02]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.matteAnodized}>
            <cylinderGeometry args={[1.22, 1.22, 0.2, 64]} />
          </mesh>
          {tickAngles.map((angle, idx) => (
            <mesh
              key={`tick-${idx}`}
              position={[Math.cos(angle) * 1.228, Math.sin(angle) * 1.228, 0]}
              rotation={[0, 0, angle]}
              material={idx % 7 === 0 ? materials.neonAccent : materials.boneMark}
            >
              <boxGeometry args={[0.012, idx % 3 === 0 ? 0.048 : 0.022, 0.08]} />
            </mesh>
          ))}
        </group>

        {/* Internal Rear Condenser Doublet Glass Group (Image 2 rear stack) */}
        <group ref={rearOpticsRef} position={[0, 0, -0.18]}>
          <mesh position={[0, 0, 0]} material={materials.gunmetal}>
            <torusGeometry args={[0.84, 0.045, 16, 64]} />
          </mesh>
          <mesh position={[0, 0, -0.05]} material={materials.brassPin}>
            <torusGeometry args={[0.82, 0.015, 12, 64]} />
          </mesh>
          <mesh position={[0, 0, 0.04]} scale={[1, 1, 0.18]} material={materials.rearGlass}>
            <sphereGeometry args={[0.8, 48, 32]} />
          </mesh>
          <mesh position={[0, 0, -0.08]} scale={[1, 1, 0.16]} material={materials.middleGlass}>
            <sphereGeometry args={[0.76, 48, 32]} />
          </mesh>
        </group>

        {/* Extending Telescoping Front Barrel + Focus Gear + Internal Moving Optics */}
        <group ref={zoomBarrelRef} position={[0, 0, 0]}>
          {/* Focus Gear Ring */}
          <group ref={focusRingRef} position={[0, 0, 0.26]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.brushedChrome}>
              <cylinderGeometry args={[1.28, 1.28, 0.34, 64]} />
            </mesh>
            {knurlAngles.map((angle, idx) => (
              <mesh
                key={`focus-knurl-${idx}`}
                position={[Math.cos(angle) * 1.292, Math.sin(angle) * 1.292, 0]}
                rotation={[0, 0, angle]}
                material={materials.matteAnodized}
              >
                <boxGeometry args={[0.032, 0.026, 0.3]} />
              </mesh>
            ))}
          </group>

          {/* Front Matte-Black Hood / Bezel */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.64]} material={materials.matteAnodized}>
            <cylinderGeometry args={[1.35, 1.26, 0.46, 64, 1, true]} />
          </mesh>
          {/* Brushed Chrome Front Filter Rim */}
          <mesh position={[0, 0, 0.87]} material={materials.brushedChrome}>
            <torusGeometry args={[1.32, 0.03, 20, 72]} />
          </mesh>

          {/* Concentric Internal Anti-Reflective Baffles */}
          {BAFFLE_Z.map((bz, idx) => (
            <mesh key={`baffle-${idx}`} position={[0, 0, bz]} material={materials.deepBarrel}>
              <torusGeometry args={[1.18 - idx * 0.055, 0.038, 14, 64]} />
            </mesh>
          ))}

          {/* 3 Internal Helical Cam Guide Rails (visible inside barrel) */}
          {[0, 1, 2].map((i) => {
            const a = (i / 3) * Math.PI * 2;
            return (
              <mesh
                key={`rail-${i}`}
                position={[Math.cos(a) * 1.02, Math.sin(a) * 1.02, 0.35]}
                material={materials.gunmetal}
              >
                <boxGeometry args={[0.04, 0.04, 0.55]} />
              </mesh>
            );
          })}

          {/* Internal Floating Middle Focus Triplet + Brass Helical Sleeve (Image 2) */}
          <group ref={middleOpticsRef} position={[0, 0, 0.18]}>
            <mesh material={materials.brushedChrome}>
              <torusGeometry args={[0.94, 0.035, 16, 64]} />
            </mesh>
            <mesh position={[0, 0, -0.06]} material={materials.brassPin}>
              <torusGeometry args={[0.92, 0.018, 12, 64]} />
            </mesh>
            {[0, 1, 2].map((i) => {
              const a = (i / 3) * Math.PI * 2;
              return (
                <mesh
                  key={`cam-pin-${i}`}
                  position={[Math.cos(a) * 0.96, Math.sin(a) * 0.96, 0]}
                  material={materials.neonAccent}
                >
                  <sphereGeometry args={[0.028, 12, 12]} />
                </mesh>
              );
            })}
            {/* 3-element stacked glass triplet */}
            <mesh position={[0, 0, 0.06]} scale={[1, 1, 0.18]} material={materials.middleGlass}>
              <sphereGeometry args={[0.9, 48, 32]} />
            </mesh>
            <mesh position={[0, 0, 0]} scale={[1, 1, 0.14]} material={materials.frontGlass}>
              <sphereGeometry args={[0.84, 48, 32]} />
            </mesh>
            <mesh position={[0, 0, -0.07]} scale={[1, 1, 0.18]} material={materials.rearGlass}>
              <sphereGeometry args={[0.86, 48, 32]} />
            </mesh>
          </group>

          {/* 9-Blade Mechanical Iris Diaphragm + Slotted Actuator Plate (Image 1) */}
          <group ref={irisGroupRef} position={[0, 0, 0.26]}>
            {/* Outer machined actuator ring */}
            <mesh material={materials.gunmetal}>
              <ringGeometry args={[0.74, 1.08, 64]} />
            </mesh>
            <mesh position={[0, 0, -0.005]} material={materials.brassPin}>
              <torusGeometry args={[0.98, 0.012, 12, 64]} />
            </mesh>
            {/* 6 radial oval cam slots */}
            {slotAngles.map((angle, idx) => (
              <mesh
                key={`slot-${idx}`}
                position={[Math.cos(angle) * 0.91, Math.sin(angle) * 0.91, 0.004]}
                rotation={[0, 0, angle + Math.PI / 2]}
                material={materials.deepBarrel}
              >
                <capsuleGeometry args={[0.032, 0.11, 4, 8]} />
              </mesh>
            ))}
            {/* 12 perimeter flange micro screws */}
            {screwAngles.map((angle, idx) => (
              <mesh
                key={`screw-${idx}`}
                position={[Math.cos(angle) * 1.03, Math.sin(angle) * 1.03, 0.006]}
                material={materials.brushedChrome}
              >
                <circleGeometry args={[0.018, 12]} />
              </mesh>
            ))}
            {/* 9 brass pivot pins + curved overlapping iris blades */}
            {bladeAngles.map((angle, idx) => (
              <React.Fragment key={`blade-wrap-${idx}`}>
                <mesh
                  position={[Math.cos(angle) * 0.76, Math.sin(angle) * 0.76, 0.008]}
                  material={materials.brassPin}
                >
                  <circleGeometry args={[0.022, 12]} />
                </mesh>
                <mesh
                  ref={(el) => {
                    bladesRef.current[idx] = el;
                  }}
                  geometry={bladeGeometry}
                  position={[Math.cos(angle) * 0.72, Math.sin(angle) * 0.72, idx * 0.002]}
                  rotation={[0, 0, angle + 0.18]}
                  material={materials.bladeMat}
                />
              </React.Fragment>
            ))}
          </group>

          {/* Primary Front Convex Meniscus Doublet + Retaining Collar */}
          <group ref={frontOpticsRef} position={[0, 0, 0.56]}>
            <mesh material={materials.gunmetal}>
              <torusGeometry args={[1.13, 0.032, 16, 72]} />
            </mesh>
            <mesh position={[0, 0, 0.03]} scale={[1, 1, 0.24]} material={materials.frontGlass}>
              <sphereGeometry args={[1.12, 64, 40]} />
            </mesh>
            <mesh position={[0, 0, -0.05]} scale={[1, 1, 0.18]} material={materials.middleGlass}>
              <sphereGeometry args={[1.04, 48, 32]} />
            </mesh>
            <mesh position={[0, 0, 0.05]} material={materials.neonAccent}>
              <torusGeometry args={[1.11, 0.007, 12, 72]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
