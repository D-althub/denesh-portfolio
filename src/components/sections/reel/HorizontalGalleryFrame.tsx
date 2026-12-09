"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import Link from "next/link";
import { motion, useAnimation } from "framer-motion";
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

  // Compose a strip from projects (as posters) + gallery (as stills)
  const cards: Card[] = useMemo(() => {
    const projectCards: Card[] = (data.projects || [])
      .filter((p: any) => !p.visibility || p.visibility === "public")
      .map((p: any) => ({
        id: `proj-${p.id ?? p.slug ?? p.title}`,
        title: p.title,
        caption: p.genre ?? "Feature Film",
        image: p.posterUrl || "/images/project-placeholder.svg",
        kind: "poster" as const,
        href: getProjectDossierRoute(p),
      }));
    const stillCards: Card[] = (data.gallery || []).map((g: any, i: number) => ({
      id: `still-${g.id ?? i}`,
      title: g.title ?? `Still N° ${i + 1}`,
      caption: g.category ?? "Studio Archive",
      image: g.imageUrl ?? "/images/project-placeholder.svg",
      kind: "still" as const,
    }));
    return [...projectCards, ...stillCards];
  }, [data]);

  // Measure strip width for drag constraints
  const stripRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const [maxDrag, setMaxDrag] = useState(0);
  const [cursor, setCursor] = useState<"grab" | "grabbing">("grab");
  const xRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const measure = () => {
      const stripW = stripRef.current?.scrollWidth ?? 0;
      const viewW = viewportRef.current?.clientWidth ?? 0;
      setMaxDrag(Math.max(stripW - viewW, 0));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stripRef.current) ro.observe(stripRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [cards.length]);

  // Keyboard arrows — only act when this frame is roughly in view
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4;
      if (!inView) return;
      if (e.key === "ArrowRight") {
        const next = Math.max(xRef.current - 320, -maxDrag);
        xRef.current = next;
        controls.start({ x: next, transition: { type: "spring", stiffness: 130, damping: 20 } });
      }
      if (e.key === "ArrowLeft") {
        const next = Math.min(xRef.current + 320, 0);
        xRef.current = next;
        controls.start({ x: next, transition: { type: "spring", stiffness: 130, damping: 20 } });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [maxDrag, controls]);

  const onDragStart = () => setCursor("grabbing");
  const onDragEnd = (_: any, info: { offset: { x: number } }) => {
    setCursor("grab");
    // framer updates x itself; we just mirror for key nav
    xRef.current += info.offset.x;
    xRef.current = Math.max(Math.min(xRef.current, 0), -maxDrag);
  };

  // Track active item based on scroll position
  const onUpdate = (latest: { x?: number }) => {
    if (typeof latest.x !== "number" || !stripRef.current || !viewportRef.current) return;
    const center = -latest.x + viewportRef.current.clientWidth / 2;
    const children = Array.from(stripRef.current.children) as HTMLElement[];
    let best = 0, bestDist = Infinity;
    children.forEach((el, i) => {
      const mid = el.offsetLeft + el.offsetWidth / 2;
      const d = Math.abs(mid - center);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    setActiveIdx(best);
  };

  return (
    <section
      id="gallery"
      className="frame-soft frame-ink relative overflow-hidden py-24 flex flex-col justify-between"
    >
      {/* Header */}
      <div className="max-w-[90rem] mx-auto w-full px-6 sm:px-12 lg:px-20">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div>
            <span className="section-num block mb-5">N° 06 — Archive · Drag to Travel</span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-bone tracking-[-0.025em] leading-[1]">
              The studio <span className="italic">gallery</span>.
            </h2>
          </div>
          <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
            <span>Drag · Swipe · ← →</span>
            <span className="text-bone">
              {(activeIdx + 1).toString().padStart(2, "0")} / {cards.length.toString().padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* Draggable strip viewport */}
      <div
        ref={viewportRef}
        className="relative mt-14 mb-10 overflow-hidden"
        style={{ cursor }}
      >
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ink to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-ink to-transparent z-10" />

        <motion.div
          ref={stripRef}
          drag="x"
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.08}
          dragMomentum
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
          onUpdate={onUpdate}
          animate={controls}
          className="flex gap-6 px-6 sm:px-12 lg:px-20 will-change-transform"
          style={{ touchAction: "pan-y" }}
        >
          {cards.map((c, i) => {
            const active = i === activeIdx;
            const Content = (
              <div
                className={`group relative shrink-0 rounded-lg overflow-hidden transition-transform duration-500 ${
                  active ? "scale-[1.02]" : "scale-100 opacity-85"
                }`}
                style={{
                  width: c.kind === "poster" ? "clamp(240px, 24vw, 340px)" : "clamp(320px, 32vw, 460px)",
                  aspectRatio: c.kind === "poster" ? "2/3" : "16/10",
                }}
              >
                <img
                  src={c.image}
                  alt={c.title}
                  draggable={false}
                  onError={(e) => { e.currentTarget.src = "/images/project-placeholder.svg"; }}
                  className="w-full h-full object-cover select-none filter grayscale contrast-110 transition-all duration-[1200ms] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-85" />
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
            return c.href ? (
              <Link
                key={c.id}
                href={c.href}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                className="shrink-0"
              >
                {Content}
              </Link>
            ) : (
              <div key={c.id} className="shrink-0">
                {Content}
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Footer meta */}
      <div className="max-w-[90rem] mx-auto w-full px-6 sm:px-12 lg:px-20">
        <div className="pt-5 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
          <span>Studio Archive · Reel N° 01</span>
          <span className="hidden sm:inline">
            Click a poster to open its dossier
          </span>
          <span>{cards.length} items</span>
        </div>
      </div>
    </section>
  );
}
