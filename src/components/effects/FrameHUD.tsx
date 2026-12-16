"use client";

import React, { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero",       title: "Title Card · 24mm" },
  { id: "hero-lens",  title: "Focus Pull · 50mm" },
  { id: "hero-enter", title: "Rack Focus · 85mm" },
  { id: "statement",  title: "Statement" },
  { id: "crafts",     title: "The Index · 24 Crafts" },
  { id: "gallery",    title: "Film Archive · 3D" },
  { id: "philosophy", title: "Philosophy" },
  { id: "about",      title: "About the Filmmaker" },
  { id: "contact",    title: "Elsewhere" },
  { id: "credits",    title: "Credits" },
];

const TOTAL = SECTIONS.length.toString().padStart(2, "0");

export function FrameHUD() {
  const [active, setActive] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [frame, setFrame] = useState(0);

  // Live frame tick (24 fps)
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let f = 0;
    const tick = (now: number) => {
      if (now - last >= 1000 / 24) {
        f = (f + 1) % 24;
        setFrame(f);
        last = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Track which section is in view inside the .reel container
  useEffect(() => {
    const reel = document.querySelector(".reel") as HTMLElement | null;
    if (!reel) return;

    // Honor an initial URL hash (e.g. /#slate) once the reel is mounted
    const initialHash = window.location.hash;
    if (initialHash) {
      const el = document.getElementById(initialHash.replace("#", ""));
      if (el) {
        const parentTop = reel.getBoundingClientRect().top;
        const top = el.getBoundingClientRect().top - parentTop + reel.scrollTop;
        reel.scrollTo({ top, behavior: "auto" });
      }
    }

    const onScroll = () => {
      const maxScroll = reel.scrollHeight - reel.clientHeight;
      const pct = maxScroll > 0 ? reel.scrollTop / maxScroll : 0;
      setScrollPct(pct);

      const mid = reel.scrollTop + reel.clientHeight / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      SECTIONS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        const parentTop = reel.getBoundingClientRect().top;
        const elTop = el.getBoundingClientRect().top - parentTop + reel.scrollTop;
        const elCenter = elTop + el.clientHeight / 2;
        const d = Math.abs(elCenter - mid);
        if (d < bestDist) { bestDist = d; bestIdx = i; }
      });
      setActive(bestIdx);

      // Sync hash without jumping
      const next = `#${SECTIONS[bestIdx].id}`;
      if (window.location.hash !== next) {
        history.replaceState(null, "", next);
      }
    };
    onScroll();
    reel.addEventListener("scroll", onScroll, { passive: true });
    return () => reel.removeEventListener("scroll", onScroll);
  }, []);

  const idx = (active + 1).toString().padStart(2, "0");
  const title = SECTIONS[active]?.title ?? "";

  return (
    <>
      {/* Top-left — frame number + fps */}
      <div className="hud hud-tl hidden sm:flex items-center gap-4">
        <span>Frame {frame.toString().padStart(2, "0")} / 24</span>
        <span className="text-silver/60">·</span>
        <span>24 FPS</span>
      </div>

      {/* Top-right — section index */}
      <div className="hud hud-tr hidden sm:flex items-center gap-2">
        <span className="text-bone/80">{idx}</span>
        <span className="text-silver/60">/</span>
        <span className="text-silver/80">{TOTAL}</span>
        <span className="hidden md:inline text-silver/60 ml-3 truncate max-w-[220px]">
          — {title}
        </span>
      </div>

      {/* Bottom-left — rolling REEL label */}
      <div className="hud hud-bl hidden sm:flex items-center gap-3">
        <span className="h-1.5 w-1.5 rounded-full bg-[#8A2BE2] animate-pulse-dot shadow-[0_0_8px_#8A2BE2]" />
        <span>Reel N° 01 · MMXXV</span>
      </div>

      {/* Bottom-right — scroll progress bar */}
      <div className="hud hud-br hidden sm:flex flex-col items-end gap-2">
        <span>{Math.round(scrollPct * 100).toString().padStart(3, "0")}%</span>
        <div className="h-[2px] w-32 bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#8A2BE2] shadow-[0_0_10px_#8A2BE2] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollPct * 100}%` }}
          />
        </div>
      </div>
    </>
  );
}
