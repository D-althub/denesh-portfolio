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
  Clock,
} from "lucide-react";

export default function ContactPage() {
  const contactLinks = [
    {
      id: "email",
      label: "Email",
      sublabel: "Direct Inquiries · Script Proposals",
      value: "rachabattunisatya7@gmail.com",
      href: "mailto:rachabattunisatya7@gmail.com",
      icon: Mail,
      isExternal: false,
    },
    {
      id: "instagram",
      label: "Instagram",
      sublabel: "Set Stills · Visual Archives",
      value: "@_d_e_n_e___",
      href: "https://www.instagram.com/_d_e_n_e___?igsh=MWRjMXVva3JwdHZxbg==",
      icon: Camera,
      isExternal: true,
    },
    {
      id: "imdb",
      label: "IMDb",
      sublabel: "Filmography · Credits",
      value: "Denesh Satya Sai",
      href: "https://www.imdb.com/name/nm17442387/?ref_=tt_ov_1_1",
      icon: Film,
      isExternal: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      sublabel: "Co-Productions · Network",
      value: "Denesh Satya Sai",
      href: "https://www.linkedin.com/in/denesh-satya-sai-394175278/",
      icon: Share2,
      isExternal: true,
    },
  ];

  return (
    <div className="min-h-screen text-white selection:bg-[#D4AF37]/40 selection:text-white flex flex-col justify-between">
      <Navbar />

      <main className="pt-36 pb-32 flex-1 relative aurora-bg">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="section-num mb-5 inline-flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>— Contact —</span>
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
              transition={{ duration: 1, delay: 0.1 }}
              className="font-display text-6xl sm:text-8xl tracking-[-0.025em] text-white max-w-4xl leading-[0.95]"
            >
              Let&apos;s create <span className="italic text-gold-gradient">stories</span> together.
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
            />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="font-sans text-base text-zinc-400 mt-8 max-w-xl leading-relaxed"
            >
              Open to script commissions, feature film co-productions, creative collaborations,
              and festival symposiums.
            </motion.p>
          </div>

          {/* Social directory */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-16"
          >
            {contactLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.isExternal ? "_blank" : undefined}
                  rel={item.isExternal ? "noreferrer" : undefined}
                  className="glass-gold group flex items-center justify-between p-6 rounded-2xl transition-all"
                >
                  <div className="flex items-center gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl glass-pill text-[#D4AF37]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                        {item.sublabel}
                      </div>
                      <div className="font-display text-2xl text-white group-hover:text-[#D4AF37] transition mt-1">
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

          {/* Availability statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass-gold rounded-3xl p-10 sm:p-14 text-center max-w-3xl mx-auto space-y-5 ring-gold-conic"
          >
            <div className="inline-flex items-center gap-2 glass-pill px-4 py-1.5 text-[10px] font-mono uppercase tracking-[0.3em] text-[#D4AF37]">
              <Clock className="w-3.5 h-3.5" />
              <span>Current Availability</span>
            </div>
            <p className="font-display italic text-2xl sm:text-3xl text-zinc-100 leading-[1.4] max-w-2xl mx-auto">
              &ldquo;Every enduring film begins with an honest dialogue. Whether exploring an
              original screenplay, co-financing a slate, or crafting a new visual universe —
              inquiries are reviewed directly.&rdquo;
            </p>
            <div className="pt-4 section-num">
              Denesh Satya Sai · Independent Auteur Cinema
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
