"use client";

import * as THREE from "three";

/**
 * Checks whether WebGL is supported in the current browser environment.
 */
export function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch (e) {
    return false;
  }
}

/**
 * Creates a custom 3D DSS Monogram shape path for Extrusion.
 */
export function createDSSMonogramShape(): THREE.Shape {
  const shape = new THREE.Shape();
  
  // Outer shield / emblem geometry
  const width = 2.4;
  const height = 3.0;
  const radius = 0.4;
  
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y + height);
  shape.lineTo(x + width - radius, y + height);
  shape.quadraticCurveTo(x + width, y + height, x + width, y + height - radius);
  shape.lineTo(x + width, y + radius);
  shape.quadraticCurveTo(x + width, y, x + width - radius, y);
  shape.lineTo(x + radius, y);
  shape.quadraticCurveTo(x, y, x, y + radius);
  shape.lineTo(x, y + height - radius);
  shape.quadraticCurveTo(x, y + height, x + radius, y + height);

  return shape;
}

/**
 * Generates a dynamic high-resolution CanvasTexture for 3D Movie Posters
 * with fallback fallback poster title, metallic border, and dark gradient background.
 */
export function createPosterTexture(
  title: string,
  genre: string,
  imageUrl?: string
): Promise<THREE.CanvasTexture> {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1536;
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      const tex = new THREE.CanvasTexture(canvas);
      resolve(tex);
      return;
    }

    // Background Gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "#18181b");
    gradient.addColorStop(0.5, "#09090b");
    gradient.addColorStop(1, "#040405");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const drawPosterText = () => {
      // Golden Accent Frame Border
      ctx.strokeStyle = "#8A2BE2";
      ctx.lineWidth = 12;
      ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

      ctx.strokeStyle = "rgba(138, 43, 226, 0.3)";
      ctx.lineWidth = 2;
      ctx.strokeRect(45, 45, canvas.width - 90, canvas.height - 90);

      // Studio Header
      ctx.fillStyle = "#8A2BE2";
      ctx.font = "bold 24px monospace";
      ctx.textAlign = "center";
      ctx.letterSpacing = "6px";
      ctx.fillText("DSS PRODUCTIONS // AUTEUR CANON", canvas.width / 2, 110);

      // Genre Tag
      ctx.fillStyle = "#a1a1aa";
      ctx.font = "20px monospace";
      ctx.fillText(`— ${genre.toUpperCase()} —`, canvas.width / 2, canvas.height - 180);

      // Main Title
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 64px Georgia, serif";
      ctx.fillText(title.toUpperCase(), canvas.width / 2, canvas.height - 100);

      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      resolve(texture);
    };

    if (imageUrl && typeof window !== "undefined") {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        // Draw image cover
        const aspect = img.width / img.height;
        const targetAspect = canvas.width / canvas.height;
        let nw = canvas.width;
        let nh = canvas.height;
        let nx = 0;
        let ny = 0;

        if (aspect > targetAspect) {
          nw = canvas.height * aspect;
          nx = (canvas.width - nw) / 2;
        } else {
          nh = canvas.width / aspect;
          ny = (canvas.height - nh) / 2;
        }

        ctx.drawImage(img, nx, ny, nw, nh);

        // Dark Vignette overlay
        const vig = ctx.createRadialGradient(
          canvas.width / 2,
          canvas.height / 2,
          canvas.width * 0.3,
          canvas.width / 2,
          canvas.height / 2,
          canvas.width * 0.8
        );
        vig.addColorStop(0, "rgba(0,0,0,0.1)");
        vig.addColorStop(1, "rgba(9,9,9,0.85)");
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        drawPosterText();
      };
      img.onerror = () => {
        drawPosterText();
      };
      img.src = imageUrl;
    } else {
      drawPosterText();
    }
  });
}
