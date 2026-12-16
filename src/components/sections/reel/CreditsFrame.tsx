"use client";

import { motion } from "framer-motion";

export function CreditsFrame() {
  return (
    <section
      id="credits"
      className="frame frame-ink relative overflow-hidden flex flex-col justify-between py-16"
    >
      {/* 35mm Film Strip Perforation Rails */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1.5 hidden sm:flex flex-col justify-between py-6 opacity-[0.16]">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={`l-${i}`} className="w-2.5 h-3.5 rounded-[2px] border border-bone/60" />
        ))}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-1.5 hidden sm:flex flex-col justify-between py-6 opacity-[0.16]">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={`r-${i}`} className="w-2.5 h-3.5 rounded-[2px] border border-bone/60" />
        ))}
      </div>

      {/* Rotating 35mm Projector Reel Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        fill="none"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[480px] opacity-[0.06] text-bone animate-[spin_45s_linear_infinite]"
      >
        <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="3" />
        <circle cx="100" cy="100" r="22" stroke="currentColor" strokeWidth="3" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <circle
            key={deg}
            cx={(100 + Math.cos((deg * Math.PI) / 180) * 56).toFixed(2)}
            cy={(100 + Math.sin((deg * Math.PI) / 180) * 56).toFixed(2)}
            r="16"
            stroke="currentColor"
            strokeWidth="2.5"
          />
        ))}
      </svg>

      {/* Giant italic signature — fills the page */}
      <div className="flex-1 flex items-center justify-center text-center relative">
        <div className="max-w-6xl px-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.6 }}
            className="section-num text-silver block mb-6"
          >
            N° 10 — End Credits
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3.5rem,14vw,16rem)] leading-[0.85] tracking-[-0.03em] text-bone italic"
          >
            denesh
            <br />
            satya sai.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-mono text-[10px] uppercase tracking-[0.5em] text-silver mt-10"
          >
            Writer · Director · Storyteller
          </motion.p>
        </div>
      </div>

      {/* Bottom credits strip */}
      <div className="max-w-[90rem] mx-auto w-full px-6 sm:px-12 lg:px-20">
        <div className="pt-6 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-[9px] uppercase tracking-[0.3em] text-silver">
          <div>
            <div className="text-bone">Filmmaker</div>
            <div className="mt-1">Denesh Satya Sai</div>
          </div>
          <div>
            <div className="text-bone">Year</div>
            <div className="mt-1">© MMXXVI</div>
          </div>
          <div>
            <div className="text-bone">Reel</div>
            <div className="mt-1">N° 01 · 10 Frames</div>
          </div>
          <div className="md:text-right">
            <div className="text-bone">Status</div>
            <div className="mt-1">All frames reserved</div>
          </div>
        </div>
      </div>
    </section>
  );
}
