"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function HeroSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setTilt({ x: nx, y: ny });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const tiltStyle: React.CSSProperties = {
    transform: `perspective(1200px) rotateY(${(tilt.x * 3.5).toFixed(2)}deg) rotateX(${(-tilt.y * 2.5).toFixed(2)}deg)`,
    transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
    transformStyle: "preserve-3d",
  };

  return (
    <>
      {/* ============================================================
          SCROLL 01 — 24MM WIDE · TITLE CARD
          ============================================================ */}
      <section
        id="hero"
        className="frame bg-transparent text-bone relative overflow-hidden flex items-center justify-center"
      >
        {/* Subtle vignette so foreground typography stays crisp over the 3D lens */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,10,10,0.18)_0%,rgba(10,10,10,0.72)_100%)]"
        />

        {/* Letterbox bars — the cinematic frame */}
        <div className="pointer-events-none absolute top-0 inset-x-0 h-8 bg-ink/90 z-[1]" />
        <div className="pointer-events-none absolute bottom-0 inset-x-0 h-8 bg-ink/90 z-[1]" />

        {/* Content with subtle 3D parallax */}
        <div
          style={tiltStyle}
          className="relative z-10 max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-20 w-full"
        >
          {/* Top meta row */}
          <div className="flex items-start justify-between mb-10 sm:mb-16">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="section-num flex items-center gap-3"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#8A2BE2] animate-pulse-dot shadow-[0_0_10px_#8A2BE2]" />
              <span>A film by Denesh Satya Sai</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="section-num hidden sm:block"
            >
              24mm · T1.4 · Est. MMXVII
            </motion.div>
          </div>

          {/* Headline — center-weighted editorial */}
          <motion.h1
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
            transition={{ duration: 1.3, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3.5rem,13vw,13rem)] leading-[0.88] tracking-[-0.035em] text-bone text-center drop-shadow-[0_12px_40px_rgba(0,0,0,0.75)]"
          >
            Stories that
            <br />
            <span className="italic">stay</span> with <span className="text-outline">you</span>.
          </motion.h1>

          {/* Byline strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-14 sm:mt-20 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.35em] text-silver"
          >
            <span>Writer</span>
            <span className="h-[3px] w-[3px] rounded-full bg-silver/60" />
            <span>Director</span>
            <span className="h-[3px] w-[3px] rounded-full bg-silver/60" />
            <span>Storyteller</span>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-14 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 select-none"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.5em] text-silver">
            Scroll · 01 of 03 · Pull Focus
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="h-10 w-[1px] bg-gradient-to-b from-[#8A2BE2] via-bone/60 to-transparent"
          />
        </motion.div>
      </section>

      {/* ============================================================
          SCROLL 02 — 50MM PRIME · FOCUS PULL
          ============================================================ */}
      <section
        id="hero-lens"
        className="frame bg-transparent text-bone relative overflow-hidden flex items-center justify-center"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,10,10,0.12)_0%,rgba(10,10,10,0.78)_100%)]"
        />

        {/* Viewfinder corner reticles */}
        <div className="pointer-events-none absolute inset-8 sm:inset-14 z-[1]">
          <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#8A2BE2]/70" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#8A2BE2]/70" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[#8A2BE2]/70" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#8A2BE2]/70" />
        </div>

        <div
          style={tiltStyle}
          className="relative z-10 max-w-[76rem] mx-auto px-6 sm:px-12 lg:px-20 w-full text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ duration: 0.7 }}
            className="section-num mb-6 flex items-center justify-center gap-4 text-silver"
          >
            <span>Reel 01 · Focus Pull</span>
            <span className="text-silver/40">|</span>
            <span>50mm · T4.0 · Anamorphic</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.75rem,9vw,8.5rem)] leading-[0.92] tracking-[-0.03em] text-bone drop-shadow-[0_12px_40px_rgba(0,0,0,0.8)]"
          >
            Every frame is a <span className="italic">decision</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-8 max-w-xl mx-auto text-sm sm:text-base text-bone/75 font-light leading-relaxed backdrop-blur-[2px] bg-ink/25 px-6 py-4 rounded-sm border border-white/10"
          >
            Light, silence, and rhythm — sculpted through the lens before a single cut is made.
          </motion.p>
        </div>

        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 select-none">
          <span className="font-mono text-[9px] uppercase tracking-[0.5em] text-silver">
            Scroll · 02 of 03 · Open Iris
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="h-10 w-[1px] bg-gradient-to-b from-[#8A2BE2] via-bone/60 to-transparent"
          />
        </div>
      </section>

      {/* ============================================================
          SCROLL 03 — 85MM CLOSE-UP · ENTER THE STUDIO
          ============================================================ */}
      <section
        id="hero-enter"
        className="frame bg-transparent text-bone relative overflow-hidden flex items-center justify-center"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,10,10,0.1)_0%,rgba(10,10,10,0.82)_100%)]"
        />

        <div
          style={tiltStyle}
          className="relative z-10 max-w-[80rem] mx-auto px-6 sm:px-12 lg:px-20 w-full text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ duration: 0.7 }}
            className="section-num mb-6 flex items-center justify-center gap-4 text-silver"
          >
            <span>Reel 01 · Rack Focus</span>
            <span className="text-silver/40">|</span>
            <span>85mm · T1.2 · Cinema Within</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.75rem,9vw,8.5rem)] leading-[0.92] tracking-[-0.03em] text-bone drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)]"
          >
            Cinema from the <span className="italic">inside</span> out.
          </motion.h2>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-4"
          >
            <a href="#crafts" className="btn-ink">
              Enter the Reel
              <span aria-hidden>→</span>
            </a>
            <a href="#gallery" className="btn-outline backdrop-blur-sm bg-ink/40">
              <span aria-hidden>▶</span>
              Film Archive
            </a>
          </motion.div>
        </div>

        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 select-none">
          <span className="font-mono text-[9px] uppercase tracking-[0.5em] text-silver">
            Scroll · 03 of 03 · Enter The Reel
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="h-10 w-[1px] bg-gradient-to-b from-[#8A2BE2] via-bone/60 to-transparent"
          />
        </div>
      </section>
    </>
  );
}
