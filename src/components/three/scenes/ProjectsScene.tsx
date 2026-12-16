"use client";

import React, { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Project } from "@/data/portfolioData";
import { createPosterTexture } from "../ThreeUtils";
import { useRouter } from "next/navigation";
import { getProjectRoute } from "@/utils/projectRoutes";

interface ProjectsSceneProps {
  projects: Project[];
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  onSelectProject?: (route: string) => void;
}

interface SinglePosterProps {
  project: Project;
  index: number;
  total: number;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  onSelect: (route: string, pos: THREE.Vector3) => void;
}

function Single3DPoster({ project, index, total, pointer, onSelect }: SinglePosterProps) {
  const meshRef = useRef<THREE.Group>(null!);
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);
  const [hovered, setHovered] = useState(false);

  // Position posters in a cinematic floating curve
  const radius = 6.5;
  const angleStep = (Math.PI * 0.75) / Math.max(total - 1, 1);
  const startAngle = -(Math.PI * 0.75) / 2;
  const currentAngle = startAngle + index * angleStep;

  const initialPos = new THREE.Vector3(
    Math.sin(currentAngle) * radius,
    Math.sin(index * 1.5) * 0.4,
    -Math.cos(currentAngle) * 2 + 1.2
  );

  const initialRotY = -currentAngle * 0.65;

  useEffect(() => {
    let isMounted = true;
    createPosterTexture(
      project.title,
      project.genre,
      project.posterUrl || project.heroBannerUrl || "/images/untold-stories.jpg"
    ).then((tex) => {
      if (isMounted) setTexture(tex);
    });
    return () => {
      isMounted = false;
    };
  }, [project]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();

    // Base floating motion
    const floatY = initialPos.y + Math.sin(time * 1.5 + index) * 0.12;

    if (hovered) {
      // Hover state: lift, rotate towards cursor, bring forward
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, floatY + 0.35, delta * 6);
      meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, initialPos.z + 0.8, delta * 6);

      const targetRotX = -pointer.current.y * 0.25;
      const targetRotY = initialRotY + pointer.current.x * 0.35;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotX, delta * 6);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY, delta * 6);
    } else {
      // Normal idle state
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, floatY, delta * 3);
      meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, initialPos.z, delta * 3);

      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, 0, delta * 3);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, initialRotY, delta * 3);
    }
  });

  const route = getProjectRoute(project.id);

  return (
    <group
      ref={meshRef}
      position={[initialPos.x, initialPos.y, initialPos.z]}
      rotation={[0, initialRotY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        const worldPos = new THREE.Vector3();
        meshRef.current.getWorldPosition(worldPos);
        onSelect(route, worldPos);
      }}
    >
      {/* Poster Slab Geometry */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.2, 3.3, 0.08]} />
        <meshStandardMaterial
          color="#0c0c0e"
          metalness={0.8}
          roughness={0.2}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Front Poster Texture Surface */}
      {texture && (
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.14, 3.24]} />
          <meshStandardMaterial
            map={texture}
            metalness={0.1}
            roughness={0.3}
            emissive={hovered ? new THREE.Color("#8A2BE2") : new THREE.Color("#000000")}
            emissiveIntensity={hovered ? 0.35 : 0}
          />
        </mesh>
      )}

      {/* Hover Gold Glow Border Frame */}
      {hovered && (
        <mesh position={[0, 0, 0.01]}>
          <boxGeometry args={[2.28, 3.38, 0.06]} />
          <meshBasicMaterial color="#8A2BE2" wireframe />
        </mesh>
      )}
    </group>
  );
}

export function ProjectsScene({ projects, pointer, onSelectProject }: ProjectsSceneProps) {
  const router = useRouter();

  const handleSelect = (route: string) => {
    if (onSelectProject) {
      onSelectProject(route);
    } else {
      router.push(route);
    }
  };

  return (
    <group position={[0, 0, 0]}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={2.5} color="#fff8e7" castShadow />
      <pointLight position={[-4, 2, -2]} intensity={5} color="#8A2BE2" />

      {projects.map((proj, idx) => (
        <Single3DPoster
          key={proj.id}
          project={proj}
          index={idx}
          total={projects.length}
          pointer={pointer}
          onSelect={handleSelect}
        />
      ))}
    </group>
  );
}
