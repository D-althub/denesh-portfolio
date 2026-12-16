"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Camera, Film, Share2 } from "lucide-react";

const LINKS = [
  { id: "email", label: "Email", sub: "Direct · Script Proposals", value: "rachabattunisatya7@gmail.com", href: "mailto:rachabattunisatya7@gmail.com", icon: Mail },
  { id: "instagram", label: "Instagram", sub: "Stills · Visual Archives", value: "@_d_e_n_e___", href: "https://www.instagram.com/_d_e_n_e___?igsh=MWRjMXVva3JwdHZxbg==", icon: Camera },
  { id: "imdb", label: "IMDb", sub: "Filmography · Credits", value: "Denesh Satya Sai", href: "https://www.imdb.com/name/nm17442387/?ref_=tt_ov_1_1", icon: Film },
  { id: "linkedin", label: "LinkedIn", sub: "Co-Productions · Network", value: "Denesh Satya Sai", href: "https://www.linkedin.com/in/denesh-satya-sai-394175278/", icon: Share2 },
];

export function ContactFrame() {
  return (
    <section
      id="contact"
      className="frame frame-ink relative overflow-hidden py-20 flex items-center"
    >
      <div className="absolute inset-0 grid-dots opacity-20 pointer-events-none" />

      {/* Overhead Boom Mic & Soundstage Rig Silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 180"
        fill="none"
        className="pointer-events-none absolute top-0 right-4 sm:right-12 w-72 sm:w-96 opacity-[0.14] text-bone"
      >
        <line x1="415" y1="8" x2="135" y2="82" stroke="currentColor" strokeWidth="3" />
        <rect x="88" y="74" width="52" height="16" rx="8" transform="rotate(-15 88 74)" stroke="#8A2BE2" strokeWidth="2" />
        <path d="M112 96 C100 112 108 130 120 140" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
      </svg>

      <div className="relative z-10 max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-20 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left — pitch */}
          <div className="lg:col-span-5">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.6 }}
              className="section-num block mb-5"
            >
              N° 09 — Elsewhere
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.9 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl text-bone tracking-[-0.025em] leading-[1]"
            >
              Let&apos;s create
              <br />
              <span className="italic">stories</span> together.
            </motion.h2>
            <p className="font-sans text-base text-silver max-w-md mt-6 leading-relaxed">
              Open to script commissions, feature film co-productions, creative
              collaborations, and festival symposiums.
            </p>
          </div>

          {/* Right — link grid */}
          <div className="lg:col-span-7 lg:pl-8">
            <div className="grid sm:grid-cols-2 gap-4">
              {LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="group block border-t border-white/10 pt-5 pb-4 transition hover:border-bone"
                  >
                    <div className="flex items-start justify-between mb-5">
                      <Icon className="h-4 w-4 text-silver group-hover:text-bone transition" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-silver/70">
                        {item.sub}
                      </span>
                    </div>
                    <div className="font-display text-3xl text-bone leading-tight group-hover:italic transition-all">
                      {item.label}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-silver mt-1 truncate">
                      {item.value}
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
              <span>Response window · 72 hours</span>
              <span className="text-bone">India · Worldwide</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
