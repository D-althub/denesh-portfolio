"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const anchorLinks = [
  { label: "Title",   hash: "#hero",       n: "01" },
  { label: "Crafts",  hash: "#crafts",     n: "03" },
  { label: "Slate",   hash: "#slate",      n: "05" },
  { label: "Gallery", hash: "#gallery",    n: "06" },
  { label: "Vision",  hash: "#philosophy", n: "07" },
  { label: "About",   hash: "#about",      n: "08" },
  { label: "Contact", hash: "#contact",    n: "09" },
];

function smoothScrollTo(hash: string) {
  const reel = document.querySelector(".reel") as HTMLElement | null;
  const id = hash.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;
  if (reel) {
    const parentTop = reel.getBoundingClientRect().top;
    const top = el.getBoundingClientRect().top - parentTop + reel.scrollTop;
    reel.scrollTo({ top, behavior: "smooth" });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const onAnchor = (e: React.MouseEvent, hash: string) => {
    if (isHome) {
      e.preventDefault();
      smoothScrollTo(hash);
    }
    // else: let Next.js Link route to /#hash normally
  };

  // Hidden admin shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey || e.altKey || e.metaKey) &&
        e.shiftKey &&
        (e.key === "L" || e.key === "l" || e.key === "V" || e.key === "v")
      ) {
        e.preventDefault();
        router.push("/dss-admin");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-5">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href={isHome ? "#hero" : "/#hero"}
          onClick={(e) => onAnchor(e, "#hero")}
          className="group relative flex items-center gap-3 sm:gap-4 glass-pill px-4 py-2 pr-6"
        >
          <span className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 bg-bone rounded-full animate-pulse-dot" />
            <span className="font-display text-base sm:text-lg tracking-wide text-bone group-hover:italic transition-all">
              DSS
            </span>
          </span>
          <span className="hidden sm:inline h-4 w-[1px] bg-white/15" />
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.3em] text-silver group-hover:text-bone transition">
            Denesh Satya Sai
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center glass-pill px-2 py-1.5">
          {anchorLinks.map((link) => (
            <Link
              key={link.hash}
              href={isHome ? link.hash : `/${link.hash}`}
              onClick={(e) => onAnchor(e, link.hash)}
              className="group relative px-5 py-2 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.3em] text-silver hover:text-bone transition"
            >
              <span className="text-[9px] text-silver/60 group-hover:text-silver">{link.n}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* CTA + mobile */}
        <div className="flex items-center gap-3">
          <Link
            href={isHome ? "#contact" : "/#contact"}
            onClick={(e) => onAnchor(e, "#contact")}
            className="hidden md:inline-flex glass-pill px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.3em] text-bone hover:bg-bone hover:text-ink transition"
          >
            Commission
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="lg:hidden flex items-center justify-center h-10 w-10 glass-pill text-bone"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden mx-4 sm:mx-8 mt-4 glass-strong rounded-2xl p-6"
          >
            <div className="grid gap-3">
              {anchorLinks.map((link) => (
                <Link
                  key={link.hash}
                  href={isHome ? link.hash : `/${link.hash}`}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (isHome) {
                      e.preventDefault();
                      setTimeout(() => smoothScrollTo(link.hash), 60);
                    }
                  }}
                  className="flex items-center justify-between py-3 px-2 border-b border-white/5 font-mono text-[11px] uppercase tracking-[0.3em] text-silver hover:text-bone transition"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[9px] text-silver/60">{link.n}</span>
                    <span>{link.label}</span>
                  </span>
                  <span aria-hidden>→</span>
                </Link>
              ))}
              <Link
                href={isHome ? "#contact" : "/#contact"}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (isHome) {
                    e.preventDefault();
                    setTimeout(() => smoothScrollTo("#contact"), 60);
                  }
                }}
                className="mt-3 btn-ink justify-center"
              >
                Commission a Story
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
