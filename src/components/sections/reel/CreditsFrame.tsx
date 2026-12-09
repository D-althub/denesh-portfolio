"use client";

import { motion } from "framer-motion";

export function CreditsFrame() {
  return (
    <section
      id="credits"
      className="frame frame-paper relative overflow-hidden flex flex-col justify-between py-16"
    >
      {/* Giant italic signature — fills the page */}
      <div className="flex-1 flex items-center justify-center text-center relative">
        <div className="max-w-6xl px-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.6 }}
            className="section-num text-ink block mb-6"
          >
            N° 10 — End Credits
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3.5rem,14vw,16rem)] leading-[0.85] tracking-[-0.03em] text-ink italic"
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
            className="font-mono text-[10px] uppercase tracking-[0.5em] text-ink/60 mt-10"
          >
            Writer · Director · Storyteller
          </motion.p>
        </div>
      </div>

      {/* Bottom credits strip */}
      <div className="max-w-[90rem] mx-auto w-full px-6 sm:px-12 lg:px-20">
        <div className="pt-6 border-t border-ink/15 grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-[9px] uppercase tracking-[0.3em] text-ink/60">
          <div>
            <div className="text-ink/80">Studio</div>
            <div className="mt-1">DSS Productions</div>
          </div>
          <div>
            <div className="text-ink/80">Year</div>
            <div className="mt-1">© MMXXVI</div>
          </div>
          <div>
            <div className="text-ink/80">Reel</div>
            <div className="mt-1">N° 01 · 10 Frames</div>
          </div>
          <div className="md:text-right">
            <div className="text-ink/80">Status</div>
            <div className="mt-1">All frames reserved</div>
          </div>
        </div>
      </div>
    </section>
  );
}
