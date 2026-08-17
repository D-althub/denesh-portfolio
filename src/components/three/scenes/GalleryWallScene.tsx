"use client";

import React, { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GalleryItem } from "@/data/portfolioData";
import { createPosterTexture } from "../ThreeUtils";

interface GalleryWallSceneProps {
  galleryItems: GalleryItem[];
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

function GalleryFrame({ item, position, index }: { item: GalleryItem; position: [number, number, number]; index: number }) {
  const meshRef = useRef<THREE.Group>(null!);
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let isMounted = true;
    createPosterTexture(item.title, item.category, item.imageUrl).then((tex) => {
      if (isMounted) setTexture(tex);
    });
    return () => {
      isMounted = false;
    };
  }, [item]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();

    const targetZ = hovered ? position[2] + 0.5 : position[2];
    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, delta * 5);

    if (hovered) {
      meshRef.current.rotation.y = Math.sin(time * 2) * 0.05;
    } else {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, 0, delta * 3);
    }
  });

  return (
    <group
      ref={meshRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Overhead Warm Spotlight */}
      <spotLight
        position={[0, 2.2, 0.8]}
        target-position={[0, 0, 0]}
        angle={0.5}
        penumbra={0.7}
        intensity={hovered ? 14 : 6}
        color="#fff0d0"
        castShadow
      />

      {/* Frame Outer Border */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.5, 1.8, 0.08]} />
        <meshStandardMaterial
          color="#0d0d0f"
          metalness={0.9}
          roughness={0.2}
          emissive={hovered ? new THREE.Color("#D4AF37") : new THREE.Color("#000000")}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </mesh>

      {/* Frame Gold Inner Bevel */}
      <mesh position={[0, 0, 0.041]}>
        <planeGeometry args={[2.42, 1.72]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* Image Canvas Surface */}
      {texture && (
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.34, 1.64]} />
          <meshStandardMaterial map={texture} roughness={0.2} />
        </mesh>
      )}
    </group>
  );
}

export function GalleryWallScene({ galleryItems, pointer }: GalleryWallSceneProps) {
  const wallGroupRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (wallGroupRef.current) {
      const targetX = -pointer.current.x * 1.5;
      const targetY = pointer.current.y * 0.8;
      wallGroupRef.current.position.x = THREE.MathUtils.lerp(wallGroupRef.current.position.x, targetX, delta * 2);
      wallGroupRef.current.position.y = THREE.MathUtils.lerp(wallGroupRef.current.position.y, targetY, delta * 2);
    }
  });

  const columns = 3;
  const items = (galleryItems || []).slice(0, 9);

  return (
    <group ref={wallGroupRef} position={[0, 0, -2]}>
      {/* Dark Exhibition Back Wall */}
      <mesh position={[0, 0, -0.2]} receiveShadow>
        <planeGeometry args={[20, 12]} />
        <meshStandardMaterial color="#08080a" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Grid of Framed Exhibition Stills */}
      {items.map((item, idx) => {
        const col = idx % columns;
        const row = Math.floor(idx / columns);
        const posX = (col - 1) * 3.2;
        const posY = (1 - row) * 2.4;
        return (
          <GalleryFrame
            key={item.id || idx}
            item={item}
            position={[posX, posY, 0]}
            index={idx}
          />
        );
      })}
    </group>
  );
}
