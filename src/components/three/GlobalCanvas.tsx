"use client";

import React, { useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { usePortfolio } from "@/context/PortfolioContext";
import { isWebGLAvailable } from "./ThreeUtils";
import { HeroScene } from "./scenes/HeroScene";
import { ProjectsScene } from "./scenes/ProjectsScene";
import { ProjectDetailScene } from "./scenes/ProjectDetailScene";
import { GalleryWallScene } from "./scenes/GalleryWallScene";
import { WorkspaceScene } from "./scenes/WorkspaceScene";
import { CinemaRoomScene } from "./scenes/CinemaRoomScene";
import { ContactScene } from "./scenes/ContactScene";

function DustParticles() {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 160;

  const [positions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return [pos];
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02;
      pointsRef.current.rotation.x += delta * 0.008;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#FFFFFF"
        transparent
        opacity={0.28}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function SceneController({ pathname, pointer }: { pathname: string; pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const { camera } = useThree();
  const { data } = usePortfolio();
  const projects = data.projects || [];
  const gallery = data.gallery || [];

  // GSAP Smooth Route Camera Transitions
  useEffect(() => {
    let targetPos = [0, 0, 5];
    let targetRot = [0, 0, 0];

    if (pathname === "/") {
      targetPos = [0, 0, 5];
    } else if (pathname === "/projects" || pathname.startsWith("/projects")) {
      targetPos = [0, 0, 6.5];
    } else if (pathname === "/gallery") {
      targetPos = [0, 0, 5.5];
    } else if (pathname === "/about") {
      targetPos = [0, 0.2, 5];
    } else if (pathname === "/showreel") {
      targetPos = [0, 0, 5.2];
    } else if (pathname === "/contact") {
      targetPos = [0, 0, 4.8];
    } else if (pathname.startsWith("/dss-admin")) {
      targetPos = [0, 0, 10];
    }

    gsap.to(camera.position, {
      x: targetPos[0],
      y: targetPos[1],
      z: targetPos[2],
      duration: 1.2,
      ease: "power2.inOut",
    });

    gsap.to(camera.rotation, {
      x: targetRot[0],
      y: targetRot[1],
      z: targetRot[2],
      duration: 1.2,
      ease: "power2.inOut",
    });
  }, [pathname, camera]);

  const renderActiveScene = () => {
    if (pathname === "/") {
      return <HeroScene pointer={pointer} />;
    } else if (pathname === "/projects") {
      return <ProjectsScene projects={projects} pointer={pointer} />;
    } else if (pathname.startsWith("/projects/")) {
      return <ProjectDetailScene pointer={pointer} />;
    } else if (pathname === "/gallery") {
      return <GalleryWallScene galleryItems={gallery} pointer={pointer} />;
    } else if (pathname === "/about") {
      return <WorkspaceScene pointer={pointer} />;
    } else if (pathname === "/showreel") {
      return <CinemaRoomScene pointer={pointer} />;
    } else if (pathname === "/contact") {
      return <ContactScene pointer={pointer} />;
    }
    return <HeroScene pointer={pointer} />;
  };

  return (
    <>
      <DustParticles />
      {renderActiveScene()}
    </>
  );
}

export function GlobalCanvas() {
  const pathname = usePathname();
  const [webglSupported, setWebglSupported] = useState(true);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());

    const handleMouseMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Hide or disable on admin page if preferred
  const isAdmin = pathname?.startsWith("/dss-admin");

  if (!webglSupported || isAdmin) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0A0A0A]"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 55 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#0A0A0A", 4, 18]} />
        <ambientLight intensity={0.45} />
        <SceneController pathname={pathname} pointer={pointer} />
      </Canvas>
    </div>
  );
}
