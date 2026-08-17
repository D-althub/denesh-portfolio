"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/sections/Footer";
import { usePortfolio } from "@/context/PortfolioContext";
import { initialPortfolioData } from "@/data/portfolioData";
import {
  Film,
  Sparkles,
  ArrowRight,
  Play,
  Compass,
  Calendar,
  Layers,
} from "lucide-react";
import { getProjectDossierRoute } from "@/utils/projectRoutes";

import {
  normalizeProjectType,
  normalizeProjectStatus,
  getStoryGroup,
  getProjectSlug,

  STORY_GROUPS_META,
  NormalizedType,
  StoryGroupId,
} from "@/utils/projectNormalization";

export type ProjectFilterType =
  | "ALL"
  | "FEATURE FILMS"
  | "EPISODIC SERIES"
  | "FEATURE CONCEPTS";

const FILTER_TABS: { id: ProjectFilterType; label: string }[] = [
  { id: "ALL", label: "ALL" },
  { id: "FEATURE FILMS", label: "FEATURE FILMS" },
  { id: "EPISODIC SERIES", label: "EPISODIC SERIES" },
  { id: "FEATURE CONCEPTS", label: "FEATURE CONCEPTS" },
];

export default function ProjectsPage() {
  const router = useRouter();
  const { data } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState<ProjectFilterType>("ALL");

  // Safeguard: Ensure projects and concepts are never undefined even during SSR
  const rawProjects =
    data?.projects && Array.isArray(data.projects) && data.projects.length > 0
      ? data.projects
      : initialPortfolioData.projects;

  const rawConcepts =
    data?.concepts && Array.isArray(data.concepts) && data.concepts.length > 0
      ? data.concepts
      : initialPortfolioData.concepts;

  // Filter public items
  const publicProjects = rawProjects.filter(
    (p) => !p.visibility || p.visibility === "public"
  );
  const publicConcepts = rawConcepts.filter(
    (c) => !c.visibility || c.visibility === "public"
  );

  // Normalize all items into a unified story-first card model
  const allCards = useMemo(() => {
    const projectCards = publicProjects.map((p) => {
      const slug = getProjectSlug(p);
      const normType = normalizeProjectType(p);
      const normStatus = normalizeProjectStatus(p.status);
      const storyGroup = getStoryGroup(p);

      return {
        id: p.id,
        slug,
        title: p.title,
        genre: p.genre || "Drama",
        status: normStatus,
        rawStatus: p.status,
        description: p.logline || p.description || p.synopsis || "",
        posterUrl: p.posterUrl || p.heroBannerUrl || "/images/project-placeholder.svg",
        developmentStage: p.developmentStage || "Active Production",

        expectedCompletion: p.expectedCompletion || "In Development",
        normType,
        storyGroup,
        isConcept: false,
        isBlurred: false,
      };
    });

    const conceptCards = publicConcepts.map((c) => {
      const slug = getProjectSlug(c);
      const normType = normalizeProjectType({ ...c, isConcept: true });
      const normStatus = normalizeProjectStatus(c.status || "Concept");
      const storyGroup = getStoryGroup({ ...c, isConcept: true });

      return {
        id: c.id,
        slug,
        title: c.title,
        genre: c.genre || "Concept",
        status: normStatus,
        rawStatus: c.status || "Concept",
        description: c.premise || c.mood || "",
        posterUrl: c.posterUrl || "/images/the-saviour.jpg",
        developmentStage: c.mood || "Conceptual Research",
        expectedCompletion: "Future Slate",
        normType,
        storyGroup,
        isConcept: true,
        isBlurred: c.isBlurred || false,
      };
    });

    return [...projectCards, ...conceptCards];
  }, [publicProjects, publicConcepts]);

  // Apply active category filter
  const filteredCards = useMemo(() => {
    if (activeFilter === "ALL") return allCards;
    if (activeFilter === "FEATURE FILMS") {
      return allCards.filter((card) => card.normType === "FEATURE_FILM");
    }
    if (activeFilter === "EPISODIC SERIES") {
      return allCards.filter((card) => card.normType === "EPISODIC_SERIES");
    }
    if (activeFilter === "FEATURE CONCEPTS") {
      return allCards.filter((card) => card.normType === "FEATURE_CONCEPT");
    }
    return allCards;
  }, [allCards, activeFilter]);

  // Group filtered projects by story groups (only show groups that have cards)
  const populatedStoryGroups = useMemo(() => {
    return STORY_GROUPS_META.map((meta) => {
      const items = filteredCards.filter((card) => card.storyGroup === meta.id);
      return {
        ...meta,
        items,
      };
    }).filter((group) => group.items.length > 0);
  }, [filteredCards]);

  // Billboard featured project (defaults to Untold Stories or first item)
  const featuredBillboard =
    allCards.find((c) => c.slug === "untold-stories") || allCards[0];

  return (
    <div className="min-h-screen bg-[#090909] text-white selection:bg-[#D4AF37]/30 selection:text-white">
      <Navbar />

      <main className="relative z-20 pt-28 pb-32">
        {/* Cinematic Netflix-style Billboard Banner */}
        {featuredBillboard && (
          <section className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-20">
            <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/30 bg-[#121212] aspect-[21/9] sm:aspect-[24/9] shadow-[0_25px_80px_rgba(0,0,0,0.9)] group">
              <img
                src={featuredBillboard.posterUrl}
                alt={featuredBillboard.title}
                onError={(e) => {
                  e.currentTarget.src = "/images/project-placeholder.svg";
                }}
                className="w-full h-full object-cover filter brightness-[0.4] contrast-[1.15] transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-transparent to-transparent" />

              <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12 max-w-2xl z-10 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-black/80 px-3.5 py-1 text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span>FEATURED PRODUCTION</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-none">
                  {featuredBillboard.title}
                </h1>

                <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed line-clamp-3">
                  {featuredBillboard.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href={getProjectDossierRoute(featuredBillboard)}
                    className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#D4AF37] bg-[#D4AF37] text-black font-mono text-xs uppercase tracking-[0.25em] font-bold transition-all hover:bg-transparent hover:text-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.4)]"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Open Cinematic Dossier</span>
                  </Link>

                  <a
                    href="#story-slate"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-zinc-700 bg-black/60 text-zinc-300 font-mono text-xs uppercase tracking-[0.25em] hover:border-white hover:text-white transition"
                  >
                    <span>Explore Story Slate</span>
                  </a>
                </div>
              </div>

              {/* Top Right Tag */}
              <div className="absolute top-6 right-6 hidden sm:flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                <Film className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>THEATRICAL SLATE // MMXXVI</span>
              </div>
            </div>
          </section>
        )}

        {/* Filter Navigation Bar */}
        <section id="story-slate" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-zinc-800 pb-6 gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.35em] text-[#D4AF37] block mb-2 font-bold">
                THEATRICAL & EPISODIC SLATE
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
                STORIES IN MOTION
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_TABS.map((tab) => {
                const count =
                  tab.id === "ALL"
                    ? allCards.length
                    : tab.id === "FEATURE FILMS"
                    ? allCards.filter((c) => c.normType === "FEATURE_FILM").length
                    : tab.id === "EPISODIC SERIES"
                    ? allCards.filter((c) => c.normType === "EPISODIC_SERIES").length
                    : allCards.filter((c) => c.normType === "FEATURE_CONCEPT").length;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                      activeFilter === tab.id
                        ? "bg-[#D4AF37] text-black font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105"
                        : "border border-zinc-800 bg-[#121212] text-zinc-400 hover:border-[#D4AF37] hover:text-white"
                    }`}
                  >
                    {tab.label} {count > 0 ? `(${count})` : ""}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Story Groups & Project Cards Presentation */}
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 space-y-20">
          {filteredCards.length === 0 ? (
            <div className="rounded-2xl border border-zinc-800 bg-[#121212] p-16 text-center font-mono text-zinc-400 space-y-4 max-w-xl mx-auto">
              <div className="flex justify-center">
                <div className="h-14 w-14 rounded-full border border-zinc-800 bg-black/60 flex items-center justify-center text-[#D4AF37]">
                  <Compass className="h-6 w-6 animate-spin" />
                </div>
              </div>
              <h3 className="font-serif text-2xl text-white font-medium">
                More stories are being developed.
              </h3>
              <p className="text-xs uppercase tracking-widest text-zinc-400 leading-relaxed">
                No active projects cataloged under &ldquo;{activeFilter}&rdquo; currently. New features and episodic concepts are added as treatments finalize.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setActiveFilter("ALL")}
                  className="rounded-full border border-[#D4AF37] bg-[#D4AF37]/10 px-6 py-2.5 text-xs font-mono uppercase tracking-widest text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition"
                >
                  View All Stories
                </button>
              </div>
            </div>
          ) : (
            populatedStoryGroups.map((group) => (
              <div key={group.id} className="space-y-8">
                {/* Story Group Header */}
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
                      {group.number} //
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-wide">
                      {group.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 hidden sm:inline-block">
                    {group.tagline}
                  </span>
                </div>

                {/* Grid of Cards for this Story Group */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {group.items.map((card, idx) => {
                    const targetRoute = getProjectDossierRoute(card);
                    return (
                      <motion.div
                        key={card.id || `card-${idx}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.06 }}
                      >
                        <Link
                          href={targetRoute}
                          onClick={() => {
                            router.push(targetRoute);
                          }}
                          className="group relative flex flex-col rounded-2xl overflow-hidden border border-zinc-800/80 bg-[#121212] transition-all duration-500 hover:border-[#D4AF37]/60 hover:shadow-[0_15px_50px_rgba(0,0,0,0.9)] justify-between cursor-pointer text-left block h-full"
                        >
                          {/* Top Poster Frame */}
                          <div>
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                              <img
                                src={card.posterUrl}
                                alt={card.title}
                                loading="lazy"
                                onError={(e) => {
                                  e.currentTarget.src = "/images/project-placeholder.svg";
                                }}
                                className={`h-full w-full object-cover filter contrast-[1.1] transition-transform duration-700 group-hover:scale-105 ${
                                  card.isBlurred ? "blur-md brightness-50" : ""
                                }`}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-black/40 pointer-events-none" />

                              {/* Clear Status Badge */}
                              <div className="absolute top-4 right-4 z-10 flex items-center space-x-2 rounded-full border border-zinc-700/80 bg-black/80 backdrop-blur-md px-3.5 py-1 pointer-events-none">
                                <span
                                  className={`h-2 w-2 rounded-full ${
                                    card.status === "IN PRODUCTION" || card.status === "RELEASED"
                                      ? "bg-[#D4AF37] animate-pulse"
                                      : card.status === "PRE-PRODUCTION"
                                      ? "bg-amber-400"
                                      : "bg-zinc-400"
                                  }`}
                                />
                                <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-200 font-bold">
                                  {card.status}
                                </span>
                              </div>

                              {/* Genre Tag */}
                              <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
                                <span className="rounded-full border border-zinc-700 bg-black/85 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
                                  {card.genre}
                                </span>
                              </div>
                            </div>

                            {/* Title & Description */}
                            <div className="p-7 space-y-3">
                              <h4 className="font-serif text-2xl font-bold text-white tracking-wide group-hover:text-[#D4AF37] transition">
                                {card.title}
                              </h4>
                              <p className="text-sm text-zinc-400 font-light leading-relaxed line-clamp-3">
                                {card.description}
                              </p>
                            </div>
                          </div>

                          {/* Footer & Open Cinematic Dossier Button */}
                          <div className="p-7 pt-0 space-y-4">
                            <div className="space-y-3 pt-4 border-t border-zinc-800/80">
                              {/* Stage / Milestone info */}
                              <div className="flex items-center justify-between text-xs font-mono">
                                <span className="text-zinc-500 uppercase tracking-wider text-[10px]">
                                  {card.isConcept ? "Genesis Concept" : "Development Stage"}
                                </span>
                                <span className="text-zinc-300 font-medium truncate max-w-[170px]">
                                  {card.developmentStage}
                                </span>
                              </div>

                              {/* Target Timeline */}
                              <div className="flex items-center justify-between text-xs font-mono">
                                <span className="text-zinc-500 uppercase tracking-wider text-[10px]">
                                  Premiere Target
                                </span>
                                <span className="text-[#D4AF37] font-semibold">
                                  {card.expectedCompletion}
                                </span>
                              </div>

                              {/* Universal Dossier CTA Button Visual */}
                              <div className="w-full flex items-center justify-center space-x-2 rounded-xl border border-zinc-800 bg-zinc-900/80 py-3 text-xs font-mono uppercase tracking-[0.2em] text-zinc-200 transition-all duration-300 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]/10 group-hover:text-[#D4AF37] group-hover:shadow-[0_0_20px_rgba(212,175,55,0.25)]">
                                <span>Open Cinematic Dossier</span>
                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
