"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export function StatementFrame() {
  const [clapped, setClapped] = useState(false);

  const triggerClap = () => {
    setClapped(true);
    setTimeout(() => setClapped(false), 380);
  };

  return (
    <section
      id="statement"
      className="frame frame-ink relative overflow-hidden flex items-center justify-center"
    >
      <div className="absolute inset-0 grid-dots opacity-[0.18] pointer-events-none" />

      {/* Subtle architectural Clapperboard watermark in bottom-right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 280 220"
        fill="none"
        className="pointer-events-none absolute -bottom-8 right-6 sm:right-14 w-64 sm:w-80 opacity-[0.07] text-bone"
      >
        <rect x="20" y="65" width="240" height="145" rx="6" stroke="currentColor" strokeWidth="3" />
        <path d="M20 65 L260 65 L252 30 L12 30 Z" stroke="currentColor" strokeWidth="3" />
        <line x1="20" y1="105" x2="260" y2="105" stroke="currentColor" strokeWidth="2" />
        <line x1="20" y1="145" x2="260" y2="145" stroke="currentColor" strokeWidth="2" />
        <line x1="140" y1="105" x2="140" y2="210" stroke="currentColor" strokeWidth="2" />
      </svg>

      <div className="relative z-10 max-w-[80rem] mx-auto px-6 sm:px-12 lg:px-20 w-full grid lg:grid-cols-12 gap-10 items-center">
        {/* Left — editorial opener */}
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.6 }}
            className="section-num block mb-6 text-silver"
          >
            N° 02 — The Statement
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem] leading-[0.95] tracking-[-0.025em] text-bone"
          >
            I don&apos;t make films <br />
            to tell stories.
            <br />
            <span className="italic">I make them to make <br/> people feel</span> something.
          </motion.h2>
        </div>

        {/* Right — interactive clapperboard slate + colophon */}
        <div className="lg:col-span-5 lg:pl-12">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Interactive Cinema Clapperboard */}
            <button
              type="button"
              onClick={triggerClap}
              title="Click to clap slate"
              className="group w-full max-w-sm text-left cursor-pointer select-none"
            >
              {/* Hinged Top Clapper Arm */}
              <motion.div
                animate={{ rotate: clapped ? 0 : -14 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
                style={{ transformOrigin: "left bottom" }}
                className="relative h-6 w-full rounded-t-md bg-[#16161A] border border-white/45 overflow-hidden flex shadow-[0_6px_20px_rgba(0,0,0,0.6)]"
              >
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className={`flex-1 h-full -skew-x-[28deg] border-r border-white/20 ${
                      i % 2 === 0 ? "bg-bone" : i === 3 ? "bg-[#8A2BE2]" : "bg-[#1A1A20]"
                    }`}
                  />
                ))}
                {/* Corner hinge pin */}
                <span className="absolute left-2 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-[#8A2BE2] ring-2 ring-bone/80" />
              </motion.div>

              {/* Fixed Lower Striped Lip */}
              <div className="h-4 w-full bg-[#16161A] border-x border-b border-white/40 overflow-hidden flex">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className={`flex-1 h-full skew-x-[28deg] border-r border-white/20 ${
                      i % 2 === 1 ? "bg-bone" : i === 2 ? "bg-[#8A2BE2]" : "bg-[#1A1A20]"
                    }`}
                  />
                ))}
              </div>

              {/* Slate Body with Authentic Scene / Take Grid */}
              <div className="rounded-b-lg bg-[#141418] text-bone border-x border-b border-white/40 shadow-[0_14px_36px_rgba(138,43,226,0.18)] divide-y divide-white/15 font-mono text-[9px] uppercase tracking-[0.22em]">
                <div className="grid grid-cols-3 divide-x divide-white/15">
                  <div className="px-3 py-2 col-span-2">
                    <div className="text-[7px] text-silver/70">Production</div>
                    <div className="text-bone font-semibold mt-0.5 truncate">Denesh Satya Sai</div>
                  </div>
                  <div className="px-3 py-2 flex items-center justify-between">
                    <div>
                      <div className="text-[7px] text-silver/70">Scene</div>
                      <div className="text-bone font-semibold mt-0.5">02</div>
                    </div>
                    <div>
                      <div className="text-[7px] text-silver/70">Take</div>
                      <div className="text-[#8A2BE2] font-bold mt-0.5">01</div>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2 flex items-center justify-between">
                  <span className="text-silver">24 FPS · Sound Sync</span>
                  <span className="text-[#8A2BE2] font-semibold group-hover:text-bone transition-colors">
                    Click to Clap ▶
                  </span>
                </div>
              </div>
            </button>

            <p className="font-sans text-lg leading-[1.6] text-bone/80">
              To me, film is not a distraction that fades when the lights come up.
              Every frame is a living memory — written, lit, and scored until the
              audience walks out carrying a feeling they didn&apos;t walk in with.
            </p>
            <div className="h-[1px] w-full bg-white/15" />
            <div className="flex items-start justify-between gap-6 font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
              <div>
                <div>Based in India</div>
                <div className="mt-1">Est. MMXVII</div>
              </div>
              <div className="text-right">
                <div>Writer · Director</div>
                <div className="mt-1">Independent · Auteur</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Edge marks */}
      <div className="absolute left-5 top-1/2 -translate-y-1/2 hidden lg:block">
        <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-silver/50" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          CUT · 02 · Statement
        </span>
      </div>
    </section>
  );
}
