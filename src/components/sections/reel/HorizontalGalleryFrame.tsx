"use client";

import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { getProjectDossierRoute } from "@/utils/projectRoutes";

interface Card {
  id: string;
  title: string;
  caption: string;
  image: string;
  kind: "poster" | "still";
  href?: string;
}

export function HorizontalGalleryFrame() {
  const { data } = usePortfolio();

  // Compose the 3D gallery stage from the first 6 public projects (01–06)
  const cards: Card[] = useMemo(() => {
    const projectCards: Card[] = (data.projects || [])
      .filter((p: any) => !p.visibility || p.visibility === "public")
      .slice(0, 6)
      .map((p: any) => ({
        id: `proj-${p.id ?? p.slug ?? p.title}`,
        title: p.title,
        caption: p.genre ?? "Feature Film",
        image: p.posterUrl || "/images/project-placeholder.svg",
        kind: "poster" as const,
        href: getProjectDossierRoute(p),
      }));
    return projectCards;
  }, [data]);

  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const [stageWidth, setStageWidth] = useState(1200);

  useEffect(() => {
    const updateWidth = () => {
      if (stageRef.current) {
        setStageWidth(stageRef.current.clientWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth, { passive: true });
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Keep activeIdx in bounds if cards change
  useEffect(() => {
    if (cards.length > 0 && activeIdx >= cards.length) {
      setActiveIdx(cards.length - 1);
    }
  }, [cards.length, activeIdx]);

  const goTo = useCallback(
    (idx: number) => {
      if (cards.length === 0) return;
      const clamped = Math.max(0, Math.min(cards.length - 1, idx));
      setActiveIdx(clamped);
    },
    [cards.length]
  );

  const goPrev = useCallback(() => goTo(activeIdx - 1), [activeIdx, goTo]);
  const goNext = useCallback(() => goTo(activeIdx + 1), [activeIdx, goTo]);

  // Keyboard arrows when section is in view
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.35;
      if (!inView) return;
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  // Pointer drag / swipe across the 3D stage
  const handlePointerDown = (e: React.PointerEvent) => {
    // Don't hijack clicks on buttons or links
    if ((e.target as HTMLElement).closest("button")) return;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setDragOffset(e.clientX - dragStartX.current);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragOffset < -55) {
      goNext();
    } else if (dragOffset > 55) {
      goPrev();
    }
    setDragOffset(0);
  };

  // Continuous fractional index while dragging for silky 3D response
  const virtualIndex = activeIdx - dragOffset / 340;
  const xSpacing = stageWidth < 640 ? 220 : stageWidth < 1024 ? 290 : 340;

  return (
    <section
      id="gallery"
      className="frame-soft frame-ink relative overflow-hidden py-24 flex flex-col justify-between"
    >
      {/* Header */}
      <div className="max-w-[90rem] mx-auto w-full px-6 sm:px-12 lg:px-20">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div>
            <span className="section-num block mb-5">N° 06 — Archive · 3D Stage</span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-bone tracking-[-0.025em] leading-[1]">
              The film <span className="italic">archive</span>.
            </h2>
          </div>

          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
            <span className="hidden sm:inline">Drag · Click · ← →</span>
            <span className="text-bone">
              {(activeIdx + 1).toString().padStart(2, "0")} / {cards.length.toString().padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* ============================================================
          3D CURVED FILM-ARC SLIDE STAGE
          ============================================================ */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative mt-10 mb-8 h-[460px] sm:h-[520px] w-full flex items-center justify-center select-none overflow-hidden"
        style={{
          perspective: "1600px",
          cursor: isDragging ? "grabbing" : "grab",
          touchAction: "pan-y",
        }}
      >
        {/* Overhead volumetric spotlight cone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-full bg-[radial-gradient(ellipse_at_top,rgba(138,43,226,0.18)_0%,transparent_70%)]"
        />

        {/* Edge fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-36 bg-gradient-to-r from-ink to-transparent z-30" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-36 bg-gradient-to-l from-ink to-transparent z-30" />

        {/* Left & Right Scroll Icons */}
        <button
          type="button"
          onClick={goPrev}
          disabled={activeIdx === 0}
          aria-label="Previous slide"
          className="absolute left-14 sm:left-20 z-40 h-12 w-12 rounded-full glass-pill border border-[#8A2BE2]/45 flex items-center justify-center text-bone hover:bg-[#8A2BE2] hover:text-bone disabled:opacity-25 disabled:pointer-events-none transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.6)] cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={activeIdx >= cards.length - 1}
          aria-label="Next slide"
          className="absolute right-5 sm:right-10 z-40 h-12 w-12 rounded-full glass-pill border border-[#8A2BE2]/45 flex items-center justify-center text-bone hover:bg-[#8A2BE2] hover:text-bone disabled:opacity-25 disabled:pointer-events-none transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.6)] cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* 3D Cards Stage */}
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {cards.map((c, i) => {
            const offset = i - virtualIndex;
            const absOffset = Math.abs(offset);

            // Cull far-off cards for smooth 60fps performance
            if (absOffset > 4.2) return null;

            const isCenter = Math.abs(i - activeIdx) === 0;
            const translateX = offset * xSpacing;
            const translateZ = -absOffset * 155 + (isCenter ? 60 : 0);
            const rotateY = Math.max(-52, Math.min(52, offset * -24));
            const rotateZ = Math.max(-5, Math.min(5, offset * 1.4));
            const scale = Math.max(0.68, 1 - absOffset * 0.1);
            const opacity = Math.max(0.15, 1 - absOffset * 0.26);
            const zIndex = Math.round(30 - absOffset * 5);

            const cardWidth = c.kind === "poster" ? "clamp(220px, 22vw, 300px)" : "clamp(290px, 30vw, 420px)";
            const cardAspect = c.kind === "poster" ? "2/3" : "16/10";

            const CardBody = (
              <div
                className={`group relative rounded-xl overflow-hidden border transition-colors duration-500 shadow-[0_28px_70px_rgba(0,0,0,0.85)] ${
                  isCenter ? "border-[#8A2BE2]/75 shadow-[0_28px_70px_rgba(138,43,226,0.22)]" : "border-white/10"
                }`}
                style={{
                  width: cardWidth,
                  aspectRatio: cardAspect,
                }}
              >
                <img
                  src={c.image}
                  alt={c.title}
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.src = "/images/project-placeholder.svg";
                  }}
                  className={`w-full h-full object-cover select-none transition-all duration-700 ${
                    isCenter
                      ? "grayscale-0 contrast-105 scale-100 group-hover:scale-105"
                      : "grayscale contrast-125 brightness-75"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent opacity-90" />

                <div className="absolute top-3 left-3 glass-pill px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.3em] text-silver">
                  {c.kind === "poster" ? "Project" : "Still"} · {(i + 1).toString().padStart(2, "0")}
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="font-display text-xl sm:text-2xl text-bone leading-tight group-hover:italic transition-all">
                    {c.title}
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-silver mt-1">
                    {c.caption}
                  </div>
                </div>
              </div>
            );

            return (
              <motion.div
                key={c.id}
                onClick={() => {
                  if (!isCenter && Math.abs(dragOffset) < 10) {
                    goTo(i);
                  }
                }}
                animate={{
                  x: translateX,
                  z: translateZ,
                  rotateY,
                  rotateZ,
                  scale,
                  opacity,
                }}
                transition={
                  isDragging
                    ? { duration: 0.05 }
                    : { type: "spring", stiffness: 190, damping: 24, mass: 0.9 }
                }
                style={{
                  position: "absolute",
                  zIndex,
                  transformStyle: "preserve-3d",
                  cursor: isCenter && c.href ? "pointer" : "pointer",
                }}
              >
                {isCenter && c.href ? (
                  <Link
                    href={c.href}
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                  >
                    {CardBody}
                  </Link>
                ) : (
                  CardBody
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Footer meta + dot progress */}
      <div className="max-w-[90rem] mx-auto w-full px-6 sm:px-12 lg:px-20">
        <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
          <span>Film Archive · Reel N° 01</span>
          <div className="hidden md:flex items-center gap-1.5">
            {cards.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIdx ? "w-6 bg-[#8A2BE2]" : "w-1.5 bg-white/20 hover:bg-white/45"
                }`}
              />
            ))}
          </div>
          <span>{cards.length} items</span>
        </div>
      </div>
    </section>
  );
}
