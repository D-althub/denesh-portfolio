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

  return (
    <Link
      ref={logoRef}
      href={isHome ? "#hero" : "/#hero"}
      onClick={(e) => onAnchor(e, "#hero")}
      aria-label="DSS — Denesh Satya Sai — Back to top"
      className="group fixed top-9 left-4 sm:left-6 z-50 inline-flex items-center mix-blend-screen transition-all duration-300 select-none"
    >
      <img
        src="/images/dss-logo-dark.png"
        alt="DSS — Denesh Satya Sai"
        draggable={false}
        className="w-[168px] sm:w-[196px] md:w-[216px] aspect-[960/380] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </Link>
  );
}
