"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

function smoothScrollTo(hash: string) {
  const reel = document.querySelector(".reel") as HTMLElement | null;
  const id = hash.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;
  if (reel) {
    const parentTop = reel.getBoundingClientRect().top;
    const top = el.getBoundingClientRect().top - parentTop + reel.scrollTop;
    reel.scrollTo({ top, behavior: "smooth" });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function isLightColor(rgb: string): boolean {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!match) return false;
  const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
  if (alpha < 0.2) return false;
  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);
  return 0.299 * r + 0.587 * g + 0.114 * b > 140;
}

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const logoRef = useRef<HTMLAnchorElement>(null);
  const [onLightBg, setOnLightBg] = useState(false);

  const onAnchor = (e: React.MouseEvent, hash: string) => {
    if (isHome) {
      e.preventDefault();
      smoothScrollTo(hash);
    }
  };

  // Detect whether the section/page behind the logo has a light (paper) or dark (ink) background
  useEffect(() => {
    let raf = 0;

    const detectBackground = () => {
      const el = logoRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = Math.min(window.innerWidth - 1, Math.max(0, rect.left + rect.width / 2));
      const y = Math.min(window.innerHeight - 1, Math.max(0, rect.top + rect.height / 2));

      const stack = document.elementsFromPoint(x, y);
      let light = false;

      for (const node of stack) {
        if (el.contains(node) || node === el) continue;
        if (node.classList?.contains("frame-paper")) {
          light = true;
          break;
        }
        if (node.classList?.contains("frame-ink")) {
          light = false;
          break;
        }
        const bg = window.getComputedStyle(node).backgroundColor;
        if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
          light = isLightColor(bg);
          break;
        }
      }

      setOnLightBg(light);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(detectBackground);
    };

    detectBackground();
    const timer = setTimeout(detectBackground, 150);

    const reel = document.querySelector(".reel") as HTMLElement | null;
    (reel ?? window).addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      (reel ?? window).removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Hidden admin shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey || e.altKey || e.metaKey) &&
        e.shiftKey &&
        (e.key === "L" || e.key === "l" || e.key === "V" || e.key === "v")
      ) {
        e.preventDefault();
        router.push("/dss-admin");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  const strokeColor = onLightBg ? "#0A0A0A" : "#FAFAF7";

  return (
    <Link
      ref={logoRef}
      href={isHome ? "#hero" : "/#hero"}
      onClick={(e) => onAnchor(e, "#hero")}
      aria-label="Denesh Satya Sai — Back to top"
      className={`group fixed top-1/2 -translate-y-1/2 left-3.5 sm:left-5 z-50 inline-flex flex-col items-center gap-3 px-2 py-3.5 border transition-all duration-300 select-none ${
        onLightBg
          ? "text-ink border-ink/25 bg-paper/75 hover:border-ink/60"
          : "text-bone border-bone/25 bg-ink/65 hover:border-bone/60"
      } backdrop-blur-md`}
    >
      {/* Top Micro Label (Image 3 framed vertical badge nod) */}
      <span className="font-mono text-[7px] uppercase tracking-[0.38em] opacity-65">
        DSS
      </span>

      {/* Vertical Editorial Serif Wordmark (Bodoni Moda, rotated bottom-to-top) */}
      <span
        className="whitespace-nowrap uppercase text-base sm:text-lg md:text-xl tracking-[0.2em] leading-none transition-all duration-300 group-hover:tracking-[0.23em]"
        style={{
          fontFamily: "var(--font-logo), var(--font-display), Georgia, serif",
          writingMode: "vertical-rl",
          transform: "rotate(180deg)",
        }}
      >
        <span className="font-semibold">Denesh</span>{" "}
        <span className="italic font-normal lowercase tracking-[0.12em] opacity-85">
          Satya
        </span>{" "}
        <span className="font-semibold">Sai</span>
      </span>

      {/* 3-Line Parallel Architectural Divider (Image 1 nod) */}
      <div className="flex items-end gap-[2.5px] h-4">
        <span
          className={`w-[1px] h-2 transition-all duration-300 group-hover:h-3 ${
            onLightBg ? "bg-ink/45" : "bg-bone/45"
          }`}
        />
        <span
          className={`w-[1px] h-3 transition-all duration-300 group-hover:h-4 ${
            onLightBg ? "bg-ink/70" : "bg-bone/70"
          }`}
        />
        <span
          className={`w-[1px] h-4 transition-all duration-300 ${
            onLightBg ? "bg-ink" : "bg-bone"
          }`}
        />
      </div>

      {/* Bespoke Trisulam Crest:
          - 3 parallel vertical lines (Image 1)
          - Botanical laurel/olive sprig (Image 2)
          - Framed vertical proportions (Image 3)
          - Hidden "3" woven into the lower shaft */}
      <svg
        width="34"
        height="44"
        viewBox="0 0 44 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
      >
        {/* 3 parallel vertical architectural lines forming the central Trisulam shaft */}
        <line x1="20" y1="12" x2="20" y2="49" stroke={strokeColor} strokeOpacity="0.55" strokeWidth="1" className="transition-colors duration-300" />
        <line x1="22" y1="7" x2="22" y2="51" stroke={strokeColor} strokeWidth="1.35" className="transition-colors duration-300" />
        <line x1="24" y1="12" x2="24" y2="49" stroke={strokeColor} strokeOpacity="0.55" strokeWidth="1" className="transition-colors duration-300" />

        {/* Center spearhead */}
        <path
          d="M22 2 L24.5 9.5 L22 11.5 L19.5 9.5 Z"
          fill={strokeColor}
          className="transition-colors duration-300"
        />

        {/* Outer curved Trisulam prongs */}
        <path
          d="M10.5 11 C10 21 14 26.5 22 27.5 C30 26.5 34 21 33.5 11"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="round"
          className="transition-colors duration-300"
        />
        <path d="M10.5 11 L8.8 15 M10.5 11 L12.6 14.5" stroke={strokeColor} strokeWidth="1.25" strokeLinecap="round" />
        <path d="M33.5 11 L31.4 14.5 M33.5 11 L35.2 15" stroke={strokeColor} strokeWidth="1.25" strokeLinecap="round" />

        {/* Delicate botanical leaf sprig interwoven along the Trisulam stem (Image 2) */}
        <path
          d="M15.5 38 C17.5 35 20.5 32.5 26.5 29"
          stroke={strokeColor}
          strokeOpacity="0.8"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <ellipse cx="18.2" cy="34.2" rx="2.3" ry="1.05" transform="rotate(-38 18.2 34.2)" stroke={strokeColor} strokeOpacity="0.8" strokeWidth="0.9" />
        <ellipse cx="21.5" cy="35.6" rx="2.3" ry="1.05" transform="rotate(24 21.5 35.6)" stroke={strokeColor} strokeOpacity="0.8" strokeWidth="0.9" />
        <ellipse cx="24.2" cy="31.3" rx="2.1" ry="0.95" transform="rotate(-30 24.2 31.3)" stroke={strokeColor} strokeOpacity="0.8" strokeWidth="0.9" />

        {/* Hidden "3" sculpted subtly beside the lower shaft */}
        <path
          d="M27.2 41.2 C29.1 40.9 30.2 41.9 29.8 43.2 C29.4 44.1 28.2 44.5 27.3 44.6 C28.7 44.8 30.0 45.5 29.7 46.9 C29.4 48.2 27.6 48.4 26.5 47.7"
          stroke={strokeColor}
          strokeOpacity="0.55"
          strokeWidth="1.15"
          strokeLinecap="round"
          className="transition-all duration-300 group-hover:stroke-opacity-100"
        />
      </svg>

      {/* Bottom 03 Micro Stamp */}
      <span className="font-mono text-[7px] uppercase tracking-[0.35em] opacity-55 group-hover:opacity-95 transition-opacity">
        03
      </span>
    </Link>
  );
}
