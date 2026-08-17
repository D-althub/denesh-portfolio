"use client";

import React from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/sections/Footer";
import {
  Mail,
  Camera,
  Film,
  Share2,
  ExternalLink,
  Sparkles,
  MapPin,
  Clock,
} from "lucide-react";

export default function ContactPage() {
  const contactLinks = [
    {
      id: "email",
      label: "Email",
      sublabel: "Direct Inquiries & Script Proposals",
      value: "rachabattunisatya7@gmail.com",
      href: "mailto:rachabattunisatya7@gmail.com",
      icon: Mail,
      isExternal: false,
    },
    {
      id: "instagram",
      label: "Instagram",
      sublabel: "Set Stills & Visual Archives",
      value: "@_d_e_n_e___",
      href: "https://www.instagram.com/_d_e_n_e___?igsh=MWRjMXVva3JwdHZxbg==",
      icon: Camera,
      isExternal: true,
    },
    {
      id: "imdb",
      label: "IMDb",
      sublabel: "Filmography & Industry Credits",
      value: "Denesh Satya Sai",
      href: "https://www.imdb.com/name/nm17442387/?ref_=tt_ov_1_1",
      icon: Film,
      isExternal: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      sublabel: "Executive Co-Productions & Network",
      value: "Denesh Satya Sai",
      href: "https://www.linkedin.com/in/denesh-satya-sai-394175278/",
      icon: Share2,
      isExternal: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#090909] text-white selection:bg-[#D4AF37]/30 selection:text-white flex flex-col justify-between">
      <Navbar />

      <main className="pt-36 pb-32 flex-1 relative">
        {/* Subtle floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1 h-1 rounded-full bg-[#D4AF37]/20"
              style={{
                left: `${20 + i * 16}%`,
                top: `${15 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -18, 0],
                opacity: [0.15, 0.45, 0.15],
              }}
              transition={{
                duration: 4.5 + i * 0.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.6,
              }}
            />
          ))}
        </div>

        <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-mono text-xs uppercase tracking-[0.4em] text-[#D4AF37] mb-4 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>CONTACT</span>
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl leading-[1.1]"
            >
              Let&apos;s Create Stories Together.
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 h-[1.5px] w-28 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
            />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-400 mt-6 max-w-xl leading-relaxed"
            >
              Open to script commissions, feature film co-productions, creative collaborations, and festival symposiums.
            </motion.p>
          </div>

          {/* Primary Contact & Social Directory (Only Once) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16"
          >
            {contactLinks.map((item, idx) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.isExternal ? "_blank" : undefined}
                  rel={item.isExternal ? "noreferrer" : undefined}
                  className="glass-panel glass-panel-hover flex items-center justify-between p-7 rounded-2xl group border border-zinc-800/80 bg-[#121212] transition-all hover:border-[#D4AF37]/60 hover:shadow-[0_15px_40px_rgba(0,0,0,0.85)]"
                >
                  <div className="flex items-center space-x-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-black text-[#D4AF37] border border-zinc-800 group-hover:border-[#D4AF37] group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                        {item.sublabel}
                      </div>
                      <div className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition mt-1">
                        {item.label}
                      </div>
                      <div className="font-mono text-xs text-zinc-400 mt-1 truncate max-w-[220px] sm:max-w-xs">
                        {item.value}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-5 w-5 text-zinc-600 group-hover:text-[#D4AF37] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-4" />
                </a>
              );
            })}
          </motion.div>

          {/* Director's Studio Note & Availability Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="rounded-2xl border border-zinc-800/80 bg-[#121212]/60 p-8 sm:p-10 text-center max-w-3xl mx-auto space-y-4 shadow-xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-black px-4 py-1 text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
              <Clock className="w-3.5 h-3.5" />
              <span>CURRENT AVAILABILITY & DISPATCH</span>
            </div>
            <p className="font-serif italic text-lg text-zinc-200 leading-relaxed max-w-2xl mx-auto font-light">
              &ldquo;Every enduring film begins with an honest dialogue. Whether exploring an original screenplay, co-financing a slate, or crafting a new visual universe, inquiries are reviewed directly.&rdquo;
            </p>
            <div className="pt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              DENESH SATYA SAI • INDEPENDENT AUTEUR CINEMA
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
