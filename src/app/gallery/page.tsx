"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/sections/Footer";
import { usePortfolio } from "@/context/PortfolioContext";
import { GalleryItem } from "@/data/portfolioData";
import {
  X,
  Maximize2,
  Film,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Calendar,
  Camera,
  Layers,
} from "lucide-react";

export interface ExtendedGalleryItem extends GalleryItem {
  projectName: string;
}

export type GalleryCategory =
  | "ALL"
  | "PROJECTS"
  | "POSTERS"
  | "BEHIND THE SCENES"
  | "CONCEPT ART"
  | "PRODUCTION STILLS"
  | "EVENTS";

const GALLERY_CATEGORIES: GalleryCategory[] = [
  "ALL",
  "PROJECTS",
  "POSTERS",
  "BEHIND THE SCENES",
  "CONCEPT ART",
  "PRODUCTION STILLS",
  "EVENTS",
];

function normalizeCategory(catString?: string): GalleryCategory {
  if (!catString) return "PRODUCTION STILLS";
  const c = catString.toUpperCase().trim();
  if (c.includes("POSTER")) return "POSTERS";
  if (c.includes("BEHIND") || c.includes("BTS") || c.includes("LOCATION")) return "BEHIND THE SCENES";
  if (c.includes("CONCEPT") || c.includes("STORYBOARD") || c.includes("MOOD")) return "CONCEPT ART";
  if (c.includes("EVENT") || c.includes("FESTIVAL")) return "EVENTS";
  if (c.includes("PROJECT")) return "PROJECTS";
  if (c.includes("STILL") || c.includes("PRODUCTION") || c.includes("FILM")) return "PRODUCTION STILLS";
  return "PRODUCTION STILLS";
}

export default function GalleryPage() {
  const { data } = usePortfolio();
  const rawGallery = (data.gallery || []).filter((g) => !g.visibility || g.visibility === "public");

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("ALL");
  const [sortOrder, setSortOrder] = useState<"default" | "newest" | "oldest">("default");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Touch coordinates for mobile swipe in lightbox
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Enrich gallery items with explicit project names and normalized category
  const enrichedGallery: ExtendedGalleryItem[] = rawGallery.map((item, index) => {
    let projectName = item.project || "Untold Stories";
    if (!item.project) {
      if (item.title.toLowerCase().includes("cursed") || item.category === "Concept Art") {
        projectName = "Cursed Wings";
      } else if (item.title.toLowerCase().includes("3 days") || index % 4 === 0) {
        projectName = "3 Days Journey";
      } else if (index % 3 === 0) {
        projectName = "The Love";
      } else if (index % 5 === 0) {
        projectName = "The Saviour";
      }
    }
    return {
      ...item,
      projectName,
    };
  });

  const filteredGallery = (
    activeCategory === "ALL"
      ? enrichedGallery
      : activeCategory === "PROJECTS"
      ? enrichedGallery.filter((item) => Boolean(item.projectName || item.project))
      : enrichedGallery.filter((item) => normalizeCategory(item.category) === activeCategory)
  ).sort((a, b) => {
    if (sortOrder === "newest") {
      return (b.date || "").localeCompare(a.date || "") || -1;
    }
    if (sortOrder === "oldest") {
      return (a.date || "").localeCompare(b.date || "") || -1;
    }
    return 0;
  });

  const activeItem = lightboxIndex !== null ? filteredGallery[lightboxIndex] : null;

  const handleNext = useCallback(() => {
    if (lightboxIndex !== null && filteredGallery.length > 0) {
      setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
    }
  }, [lightboxIndex, filteredGallery.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex !== null && filteredGallery.length > 0) {
      setLightboxIndex((lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length);
    }
  }, [lightboxIndex, filteredGallery.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  // Touch swipe handlers for mobile Lightbox
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      // Swiped left -> next
      handleNext();
    } else if (distance < -minSwipeDistance) {
      // Swiped right -> prev
      handlePrev();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div className="min-h-screen bg-[#090909] text-white selection:bg-[#D4AF37]/30 selection:text-white relative">
      <Navbar />

      <main className="pt-28 pb-28 relative z-10">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-zinc-800">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.4em] text-[#D4AF37] mb-3 flex items-center gap-2 font-bold">
                <Film className="w-4 h-4" />
                <span>03 // VISUAL EXHIBITION ARCHIVE</span>
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
                CINEMATIC GALLERY
              </h1>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-400 max-w-md leading-relaxed">
              Visual archive exploring anamorphic compositions, concept artwork, on-location behind-the-scenes photography, and master production stills.
            </p>
          </div>
        </div>

        {/* Filter & Sort Bar */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-zinc-800/80">
            <div className="flex flex-wrap items-center gap-2">
              {GALLERY_CATEGORIES.map((cat) => {
                const count =
                  cat === "ALL"
                    ? enrichedGallery.length
                    : cat === "PROJECTS"
                    ? enrichedGallery.filter((i) => Boolean(i.projectName || i.project)).length
                    : enrichedGallery.filter((i) => normalizeCategory(i.category) === cat).length;

                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-5 py-2.5 text-xs font-mono uppercase tracking-wider transition ${
                      activeCategory === cat
                        ? "bg-[#D4AF37] text-black font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105"
                        : "border border-zinc-800 bg-[#121212] text-zinc-400 hover:border-[#D4AF37] hover:text-white"
                    }`}
                  >
                    {cat} {count > 0 ? `(${count})` : ""}
                  </button>
                );
              })}
            </div>

            {/* Sort Controls */}
            <div className="flex items-center gap-2 self-start lg:self-center shrink-0">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                <ArrowUpDown className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Sort:</span>
              </span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="rounded-full border border-zinc-800 bg-[#121212] px-4 py-2 font-mono text-xs uppercase tracking-wider text-zinc-300 focus:border-[#D4AF37] focus:outline-none cursor-pointer"
              >
                <option value="default">Default Canon Order</option>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Immersive Responsive Grid */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          {filteredGallery.length === 0 ? (
            <div className="rounded-2xl border border-zinc-800 bg-[#121212] p-16 text-center font-mono text-zinc-400 space-y-4 max-w-xl mx-auto">
              <div className="flex justify-center">
                <div className="h-14 w-14 rounded-full border border-zinc-800 bg-black/60 flex items-center justify-center text-[#D4AF37]">
                  <Film className="h-6 w-6" />
                </div>
              </div>
              <h3 className="font-serif text-2xl text-white font-medium">No Visual Records Found</h3>
              <p className="text-xs uppercase tracking-widest text-zinc-400 leading-relaxed">
                No visual frames currently match the &ldquo;{activeCategory}&rdquo; category. More production archives are unlocked as projects progress.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setActiveCategory("ALL")}
                  className="rounded border border-[#D4AF37] bg-[#D4AF37]/10 px-6 py-2.5 text-xs font-mono uppercase tracking-widest text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition"
                >
                  View All Archives
                </button>
              </div>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence>
                {filteredGallery.map((item, idx) => (
                  <motion.div
                    key={item.id || `gal-${idx}`}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, delay: idx * 0.04 }}
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative cursor-pointer overflow-hidden rounded-xl border border-zinc-800/80 bg-[#121212] shadow-xl flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden bg-black">
                      <img
                        src={item.imageUrl}
                        alt={item.altText || item.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = "/images/project-placeholder.svg";
                        }}

                        className="w-full h-full object-cover filter contrast-[1.08] transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Dark Vignette Overlay on Hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                      {/* Top Category Badge */}
                      <div className="absolute top-3 left-3 rounded bg-black/80 backdrop-blur-md px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-[#D4AF37] border border-zinc-800/80 opacity-90 group-hover:opacity-100 transition">
                        {item.category}
                      </div>

                      {/* Hover Reveal Details */}
                      <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 translate-y-3 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        <div className="inline-flex items-center space-x-1.5 rounded bg-[#D4AF37] text-black font-mono text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 w-fit mb-2 shadow-[0_0_15px_rgba(212,175,55,0.5)]">
                          <Sparkles className="w-3 h-3 fill-current" />
                          <span>Project: {item.projectName}</span>
                        </div>

                        <h3 className="font-serif text-xl font-bold text-white mt-1 line-clamp-1">
                          {item.title}
                        </h3>

                        {item.description && (
                          <p className="text-xs text-zinc-300 font-light mt-1.5 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        )}

                        <div className="mt-3 pt-2.5 border-t border-zinc-800/80 flex items-center justify-between font-mono text-[10px] text-zinc-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-[#D4AF37]" />
                            <span>{item.date || "MMXXVI Canon"}</span>
                          </span>
                          <span className="flex items-center gap-1 text-[#D4AF37] font-bold uppercase tracking-wider">
                            <Maximize2 className="h-3 w-3" />
                            <span>Inspect</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Visible Card Footer */}
                    <div className="p-4 bg-[#101010] border-t border-zinc-800/60 flex items-center justify-between text-xs font-mono">
                      <span className="text-zinc-300 truncate max-w-[200px] font-medium">{item.title}</span>
                      <span className="text-[#D4AF37] text-[10px] uppercase tracking-wider shrink-0">{item.projectName}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </main>

      {/* Fullscreen Lightbox Modal with Touch Swipe */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative z-10 max-w-6xl w-full overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#121212] shadow-2xl flex flex-col max-h-[92vh]"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-[#0b0b0b]">
                <div className="flex items-center space-x-3 font-mono text-xs uppercase tracking-widest text-zinc-400">
                  <span className="text-[#D4AF37] font-bold">CINEMATIC ARCHIVE</span>
                  <span>//</span>
                  <span className="text-white font-bold">
                    {lightboxIndex !== null ? lightboxIndex + 1 : 1} OF {filteredGallery.length}
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="hidden sm:inline font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                    Use [Left] [Right] [Esc] to navigate
                  </span>
                  <button
                    onClick={() => setLightboxIndex(null)}
                    className="flex items-center gap-2 rounded-full border border-zinc-700 bg-black/80 px-4 py-1.5 font-mono text-xs text-zinc-300 hover:text-white hover:border-[#D4AF37] transition"
                  >
                    <span>CLOSE [ESC]</span>
                    <X className="h-4 w-4 text-[#D4AF37]" />
                  </button>
                </div>
              </div>

              {/* Image Viewport */}
              <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[48vh] max-h-[66vh] select-none">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.altText || activeItem.title}
                  onError={(e) => {
                    e.currentTarget.src = "/images/project-placeholder.svg";
                  }}

                  className="max-h-[66vh] w-auto max-w-full object-contain transition-all duration-300"
                />

                {/* Left Arrow */}
                {filteredGallery.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-zinc-800/80 bg-black/80 p-3.5 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition shadow-xl"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                )}

                {/* Right Arrow */}
                {filteredGallery.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-zinc-800/80 bg-black/80 p-3.5 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition shadow-xl"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                )}
              </div>

              {/* Metadata Footer */}
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-zinc-800 bg-[#0c0c0c] overflow-y-auto">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded bg-[#D4AF37] text-black font-mono text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5">
                      Project: {activeItem.projectName}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF37]">
                      {activeItem.category}
                    </span>
                    {activeItem.date && (
                      <span className="font-mono text-xs text-zinc-400 flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                        <span>{activeItem.date}</span>
                      </span>
                    )}
                    {activeItem.photographer && (
                      <span className="font-mono text-xs text-zinc-400 flex items-center gap-1">
                        <Camera className="h-3.5 w-3.5 text-zinc-500" />
                        <span>{activeItem.photographer}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                    {activeItem.title}
                  </h3>

                  {activeItem.description && (
                    <p className="text-sm text-zinc-300 font-light max-w-3xl leading-relaxed">
                      {activeItem.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-4 shrink-0 self-start sm:self-center">
                  <button
                    onClick={() => setLightboxIndex(null)}
                    className="rounded border border-zinc-700 bg-zinc-900 px-6 py-3 font-mono text-xs uppercase tracking-widest text-zinc-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
                  >
                    Return to Archive
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
