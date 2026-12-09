"use client";

import React from "react";
import { motion } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";

export function AboutFrame() {
  const { data } = usePortfolio();
  const { about } = data;

  return (
    <section
      id="about"
      className="frame-soft frame-paper relative overflow-hidden py-24 flex items-center"
    >
      <div className="absolute inset-0 grid-dots-ink opacity-[0.15] pointer-events-none" />

      <div className="relative z-10 max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-20 w-full">
        {/* Header row */}
        <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
          <div>
            <span className="section-num text-ink block mb-5">N° 08 — About the Filmmaker</span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-ink tracking-[-0.025em] leading-[1]">
              The author <span className="italic">behind</span> the reel.
            </h2>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60 hidden sm:block">
            Portrait · Bio · Craft
          </div>
        </div>

        {/* Portrait + Bio grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-ink/15 bg-ink/5 group">
              <img
                src={about?.portraitUrl || "/images/denesh-portrait.jpg"}
                alt={about?.name || "Denesh Satya Sai"}
                onError={(e) => { e.currentTarget.src = "/images/project-placeholder.svg"; }}
                className="w-full h-full object-cover object-top filter grayscale contrast-110 transition-all duration-[1200ms] group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />

              {/* Bottom auteur stamp */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <div className="font-display text-2xl text-bone leading-tight">
                    {about?.name || "DENESH SATYA SAI"}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone/85 mt-1">
                    Writer · Director · Creator
                  </div>
                </div>
                <div className="h-10 w-10 rounded-full border border-bone/40 flex items-center justify-center font-mono text-[10px] text-bone/80">
                  08
                </div>
              </div>
            </div>

            {/* Photo caption */}
            <div className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.3em] text-ink/50">
              <span>— Studio Portrait · MMXXV</span>
              <span>DSS / 08</span>
            </div>
          </motion.div>

          {/* Bio + interests + stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="lg:col-span-7 lg:pl-6"
          >
            {/* Pulled quote */}
            <p className="font-display text-3xl sm:text-4xl text-ink italic leading-[1.3] mb-6">
              &ldquo;A film is not simply a moving picture; it is an emotional
              sanctuary where audiences confront unspoken truths.&rdquo;
            </p>

            {/* Bio paragraph */}
            <p className="font-sans text-base text-ink/80 leading-[1.75] mb-10">
              {about?.bio ||
                "An independent filmmaker, screenwriter, and director dedicated to crafting emotionally resonant cinema across contrasting worlds."}
            </p>

            {/* Interests */}
            {about?.interests && about.interests.length > 0 && (
              <div className="mb-10">
                <span className="section-num text-ink/60 block mb-4">
                  Core Narrative Interests
                </span>
                <div className="flex flex-wrap gap-2">
                  {about.interests.map((g) => (
                    <span
                      key={g}
                      className="glass-pill-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em]"
                    >
                      · {g}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-ink/15">
              {[
                { v: "03",     k: "Active Features" },
                { v: "100%",   k: "Independent" },
                { v: "MMXVII", k: "Studio Est." },
              ].map((s, i) => (
                <div key={i}>
                  <div className="font-display text-4xl sm:text-5xl text-ink leading-none italic">
                    {s.v}
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink/60 mt-3">
                    {s.k}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Edge label */}
      <div className="absolute left-5 top-1/2 -translate-y-1/2 hidden lg:block">
        <span
          className="font-mono text-[9px] uppercase tracking-[0.4em] text-ink/40"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          CUT · 08 · The Author
        </span>
      </div>
    </section>
  );
}
