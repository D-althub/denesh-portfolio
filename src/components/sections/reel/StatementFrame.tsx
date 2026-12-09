"use client";

import { motion } from "framer-motion";

export function StatementFrame() {
  return (
    <section
      id="statement"
      className="frame frame-paper relative overflow-hidden flex items-center justify-center"
    >
      <div className="absolute inset-0 grid-dots-ink opacity-[0.18] pointer-events-none" />

      <div className="relative z-10 max-w-[80rem] mx-auto px-6 sm:px-12 lg:px-20 w-full grid lg:grid-cols-12 gap-10 items-center">
        {/* Left — editorial opener */}
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.6 }}
            className="section-num block mb-6 text-ink"
          >
            N° 02 — The Statement
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem] leading-[0.95] tracking-[-0.025em] text-ink"
          >
            I don&apos;t make films <br />
            to tell stories.
            <br />
            <span className="italic">I make them to make <br/> people feel</span> something.
          </motion.h2>
        </div>

        {/* Right — colophon */}
        <div className="lg:col-span-5 lg:pl-12">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="font-sans text-lg leading-[1.6] text-ink/80">
              The studio is a sanctuary for stories that refuse to leave the viewer
              at the end of the credits. Every film is an instrument carefully tuned
              — writing, direction, image, sound — until the audience steps out
              carrying a feeling they didn&apos;t walk in with.
            </p>
            <div className="h-[1px] w-full bg-ink/15" />
            <div className="flex items-start justify-between gap-6 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60">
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
        <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-ink/40" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          CUT · 02 · Statement
        </span>
      </div>
    </section>
  );
}
