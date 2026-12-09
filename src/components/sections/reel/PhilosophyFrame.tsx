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
      className="frame frame-paper relative overflow-hidden py-20 flex items-center"
    >
      <div className="relative z-10 max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-20 w-full">
        <div className="mb-14 max-w-5xl">
          <span className="section-num text-ink block mb-5">N° 07 — Philosophy</span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-ink tracking-[-0.025em] leading-[1]">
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
              className="border-t border-ink/15 pt-6 pr-3"
            >
              <span className="font-mono text-[10px] tracking-[0.3em] text-ink/50">{p.n}</span>
              <h3 className="font-display text-3xl text-ink mt-3 mb-4 leading-tight italic">
                {p.title}
              </h3>
              <p className="font-sans text-sm text-ink/70 leading-[1.7]">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-ink/15 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60">
          <span>Section · 07 / 10</span>
          <span className="hidden sm:inline">A permanent home for bold, uncompromised auteur cinema.</span>
          <span>DSS Productions</span>
        </div>
      </div>
    </section>
  );
}
