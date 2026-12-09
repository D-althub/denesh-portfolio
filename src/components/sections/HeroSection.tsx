"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="frame frame-ink relative overflow-hidden flex items-center justify-center"
    >
      {/* Soft dotted grid behind the 3D */}
      <div className="absolute inset-0 grid-dots opacity-[0.25] pointer-events-none" />

      {/* Letterbox bars — the cinematic frame */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-8 bg-ink z-[1]" />
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-8 bg-ink z-[1]" />

      {/* Content */}
      <div className="relative z-10 max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-20 w-full">
        {/* Top meta row */}
        <div className="flex items-start justify-between mb-10 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="section-num flex items-center gap-3"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-bone animate-pulse-dot" />
            <span>A film by Denesh Satya Sai</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="section-num hidden sm:block"
          >
            Est. MMXVII · DSS Studio
          </motion.div>
        </div>

        {/* Headline — center-weighted editorial */}
        <motion.h1
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
          transition={{ duration: 1.3, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(3.5rem,13vw,13rem)] leading-[0.88] tracking-[-0.035em] text-bone text-center"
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

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#crafts" className="btn-ink">
            Enter the Reel
            <span aria-hidden>→</span>
          </a>
          <a href="#slate" className="btn-outline">
            <span aria-hidden>▶</span>
            View the Slate
          </a>
        </motion.div>
      </div>

      {/* Scroll cue — tiny film-strip mark */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-14 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 select-none"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.5em] text-silver">
          Scroll · 01 of 10
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="h-10 w-[1px] bg-gradient-to-b from-bone to-transparent"
        />
      </motion.div>
    </section>
  );
}
