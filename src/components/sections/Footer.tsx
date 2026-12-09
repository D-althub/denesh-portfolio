"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Camera, Grid, Share2 } from "lucide-react";

export function Footer() {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";

  return (
    <footer className="relative border-t border-white/5 pt-28 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Soft gold aurora in the base */}
      <div className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 w-[80vw] h-[400px] bg-[#D4AF37]/10 blur-[160px] rounded-full" />

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Closing note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mb-24 space-y-6 max-w-4xl"
        >
          <span className="section-num block">— A Closing Note</span>
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl text-white italic tracking-[-0.02em] leading-[1.05]">
            Every story deserves to be <span className="text-gold-gradient italic">remembered</span>.
          </h2>
          <p className="font-sans text-base text-zinc-400 max-w-xl">
            Thank you for walking the halls of this studio. The reel is still rolling.
          </p>
        </motion.div>

        {/* Glass meta strip */}
        <div className="glass-gold rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="font-display text-3xl text-white tracking-wide">DSS</div>
            <div className="font-mono text-[11px] uppercase tracking-[0.35em] text-zinc-200">
              Denesh Satya Sai
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
              Writer · Director · Storyteller
            </div>
          </div>

          {!isContactPage && (
            <div className="flex flex-col md:items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-zinc-500">
                Elsewhere
              </span>
              <div className="flex items-center gap-3">
                {[
                  { Icon: Mail, label: "Email" },
                  { Icon: Camera, label: "Instagram" },
                  { Icon: Grid, label: "IMDb" },
                  { Icon: Share2, label: "LinkedIn" },
                ].map(({ Icon, label }) => (
                  <Link
                    key={label}
                    href="/contact"
                    aria-label={label}
                    className="h-10 w-10 rounded-full glass-pill flex items-center justify-center text-zinc-300 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col md:items-end gap-1 font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
            <div>© 2026</div>
            <div>All Frames Reserved</div>
            <div className="text-[#D4AF37]">DSS · Studio</div>
          </div>
        </div>
      </div>

      {/* Giant watermark */}
      <div className="pointer-events-none select-none relative mt-20 w-full overflow-hidden flex justify-center">
        <div className="font-display text-[22vw] font-light leading-none tracking-[-0.04em] text-white/[0.04] uppercase whitespace-nowrap italic">
          Denesh
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent" />
      </div>
    </footer>
  );
}
