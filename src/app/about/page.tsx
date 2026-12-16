"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/sections/Footer";
import { usePortfolio } from "@/context/PortfolioContext";
import { Award, Film, Sparkles, Compass, Shield, Heart, Anchor, CheckCircle2, ArrowRight } from "lucide-react";
import { getProjectDossierRoute } from "@/utils/projectRoutes";


export default function AboutPage() {
  const { data } = usePortfolio();
  const { about } = data;
  const directorsStatement = (data as any).directorsStatement || (data as any).statement || {
    whyStoriesMatter: "Stories are our primary survival mechanism against emotional isolation. Across civilizations, narrative has been the bridge between individual solitude and collective empathy.",
    whyFilmsAreMade: "Cinema is the only art form where time, space, and memory converge into a sensory present. We direct to make the invisible visible.",
    creativePhilosophy: "My approach marries uncompromising visual ambition with radical emotional honesty.",
    dssProductionsVision: "DSS Productions is founded on a singular principle: protecting the delicate vision of the filmmaker from commercial dilution as an independent sanctuary for auteur cinema."
  };

  return (
    <div className="min-h-screen text-white selection:bg-[#8A2BE2]/40 selection:text-white">
      <Navbar />

      <main className="relative z-20 pt-36 pb-28 aurora-bg">
        {/* Header: Director's Statement / Manifesto */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8">
            <div>
              <span className="section-num mb-5 flex items-center gap-2">
                <Film className="w-4 h-4" />
                <span>N° 06 — Auteur Manifesto & Bio</span>
              </span>
              <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl tracking-[-0.02em] text-white leading-[1]">
                Director&rsquo;s <span className="italic text-gold-gradient">Statement</span>
              </h1>
            </div>
            <p className="font-sans text-base text-zinc-400 max-w-md leading-relaxed">
              Why cinema exists, why stories endure, and the artistic blueprint of Denesh Satya Sai.
            </p>
          </div>
        </div>

        {/* Large Chiaroscuro Portrait & Bio Grid */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Portrait Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl glass-gold group">
                <img
                  src={about.portraitUrl || "/images/denesh-portrait.jpg"}
                  alt={about.name}
                  className="h-full w-full object-cover object-top filter grayscale contrast-125 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-transparent opacity-65" />

                {/* Auteur Seal Overlay */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <h3 className="font-display text-2xl tracking-[0.05em] text-white">
                      {about.name}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#8A2BE2] mt-1">
                      Writer · Director · Creator
                    </p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full glass-pill text-[#8A2BE2]">
                    <Award className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {/* Subtle gold glow background */}
              <div className="absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-b from-[#8A2BE2]/15 to-transparent blur-3xl opacity-70" />
            </motion.div>

            {/* Bio & Storytelling Philosophy Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 flex flex-col justify-center space-y-8"
            >
              <div className="space-y-5">
                <span className="section-num">
                  Emotional Cinema · Atmospheric Tone
                </span>
                <h2 className="font-display text-4xl sm:text-5xl text-white leading-[1.1] italic">
                  &ldquo;A film is not simply a moving picture; it is an emotional sanctuary where audiences confront unspoken truths.&rdquo;
                </h2>
                <p className="font-sans text-lg sm:text-xl leading-relaxed text-zinc-300">
                  {about.bio}
                </p>
              </div>

              <div className="border-t border-zinc-800/80 pt-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.3em] text-[#8A2BE2] mb-4">
                  Core Narrative Explorations
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {about.interests.map((genre) => (
                    <span
                      key={genre}
                      className="glass-pill px-4 py-2 text-xs font-mono uppercase tracking-[0.25em] text-zinc-300 transition-all hover:border-[#8A2BE2]/50 hover:text-[#8A2BE2]"
                    >
                      · {genre}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5">
                <div className="glass-gold rounded-2xl p-5">
                  <div className="font-display text-4xl sm:text-5xl text-white leading-none">3</div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-400 mt-2">
                    Active Features
                  </div>
                </div>
                <div className="glass-gold rounded-2xl p-5">
                  <div className="font-display text-4xl sm:text-5xl text-gold-gradient leading-none">100%</div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-400 mt-2">
                    Independent
                  </div>
                </div>
                <div className="glass-gold rounded-2xl p-5">
                  <div className="font-display text-4xl sm:text-5xl text-white leading-none italic">MMXXVI</div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-400 mt-2">
                    Studio Est.
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Storytelling Philosophy: Why Stories Matter & Why Films Are Made */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-28">
          <div className="mb-14 pb-6">
            <span className="section-num block mb-3">— The Philosophical Canon</span>
            <h2 className="font-display text-5xl sm:text-6xl tracking-[-0.02em] text-white leading-[1]">
              Why we create <span className="italic text-gold-gradient">cinema</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Why Stories Matter */}
            <div className="glass-gold rounded-3xl p-8 sm:p-10 space-y-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 text-[#8A2BE2] mb-4">
                  <Heart className="h-6 w-6" />
                  <h3 className="font-display text-3xl text-white">
                    Why Stories Matter
                  </h3>
                </div>
                <p className="font-display italic text-xl text-gold-gradient leading-relaxed">
                  &ldquo;Stories are our primary survival mechanism against emotional isolation.&rdquo;
                </p>
                <p className="font-sans text-sm text-zinc-300 leading-relaxed mt-5">
                  {directorsStatement?.whyStoriesMatter ||
                    "Across civilizations, narrative has been the bridge between individual solitude and collective empathy."}
                </p>
              </div>
              <div className="pt-5 border-t border-white/5 section-num">
                Section I · The Human Need
              </div>
            </div>

            {/* Why Films Are Made */}
            <div className="glass-gold rounded-3xl p-8 sm:p-10 space-y-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 text-[#8A2BE2] mb-4">
                  <Compass className="h-6 w-6" />
                  <h3 className="font-display text-3xl text-white">
                    Why Films Are Made
                  </h3>
                </div>
                <p className="font-display italic text-xl text-gold-gradient leading-relaxed">
                  &ldquo;Cinema is the only art form where time, space, and memory converge into a sensory present.&rdquo;
                </p>
                <p className="font-sans text-sm text-zinc-300 leading-relaxed mt-5">
                  {directorsStatement?.whyFilmsAreMade ||
                    "A film is made not merely to entertain, but to freeze an ephemeral feeling. We direct to make the invisible visible."}
                </p>
              </div>
              <div className="pt-5 border-t border-white/5 section-num">
                Section II · The Craft of Time
              </div>
            </div>
          </div>
        </div>

        {/* What Film Means to Me: Creative Philosophy Timeline */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-28 relative">
          {/* Subtle floating particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                className="absolute w-1 h-1 rounded-full bg-[#8A2BE2]/20"
                style={{
                  left: `${15 + i * 14}%`,
                  top: `${10 + (i % 3) * 30}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 4 + i * 0.7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5,
                }}
              />
            ))}
          </div>

          <div className="text-center mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="section-num block mb-4"
            >
              — Film, to Me —
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl sm:text-7xl text-white tracking-[-0.02em] leading-[1]"
            >
              What film means <span className="italic text-gold-gradient">to me</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display italic text-xl text-zinc-400 mt-6 max-w-2xl mx-auto leading-relaxed"
            >
              I don&apos;t make films to tell stories. I make them to make people feel something.
            </motion.p>
          </div>

          {(() => {
            const philosophyEntries = [
              {
                number: "01",
                title: "CONNECTION",
                tagline: "People remember what they felt.",
                body: "I am drawn to stories about people, relationships and the invisible connections that bring them together—and sometimes pull them apart.",
                connection: "Untold Stories",
              },
              {
                number: "02",
                title: "TIME & DESTINY",
                tagline: "Some stories need time to find their ending.",
                body: "Love, separation, choices and destiny can change the meaning of a relationship. I like exploring what happens when people meet at the wrong time—or find each other again.",
                connection: "Untold Stories · The Love",
              },
              {
                number: "03",
                title: "THE UNKNOWN",
                tagline: "Not every story has to live in reality.",
                body: "I want to move between intimate human drama and worlds that exist beyond what we understand—where fear, imagination, darkness and fantasy can reveal something deeply human.",
                connection: "Cursed Wings",
              },
              {
                number: "04",
                title: "THE IDEA",
                tagline: "Every film begins with a question.",
                body: null,
                questions: [
                  "What if one ordinary moment changed everything?",
                  "What if love arrived too late?",
                  "What if something impossible was actually real?",
                ],
                connection: "In Development",
              },
              {
                number: "05",
                title: "THE AUDIENCE",
                tagline: "A film is finished when it leaves the screen.",
                body: "My goal isn\u2019t just to make someone watch a story. I want them to carry a character, a moment, a question—or a feeling—with them after it ends.",
                connection: null,
              },
            ];

            return (
              <div className="relative max-w-4xl mx-auto">
                {/* Center Vertical Line */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="absolute left-1/2 top-6 bottom-6 -translate-x-1/2 w-[1.5px] bg-gradient-to-b from-[#8A2BE2]/80 via-zinc-800 to-[#8A2BE2]/80 hidden md:block origin-top"
                />

                <div className="space-y-14">
                  {philosophyEntries.map((entry, idx) => {
                    const isEven = idx % 2 === 0;
                    return (
                      <motion.div
                        key={entry.number}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: idx * 0.1 }}
                        className="relative flex flex-col md:flex-row items-center justify-between min-h-[120px]"
                      >
                        {/* Content Column */}
                        <div
                          className={`w-full md:w-[calc(50%-36px)] px-6 ${
                            isEven ? "md:text-right" : "md:order-2 md:text-left"
                          }`}
                        >
                          <div className="glass-gold rounded-2xl p-7 transition-all duration-500 group">
                            <span className="font-mono text-xs text-[#8A2BE2] uppercase tracking-[0.3em]">
                              {entry.number}
                            </span>
                            <h4 className="font-display text-2xl text-white mt-2">
                              {entry.title}
                            </h4>
                            <p className="font-display italic text-base text-gold-gradient mt-2">
                              {entry.tagline}
                            </p>

                            {entry.body && (
                              <p className="text-sm text-zinc-400 mt-3 font-light leading-relaxed">
                                {entry.body}
                              </p>
                            )}

                            {entry.questions && (
                              <div className="mt-3 space-y-1.5">
                                {entry.questions.map((q, qi) => (
                                  <p
                                    key={qi}
                                    className={`text-sm font-light leading-relaxed ${
                                      isEven ? "md:text-right" : "md:text-left"
                                    } text-zinc-300 italic`}
                                  >
                                    {q}
                                  </p>
                                ))}
                              </div>
                            )}

                            {entry.connection && (
                              <div className={`mt-4 flex flex-wrap gap-1.5 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                                {entry.connection.split(" · ").map((proj) => (
                                  <span
                                    key={proj}
                                    className="glass-pill px-3 py-1 text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-400 group-hover:text-[#8A2BE2] transition-colors duration-500"
                                  >
                                    {proj}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Center Icon Node - Glowing circular marker */}
                        <motion.div
                          initial={{ scale: 0.5, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: idx * 0.1 + 0.2 }}
                          className="z-10 my-4 md:my-0 md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full glass-pill ring-gold-conic"
                        >
                          <Sparkles className="h-4 w-4 text-[#8A2BE2]" />
                        </motion.div>

                        {/* Spacer Column */}
                        <div
                          className={`w-full md:w-[calc(50%-36px)] px-6 hidden md:block ${
                            isEven ? "" : "md:order-1"
                          }`}
                        />
                      </motion.div>
                    );
                  })}
                </div>

                {/* Cinematic Closing Statement */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-center mt-24"
                >
                  <div className="inline-block">
                    <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#8A2BE2] to-transparent mx-auto mb-10" />
                    <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl text-shimmer tracking-[-0.02em] leading-[1.1]">
                      Stories that stay with you.
                    </h3>
                    <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#8A2BE2] to-transparent mx-auto mt-10" />
                  </div>
                </motion.div>
              </div>
            );
          })()}
        </div>

        {/* Production Company Vision: DSS Productions */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="glass-gold rounded-3xl p-8 sm:p-14 relative overflow-hidden space-y-12 ring-gold-conic">
            {/* Decorative Watermark */}
            <div className="absolute -right-10 -bottom-10 opacity-[0.04] pointer-events-none font-display text-[280px] text-white select-none leading-none italic">
              DSS
            </div>

            <div className="relative z-10 max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 glass-pill px-4 py-1.5 text-xs font-mono uppercase tracking-[0.3em] text-[#8A2BE2]">
                <Shield className="w-3.5 h-3.5" />
                <span>Independent Auteur Sanctuary</span>
              </div>

              <h2 className="font-display text-5xl sm:text-7xl tracking-[-0.02em] text-white leading-[1]">
                Vision for <span className="italic text-gold-gradient">DSS Productions</span>
              </h2>

              <p className="font-display italic text-2xl sm:text-3xl text-gold-gradient leading-relaxed">
                &ldquo;Building a permanent home for bold, uncompromised auteur cinema.&rdquo;
              </p>

              <p className="font-sans text-base sm:text-lg text-zinc-300 leading-relaxed">
                {directorsStatement?.dssProductionsVision ||
                  "DSS Productions is founded on a singular principle: protecting the delicate vision of the filmmaker from commercial dilution."}
              </p>

              <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-t border-white/5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 flex-1">
                  {[
                    "Uncompromised Creative Control",
                    "Acoustic & Visual Immersion",
                    "Stories That Stay With You",
                  ].map((pillar) => (
                    <div key={pillar} className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-[#8A2BE2] shrink-0" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-300">
                        {pillar}
                      </span>
                    </div>
                  ))}
                </div>

                <Link href="/projects" className="btn-gold group shrink-0">
                  <span>Explore Story Slate</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

    </div>
  );
}
