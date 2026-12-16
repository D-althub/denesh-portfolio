"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* A garcy-style preloader. Shows once per session, then fades.
   No video asset required — the whole show is CSS + JS. */

const INTENTS = [
  "Framing the aperture",
  "Rolling 24 frames",
  "Loading the reel",
  "Marking the slate",
  "Developing the stock",
  "Threading the gate",
  "Ready",
];

export function IntroPreloader() {
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(0);
  const [intent, setIntent] = useState(0);

  // Skip on repeat visits in the same tab
  useEffect(() => {
    try {
      if (typeof window !== "undefined" && sessionStorage.getItem("dss_preloader_done")) {
        setVisible(false);
      }
    } catch {}
  }, []);

  // Count from 0 to 100 over ~2.2s, then fade
  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    const DURATION = 2200;

    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1);
      // ease-out-cubic for natural count feel
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      setIntent(Math.min(Math.floor(eased * INTENTS.length), INTENTS.length - 1));
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        try { sessionStorage.setItem("dss_preloader_done", "true"); } catch {}
        setTimeout(() => setVisible(false), 450);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-6%" }}
          transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[200] bg-ink text-bone overflow-hidden grid-dots"
        >
          {/* Scanlines */}
          <div className="absolute inset-0 scanlines pointer-events-none opacity-60" />

          {/* HUD corners — same language as the reel */}
          <div className="absolute top-5 left-5 font-mono text-[10px] uppercase tracking-[0.4em] text-silver">
            Denesh Satya Sai · Preroll
          </div>
          <div className="absolute top-5 right-5 font-mono text-[10px] uppercase tracking-[0.4em] text-silver">
            24 FPS · N° 01 / MMXXV
          </div>
          <div className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.4em] text-silver flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-bone animate-pulse-dot" />
            Developing the reel
          </div>
          <div className="absolute bottom-5 right-5 font-mono text-[10px] uppercase tracking-[0.4em] text-silver">
            Denesh Satya Sai
          </div>

          {/* Centerpiece */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            {/* Big percentage */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(6rem,18vw,18rem)] leading-none tracking-[-0.04em] italic text-bone"
            >
              {pct.toString().padStart(3, "0")}
              <span className="text-silver/60 not-italic">%</span>
            </motion.div>

            {/* Intent ticker */}
            <div className="mt-8 h-6 overflow-hidden relative w-full max-w-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={intent}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="font-mono text-xs uppercase tracking-[0.4em] text-silver"
                >
                  — {INTENTS[intent]} —
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Thin hairline progress */}
            <div className="mt-10 h-[1px] w-72 bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-bone origin-left"
                style={{ transform: `scaleX(${pct / 100})` }}
                transition={{ duration: 0 }}
              />
            </div>

            {/* Credit under the bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-6 font-mono text-[9px] uppercase tracking-[0.5em] text-silver/70"
            >
              Reel N° 01 · Stories that <span className="italic text-bone">stay</span> with you
            </motion.div>
          </div>

          {/* Vertical edge marks — like a film strip side */}
          <div className="absolute left-0 top-0 bottom-0 w-6 overflow-hidden hidden sm:block">
            <div className="h-full film-strip-edge opacity-50" />
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-6 overflow-hidden hidden sm:block">
            <div className="h-full film-strip-edge opacity-50" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
