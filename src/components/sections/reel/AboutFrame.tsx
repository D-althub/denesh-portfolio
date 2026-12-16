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
      className="group/about frame-soft frame-ink relative overflow-hidden py-24 flex items-center bg-ink text-bone"
    >
      {/* Full-bleed background portrait positioned on the right, merged into black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[60%] overflow-hidden"
      >
        <img
          src={about?.portraitUrl || "/images/denesh-portrait.jpg"}
          alt={about?.name || "Denesh Satya Sai"}
          onError={(e) => {
            e.currentTarget.src = "/images/project-placeholder.svg";
          }}
          className="w-full h-full object-cover object-top filter grayscale contrast-115 brightness-95 transition-all duration-[1100ms] ease-out group-hover/about:grayscale-0 group-hover/about:contrast-105 group-hover/about:brightness-110 group-hover/about:scale-[1.03]"
        />
        {/* Seamless black merge gradients — left stays black for text, right stays clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 via-25% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/55 transition-opacity duration-700 group-hover/about:opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-l from-ink/35 via-transparent to-transparent transition-opacity duration-700 group-hover/about:opacity-40" />
      </div>

      {/* Subtle dotted texture */}
      <div className="absolute inset-0 grid-dots opacity-[0.12] pointer-events-none" />

      {/* Content — Left-aligned */}
      <div className="relative z-10 max-w-[90rem] mx-auto px-6 sm:px-12 lg:pl-24 lg:pr-20 w-full">
        <div className="max-w-2xl">
          {/* Header */}
          <div className="mb-10">
            <span className="section-num text-silver block mb-5">
              N° 08 — About the Filmmaker
            </span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-bone tracking-[-0.025em] leading-[1]">
              The author <span className="italic">behind</span> the reel.
            </h2>
          </div>

          {/* Bio + quote + interests + stats */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Pulled quote */}
            <p className="font-display text-3xl sm:text-4xl text-bone italic leading-[1.3] mb-6 drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
              &ldquo;A film is not simply a moving picture; it is an emotional
              sanctuary where audiences confront unspoken truths.&rdquo;
            </p>

            {/* Bio paragraph */}
            <p className="font-sans text-base text-bone/80 leading-[1.75] mb-10">
              {about?.bio ||
                "An independent filmmaker, screenwriter, and director dedicated to crafting emotionally resonant cinema across contrasting worlds."}
            </p>

            {/* Interests */}
            {about?.interests && about.interests.length > 0 && (
              <div className="mb-10">
                <span className="section-num text-silver block mb-4">
                  Core Narrative Interests
                </span>
                <div className="flex flex-wrap gap-2">
                  {about.interests.map((g) => (
                    <span
                      key={g}
                      className="glass-pill px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-bone/85"
                    >
                      · {g}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/15">
              {[
                { v: "03", k: "Active Features" },
                { v: "100%", k: "Independent" },
                { v: "MMXVII", k: "Writing Since" },
              ].map((s, i) => (
                <div key={i}>
                  <div className="font-display text-4xl sm:text-5xl text-bone leading-none italic">
                    {s.v}
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-silver mt-3">
                    {s.k}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle right-bottom auteur stamp over the background portrait */}
      <div className="pointer-events-none absolute bottom-10 right-6 sm:right-12 lg:right-20 z-10 hidden sm:flex flex-col items-end text-right">
        <div className="font-display text-2xl text-bone/90 leading-tight">
          {about?.name || "DENESH SATYA SAI"}
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-silver mt-1">
          Writer · Director · Creator
        </div>
      </div>
    </section>
  );
}
