"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { CraftScene3D } from "@/components/three/CraftScene3D";

/* The 24 crafts of cinema — Indian-cinema canonical ordering,
   adapted for a writer-director's studio. */
export const CRAFTS = [
  { n: "01", key: "story",          title: "Story",             hint: "the seed, the truth" },
  { n: "02", key: "screenplay",     title: "Screenplay",        hint: "scenes on the page" },
  { n: "03", key: "direction",      title: "Direction",         hint: "intent made visible" },
  { n: "04", key: "cinematography", title: "Cinematography",    hint: "the painted light" },
  { n: "05", key: "production",     title: "Production Design", hint: "the world we live in" },
  { n: "06", key: "art",            title: "Art Direction",     hint: "frame-level grammar" },
  { n: "07", key: "costume",        title: "Costume",           hint: "character you can wear" },
  { n: "08", key: "makeup",         title: "Makeup & Hair",     hint: "skin, scars, time" },
  { n: "09", key: "casting",        title: "Casting",           hint: "faces that remember" },
  { n: "10", key: "lighting",       title: "Lighting",          hint: "the mood in watts" },
  { n: "11", key: "grip",           title: "Grip & Rigging",    hint: "the invisible hands" },
  { n: "12", key: "sound",          title: "Sound Design",      hint: "half of every image" },
  { n: "13", key: "score",          title: "Music / Score",     hint: "the heart's pulse" },
  { n: "14", key: "editing",        title: "Editing",           hint: "the second direction" },
  { n: "15", key: "color",          title: "Color",             hint: "the final draft" },
  { n: "16", key: "vfx",            title: "Visual Effects",    hint: "the impossible, seamless" },
  { n: "17", key: "titles",         title: "Title Design",      hint: "the first thirty seconds" },
  { n: "18", key: "choreography",   title: "Choreography",      hint: "bodies in rhythm" },
  { n: "19", key: "stunts",         title: "Stunts",            hint: "gravity, borrowed" },
  { n: "20", key: "dubbing",        title: "Dubbing & ADR",     hint: "the voice, found" },
  { n: "21", key: "props",          title: "Props",             hint: "small objects, large meaning" },
  { n: "22", key: "setdec",         title: "Set Decoration",    hint: "lived-in worlds" },
  { n: "23", key: "distribution",   title: "Distribution",      hint: "finding the audience" },
  { n: "24", key: "projection",     title: "Projection",        hint: "the last frame, the first look" },
];

export function TwentyFourCraftsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [activeKey, setActiveKey] = useState<string>("story");
  const auto = useRef(true);

  useEffect(() => {
    containerRef.current = document.querySelector(".reel") as HTMLElement | null;
    setReady(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
    container: ready && containerRef.current
      ? (containerRef as unknown as React.RefObject<HTMLElement>)
      : undefined,
  });
  const xMarquee = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  // Auto-cycle the active craft when the user isn't hovering
  useEffect(() => {
    const id = setInterval(() => {
      if (!auto.current) return;
      setActiveKey((cur) => {
        const i = CRAFTS.findIndex((c) => c.key === cur);
        return CRAFTS[(i + 1) % CRAFTS.length].key;
      });
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const activeCraft = CRAFTS.find((c) => c.key === activeKey) ?? CRAFTS[0];

  return (
    <section
      id="crafts"
      ref={sectionRef}
      className="frame-soft frame-ink relative overflow-hidden flex flex-col justify-between py-24"
    >
      {/* Top meta */}
      <div className="max-w-[90rem] mx-auto w-full px-6 sm:px-12 lg:px-20">
        <div className="flex items-start justify-between gap-6">
          <div>
            <span className="section-num block mb-5">N° 03 — The Index</span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[9rem] leading-[0.9] tracking-[-0.03em] text-bone">
              Twenty-four <br />
              <span className="italic">crafts</span> of cinema.
            </h2>
          </div>
          <div className="hidden lg:flex flex-col items-end gap-2 pt-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-silver">
              The whole machine
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-silver">
              one frame at a time
            </span>
          </div>
        </div>
      </div>

      {/* Marquee — the 24 crafts streaming horizontally */}
      <motion.div style={{ x: xMarquee }} className="relative mt-10 mb-10 select-none">
        <div className="flex gap-16 whitespace-nowrap">
          {[...CRAFTS, ...CRAFTS].map((c, i) => (
            <div key={i} className="flex items-baseline gap-5 shrink-0">
              <span className="font-mono text-xs tracking-[0.3em] text-silver">{c.n}</span>
              <span className="font-display text-6xl md:text-7xl italic text-bone">
                {c.title}
              </span>
              <span className="font-mono text-xs tracking-[0.3em] text-silver">·</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Body — 3D viewport + numbered index, side by side */}
      <div className="max-w-[90rem] mx-auto w-full px-6 sm:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* 3D VIEWPORT — left column, sticky-ish */}
          <div
            className="lg:col-span-5 xl:col-span-5 relative order-2 lg:order-1"
            onMouseEnter={() => { auto.current = false; }}
            onMouseLeave={() => { auto.current = true; }}
          >
            <div className="relative glass rounded-xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:min-h-[520px]">
              {/* Scanlines over the 3D so it feels filmic */}
              <div className="absolute inset-0 scanlines pointer-events-none opacity-60 z-20" />
              {/* Corner HUD inside the viewport */}
              <div className="absolute top-3 left-3 z-20 font-mono text-[9px] uppercase tracking-[0.35em] text-silver">
                Craft N° {activeCraft.n}
              </div>
              <div className="absolute top-3 right-3 z-20 font-mono text-[9px] uppercase tracking-[0.35em] text-silver">
                Preview · 3D
              </div>
              {/* Bottom caption */}
              <div className="absolute bottom-0 inset-x-0 z-20 p-5 bg-gradient-to-t from-ink via-ink/70 to-transparent">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCraft.key}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="font-display text-3xl text-bone leading-tight italic">
                      {activeCraft.title}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-silver mt-1">
                      — {activeCraft.hint}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* The actual 3D canvas */}
              <div className="absolute inset-0">
                <CraftScene3D activeKey={activeCraft.key} />
              </div>
            </div>
          </div>

          {/* INDEX GRID — right column */}
          <div className="lg:col-span-7 xl:col-span-7 order-1 lg:order-2">
            <div className="grid grid-cols-2 gap-x-6 gap-y-1">
              {CRAFTS.map((c, idx) => {
                const isActive = c.key === activeKey;
                return (
                  <motion.button
                    key={c.key}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{
                      duration: 0.35,
                      delay: (idx % 6) * 0.03,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onMouseEnter={() => { auto.current = false; setActiveKey(c.key); }}
                    onMouseLeave={() => { auto.current = true; }}
                    onFocus={() => { auto.current = false; setActiveKey(c.key); }}
                    onBlur={() => { auto.current = true; }}
                    className={`group text-left border-t border-white/10 pt-3 pb-2 flex items-baseline gap-4 cursor-pointer transition-all ${
                      isActive ? "pl-3" : "pl-0"
                    }`}
                  >
                    <span className={`font-mono text-[10px] tracking-[0.3em] w-7 shrink-0 transition-colors ${
                      isActive ? "text-bone" : "text-silver"
                    }`}>
                      {c.n}
                    </span>
                    <span className={`font-display text-xl leading-tight transition-all ${
                      isActive ? "text-bone italic" : "text-bone/80 group-hover:italic"
                    }`}>
                      {c.title}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="craft-active-dot"
                        className="ml-auto h-1.5 w-1.5 rounded-full bg-bone animate-pulse-dot"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Footer line */}
            <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
              <span>Hover a craft — the lens follows</span>
              <span>{CRAFTS.length} crafts · one studio</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
