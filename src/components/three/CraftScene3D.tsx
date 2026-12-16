"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  activeKey: string;
}

/* A library of 24 tiny primitive-built props — one per craft.
   All share the same brushed-silver material + soft spotlight, so swapping
   feels like one object morphing, not a gallery of random shapes. */

function CraftProp({ activeKey }: { activeKey: string }) {
  const groupRef = useRef<THREE.Group>(null!);

  const silver = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: new THREE.Color("#F2F2EF"),
      metalness: 0.88,
      roughness: 0.22,
      emissive: new THREE.Color("#1a1a1a"),
      emissiveIntensity: 0.1,
    }),
    []
  );
  const ink = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: new THREE.Color("#161616"),
      metalness: 0.9,
      roughness: 0.25,
    }),
    []
  );
  const wire = useMemo(
    () => new THREE.MeshBasicMaterial({
      color: new THREE.Color("#F4F6FC"),
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    }),
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.4;
    const t = state.clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(t * 1.2) * 0.12;
  });

  // ---- The 24 vignettes ----
  const render = () => {
    switch (activeKey) {
      case "story": // 01 — a looping torus knot ("the knot of story")
        return (
          <mesh material={silver}>
            <torusKnotGeometry args={[0.8, 0.18, 150, 24, 2, 3]} />
          </mesh>
        );

      case "screenplay": // 02 — stacked pages
        return (
          <group>
            {[0, 1, 2, 3, 4].map((i) => (
              <mesh key={i} material={silver} position={[i * 0.04 - 0.08, i * 0.02 - 0.04, 0]}>
                <boxGeometry args={[1.2, 1.6, 0.03]} />
              </mesh>
            ))}
          </group>
        );

      case "direction": // 03 — megaphone / cone
        return (
          <group rotation={[0, 0, Math.PI / 6]}>
            <mesh material={silver} position={[0, 0, 0]}>
              <coneGeometry args={[0.9, 1.6, 48, 1, true]} />
            </mesh>
            <mesh material={ink} position={[0, -0.9, 0]}>
              <cylinderGeometry args={[0.18, 0.18, 0.4, 32]} />
            </mesh>
          </group>
        );

      case "cinematography": // 04 — camera body + lens
        return (
          <group rotation={[0.2, 0.3, 0]}>
            <mesh material={ink} position={[0, 0, 0]}>
              <boxGeometry args={[1.1, 0.8, 0.9]} />
            </mesh>
            <mesh material={silver} position={[0, 0, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.32, 0.38, 0.6, 48]} />
            </mesh>
            <mesh material={silver} position={[0, 0.5, 0]}>
              <cylinderGeometry args={[0.18, 0.18, 0.3, 24]} />
            </mesh>
          </group>
        );

      case "production": // 05 — production-design cube with cut panel
        return (
          <group rotation={[0.3, 0.4, 0]}>
            <mesh material={silver}>
              <boxGeometry args={[1.4, 1.4, 1.4]} />
            </mesh>
            <mesh material={ink} position={[0.72, 0, 0]}>
              <boxGeometry args={[0.02, 1.0, 1.0]} />
            </mesh>
          </group>
        );

      case "art": // 06 — storyboard: overlapping frames
        return (
          <group>
            {[0, 1, 2].map((i) => (
              <mesh
                key={i}
                material={silver}
                position={[i * 0.3 - 0.3, -i * 0.15, i * 0.08]}
                rotation={[0, 0, (i - 1) * 0.08]}
              >
                <boxGeometry args={[1.1, 0.75, 0.02]} />
              </mesh>
            ))}
          </group>
        );

      case "costume": // 07 — a hanger (triangle + hook)
        return (
          <group>
            <mesh material={silver} position={[0, 0.2, 0]}>
              <torusGeometry args={[0.1, 0.03, 16, 32, Math.PI]} />
            </mesh>
            <mesh material={silver} position={[0, -0.1, 0]}>
              <boxGeometry args={[1.4, 0.04, 0.04]} />
            </mesh>
            <mesh material={silver} position={[-0.6, -0.35, 0]} rotation={[0, 0, -Math.PI / 4]}>
              <boxGeometry args={[0.7, 0.03, 0.03]} />
            </mesh>
            <mesh material={silver} position={[0.6, -0.35, 0]} rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.7, 0.03, 0.03]} />
            </mesh>
          </group>
        );

      case "makeup": // 08 — a split-face mask
        return (
          <group rotation={[0, 0.3, 0]}>
            <mesh material={silver}>
              <sphereGeometry args={[0.8, 48, 48, 0, Math.PI]} />
            </mesh>
            <mesh material={ink} rotation={[0, Math.PI, 0]}>
              <sphereGeometry args={[0.8, 48, 48, 0, Math.PI]} />
            </mesh>
          </group>
        );

      case "casting": // 09 — three heads (silhouettes)
        return (
          <group>
            {[-1, 0, 1].map((i) => (
              <mesh
                key={i}
                material={i === 0 ? silver : ink}
                position={[i * 0.6, 0, 0]}
                scale={i === 0 ? 1 : 0.8}
              >
                <sphereGeometry args={[0.35, 32, 32]} />
              </mesh>
            ))}
          </group>
        );

      case "lighting": // 10 — spotlight cone cast downward
        return (
          <group>
            <mesh material={silver} position={[0, 0.5, 0]}>
              <cylinderGeometry args={[0.22, 0.22, 0.3, 24]} />
            </mesh>
            <mesh material={silver} position={[0, 0.2, 0]}>
              <cylinderGeometry args={[0.35, 0.55, 0.3, 24]} />
            </mesh>
            <mesh material={wire} position={[0, -0.6, 0]}>
              <coneGeometry args={[0.7, 1.3, 32, 1, true]} />
            </mesh>
          </group>
        );

      case "grip": // 11 — a C-stand
        return (
          <group>
            <mesh material={silver} position={[0, 0, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 1.8, 16]} />
            </mesh>
            <mesh material={silver} position={[0.4, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.025, 0.025, 0.9, 16]} />
            </mesh>
            {[-1, 0, 1].map((i) => (
              <mesh
                key={i}
                material={silver}
                position={[Math.cos((i * Math.PI) / 1.5) * 0.4, -0.9, Math.sin((i * Math.PI) / 1.5) * 0.4]}
                rotation={[0, (i * Math.PI) / 1.5, Math.PI / 2.5]}
              >
                <cylinderGeometry args={[0.02, 0.02, 0.6, 12]} />
              </mesh>
            ))}
          </group>
        );

      case "sound": // 12 — mic capsule on stand
        return (
          <group>
            <mesh material={silver} position={[0, 0.3, 0]}>
              <sphereGeometry args={[0.28, 32, 32]} />
            </mesh>
            <mesh material={wire} position={[0, 0.3, 0]}>
              <sphereGeometry args={[0.32, 24, 24]} />
            </mesh>
            <mesh material={silver} position={[0, -0.3, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.9, 16]} />
            </mesh>
          </group>
        );

      case "score": // 13 — tuning fork (two prongs)
        return (
          <group>
            <mesh material={silver} position={[-0.18, 0.3, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 1.1, 16]} />
            </mesh>
            <mesh material={silver} position={[0.18, 0.3, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 1.1, 16]} />
            </mesh>
            <mesh material={silver} position={[0, -0.4, 0]}>
              <cylinderGeometry args={[0.07, 0.04, 0.5, 16]} />
            </mesh>
          </group>
        );

      case "editing": // 14 — film reel
        return (
          <group rotation={[Math.PI / 2, 0, 0]}>
            <mesh material={ink}>
              <cylinderGeometry args={[0.95, 0.95, 0.12, 48]} />
            </mesh>
            <mesh material={silver} position={[0, 0.07, 0]}>
              <torusGeometry args={[0.75, 0.04, 16, 64]} />
            </mesh>
            <mesh material={silver} position={[0, 0.07, 0]}>
              <torusGeometry args={[0.45, 0.04, 16, 64]} />
            </mesh>
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const r = 0.6;
              const a = (deg * Math.PI) / 180;
              return (
                <mesh key={deg} material={silver} position={[Math.cos(a) * r, 0.07, Math.sin(a) * r]}>
                  <sphereGeometry args={[0.08, 16, 16]} />
                </mesh>
              );
            })}
          </group>
        );

      case "color": // 15 — a slim ring (color wheel as greyscale)
        return (
          <group rotation={[Math.PI / 6, 0, 0]}>
            <mesh material={silver}>
              <torusGeometry args={[0.9, 0.08, 32, 96]} />
            </mesh>
            <mesh material={ink}>
              <cylinderGeometry args={[0.6, 0.6, 0.02, 48]} />
            </mesh>
          </group>
        );

      case "vfx": // 16 — wireframe icosahedron
        return (
          <mesh material={wire}>
            <icosahedronGeometry args={[0.95, 1]} />
          </mesh>
        );

      case "titles": // 17 — letter "D" built from a torus half
        return (
          <group rotation={[0, 0.3, 0]}>
            <mesh material={silver} rotation={[0, 0, -Math.PI / 2]}>
              <torusGeometry args={[0.55, 0.14, 16, 48, Math.PI]} />
            </mesh>
            <mesh material={silver} position={[0, 0, 0]}>
              <boxGeometry args={[0.1, 1.2, 0.3]} />
            </mesh>
          </group>
        );

      case "choreography": // 18 — a motion arc
        return (
          <group>
            <mesh material={silver}>
              <torusGeometry args={[0.8, 0.04, 16, 48, Math.PI]} />
            </mesh>
            <mesh material={ink} position={[-0.8, 0, 0]}>
              <sphereGeometry args={[0.1, 16, 16]} />
            </mesh>
            <mesh material={silver} position={[0.8, 0, 0]}>
              <sphereGeometry args={[0.15, 16, 16]} />
            </mesh>
          </group>
        );

      case "stunts": // 19 — crossed rigs
        return (
          <group>
            <mesh material={silver} rotation={[0, 0, Math.PI / 4]}>
              <cylinderGeometry args={[0.04, 0.04, 1.6, 16]} />
            </mesh>
            <mesh material={silver} rotation={[0, 0, -Math.PI / 4]}>
              <cylinderGeometry args={[0.04, 0.04, 1.6, 16]} />
            </mesh>
            <mesh material={ink}>
              <sphereGeometry args={[0.18, 16, 16]} />
            </mesh>
          </group>
        );

      case "dubbing": // 20 — waveform bars
        return (
          <group>
            {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
              const h = Math.abs(i) === 0 ? 1.3 : 1.3 - Math.abs(i) * 0.3;
              return (
                <mesh key={i} material={silver} position={[i * 0.2, 0, 0]}>
                  <boxGeometry args={[0.08, Math.max(h, 0.2), 0.08]} />
                </mesh>
              );
            })}
          </group>
        );

      case "props": // 21 — cluster of small cubes
        return (
          <group>
            {[[-0.4, 0, 0], [0.4, 0, 0], [0, 0.4, 0], [0, -0.4, 0], [0, 0, 0.4]].map((p, i) => (
              <mesh key={i} material={i % 2 ? ink : silver} position={p as [number, number, number]}>
                <boxGeometry args={[0.35, 0.35, 0.35]} />
              </mesh>
            ))}
          </group>
        );

      case "setdec": // 22 — a floor lamp
        return (
          <group>
            <mesh material={ink} position={[0, -0.8, 0]}>
              <cylinderGeometry args={[0.35, 0.4, 0.08, 32]} />
            </mesh>
            <mesh material={silver} position={[0, 0, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 1.6, 16]} />
            </mesh>
            <mesh material={silver} position={[0, 0.75, 0]}>
              <coneGeometry args={[0.4, 0.5, 32, 1, true]} />
            </mesh>
          </group>
        );

      case "distribution": // 23 — globe
        return (
          <group>
            <mesh material={wire}>
              <sphereGeometry args={[0.9, 20, 16]} />
            </mesh>
            <mesh material={ink}>
              <sphereGeometry args={[0.88, 32, 32]} />
            </mesh>
          </group>
        );

      case "projection": // 24 — projector beam
        return (
          <group>
            <mesh material={ink} position={[-0.6, 0, 0]}>
              <boxGeometry args={[0.6, 0.5, 0.5]} />
            </mesh>
            <mesh material={silver} position={[-0.25, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <cylinderGeometry args={[0.15, 0.15, 0.3, 24]} />
            </mesh>
            <mesh material={wire} position={[0.6, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <coneGeometry args={[0.65, 1.3, 32, 1, true]} />
            </mesh>
          </group>
        );

      default:
        // Fallback — a plain monogram sphere
        return (
          <mesh material={silver}>
            <sphereGeometry args={[0.9, 32, 32]} />
          </mesh>
        );
    }
  };

  return (
    <group ref={groupRef} scale={0.9}>
      {render()}
    </group>
  );
}

export function CraftScene3D({ activeKey }: Props) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 3.4], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
    >
      {/* Lighting — one key, one fill, one rim */}
      <ambientLight intensity={0.35} />
      <spotLight position={[3, 4, 4]} intensity={1.2} angle={0.7} penumbra={1} color="#ffffff" />
      <spotLight position={[-3, -2, 2]} intensity={0.6} angle={0.9} penumbra={1} color="#bfbfbf" />
      <pointLight position={[0, 0, 4]} intensity={0.3} color="#ffffff" />

      <CraftProp activeKey={activeKey} />
    </Canvas>
  );
}
