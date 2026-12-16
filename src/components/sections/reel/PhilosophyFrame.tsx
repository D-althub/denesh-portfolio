"use client";

import { motion } from "framer-motion";

const PILLARS = [
  { n: "I",   title: "Connection",        body: "People remember what they felt. I am drawn to stories about people, relationships, and the invisible connections that bring them together — or pull them apart." },
  { n: "II",  title: "Time & Destiny",    body: "Some stories need time to find their ending. Love, separation, destiny — I explore what happens when people meet at the wrong time, or find each other again." },
  { n: "III", title: "The Unknown",       body: "Not every story has to live in reality. I want to move between intimate human drama and worlds that reveal something deeply human through myth and shadow." },
  { n: "IV",  title: "The Audience",      body: "A film is finished when it leaves the screen. My goal isn't to make someone watch a story — it's to make them carry a moment with them after it ends." },
];

export function PhilosophyFrame() {
  return (
    <section
      id="philosophy"
      className="frame frame-ink relative overflow-hidden py-20 flex items-center"
    >
      {/* Studio Fresnel Lighting Set & Volumetric Cones */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[520px] h-[520px] opacity-[0.18]"
        style={{
          background:
            "conic-gradient(from 205deg at 88% 8%, #8A2BE2 0deg, transparent 42deg)",
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 220 240"
        fill="none"
        className="pointer-events-none absolute top-6 right-6 sm:right-14 w-36 sm:w-48 opacity-[0.16] text-bone"
      >
        {/* Fresnel Lamp Head + Barn Doors + Stand */}
        <g transform="translate(135,55) rotate(145)">
          <rect x="-32" y="-22" width="52" height="44" rx="5" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="22" cy="0" r="18" stroke="currentColor" strokeWidth="2" />
          <path d="M24 -20 L48 -36 M24 20 L48 36" stroke="#8A2BE2" strokeWidth="2.5" />
        </g>
        <line x1="150" y1="78" x2="150" y2="230" stroke="currentColor" strokeWidth="2.5" />
        <path d="M150 185 L110 232 M150 185 L190 232" stroke="currentColor" strokeWidth="2.5" />
      </svg>

      <div className="relative z-10 max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-20 w-full">
        <div className="mb-14 max-w-5xl">
          <span className="section-num text-silver block mb-5">N° 07 — Philosophy</span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-bone tracking-[-0.025em] leading-[1]">
            What film means <span className="italic">to me</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((p, idx) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.7, delay: idx * 0.08 }}
              className="border-t border-white/15 pt-6 pr-3"
            >
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#8A2BE2]">{p.n}</span>
              <h3 className="font-display text-3xl text-bone mt-3 mb-4 leading-tight italic">
                {p.title}
              </h3>
              <p className="font-sans text-sm text-silver leading-[1.7]">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/15 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
          <span>Section · 07 / 10</span>
          <span className="hidden sm:inline">To me, film is turning silence, light, and time into human truth.</span>
          <span>Denesh Satya Sai</span>
        </div>
      </div>
    </section>
  );
}
