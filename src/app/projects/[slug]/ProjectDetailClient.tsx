"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import { initialPortfolioData } from "@/data/portfolioData";
import { matchesSlug } from "@/utils/slugMatcher";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/sections/Footer";
import {
  Sparkles,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  Compass,
  Film,
  Users,
  Calendar,
  Clock,
  Feather,
  Mail,
  Send,
  CheckCircle2,
  Play,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Tv,
  ExternalLink,
  Shield,
  Layers,
} from "lucide-react";
import {
  normalizeProjectType,
  normalizeProjectStatus,
  getProjectSlug,
} from "@/utils/projectNormalization";
import {
  getProjectDossierRoute,
  getCanonicalProjectSlug,
  findProjectBySlug,
} from "@/utils/projectRoutes";


interface ProjectDetailClientProps {
  slug: string;
}

export function ProjectDetailClient({ slug }: ProjectDetailClientProps) {
  const { data, addMessage } = usePortfolio();

  // Modal & Form States
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMsg, setInquiryMsg] = useState("");
  const [isSent, setIsSent] = useState(false);

  // Video modal state
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  // Gallery lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Combine live dataset with initial fallbacks
  const allProjects = useMemo(() => {
    return data?.projects && data.projects.length > 0
      ? data.projects
      : initialPortfolioData.projects;
  }, [data?.projects]);

  const allConcepts = useMemo(() => {
    return data?.concepts && data.concepts.length > 0
      ? data.concepts
      : initialPortfolioData.concepts;
  }, [data?.concepts]);

  // Unified ordered slate for dynamic pagination (Previous / Next)
  const orderedSlate = useMemo(() => {
    const combined = [
      ...allProjects.map((p) => ({ ...p, isConcept: false })),
      ...allConcepts.map((c) => ({ ...c, isConcept: true })),
    ];
    const seen = new Set<string>();
    const uniqueList: any[] = [];
    for (const item of combined) {
      const s = getProjectSlug(item);
      if (!seen.has(s)) {
        seen.add(s);
        uniqueList.push(item);
      }
    }
    return uniqueList;
  }, [allProjects, allConcepts]);

  // Resolve matching item using central findProjectBySlug
  const resolved = useMemo(() => {
    return findProjectBySlug(slug, allProjects, allConcepts);
  }, [slug, allProjects, allConcepts]);

  const rawItem = resolved?.project;
  const isConcept = resolved?.isConcept ?? false;


  // Pagination indexes
  const currentIndex = useMemo(() => {
    if (!rawItem) return -1;
    const currentSlug = getProjectSlug(rawItem);
    return orderedSlate.findIndex((item) => getProjectSlug(item) === currentSlug);
  }, [orderedSlate, rawItem]);

  const prevProject = currentIndex > 0 ? orderedSlate[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < orderedSlate.length - 1
      ? orderedSlate[currentIndex + 1]
      : null;

  // Query gallery items associated strictly with this project
  const projectGallery = useMemo(() => {
    if (!rawItem) return [];
    const title = rawItem.title.toLowerCase();
    const currentSlug = getProjectSlug(rawItem);
    const gallery = (data?.gallery || initialPortfolioData.gallery || []).filter(
      (g) => !g.visibility || g.visibility === "public"
    );

    return gallery.filter((item) => {
      if (item.project && item.project.toLowerCase() === title) return true;
      if (!item.project) {
        if (
          (currentSlug === "untold-stories" || title.includes("untold")) &&
          (item.title.toLowerCase().includes("piano") ||
            item.title.toLowerCase().includes("twilight") ||
            item.title.toLowerCase().includes("untold"))
        ) {
          return true;
        }
        if (
          (currentSlug === "cursed-wings" || title.includes("cursed")) &&
          (item.title.toLowerCase().includes("cursed") || item.category === "Concept Art")
        ) {
          return true;
        }
        if (
          (currentSlug === "3-days-journey" ||
            currentSlug === "future-film" ||
            title.includes("3 days") ||
            title.includes("future")) &&
          (item.title.toLowerCase().includes("desert") ||
            item.title.toLowerCase().includes("highway") ||
            item.title.toLowerCase().includes("3 days"))
        ) {
          return true;
        }
        if (
          (currentSlug === "the-saviour" || title.includes("saviour")) &&
          item.title.toLowerCase().includes("saviour")
        ) {
          return true;
        }
      }
      return false;
    });
  }, [rawItem, data?.gallery]);

  // Related stories calculation (2-3 distinct projects)
  const relatedStories = useMemo(() => {
    if (!rawItem) return [];
    const currentSlug = getProjectSlug(rawItem);
    const combined = [
      ...allProjects.map((p) => ({ ...p, isConcept: false, normType: normalizeProjectType(p) })),
      ...allConcepts.map((c) => ({
        ...c,
        isConcept: true,
        normType: normalizeProjectType({ ...c, isConcept: true }),
      })),
    ];

    const currentNormType = normalizeProjectType(rawItem as any);

    // Filter out current item & duplicates
    const seen = new Set<string>([currentSlug]);
    const candidates = combined.filter((c) => {
      const s = getProjectSlug(c);
      if (seen.has(s)) return false;
      seen.add(s);
      return true;
    });

    // Sort matching type first
    return candidates
      .sort((a, b) => {
        if (a.normType === currentNormType && b.normType !== currentNormType) return -1;
        if (a.normType !== currentNormType && b.normType === currentNormType) return 1;
        return 0;
      })
      .slice(0, 3);
  }, [rawItem, allProjects, allConcepts]);

  // Handle Co-Development inquiry submission
  const handleInquirySubmit = (e: React.FormEvent, title: string) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail || !inquiryMsg) return;

    addMessage({
      name: inquiryName,
      email: inquiryEmail,
      subject: `Dossier Inquiry: ${title}`,
      message: inquiryMsg,
    });

    setIsSent(true);
    setInquiryName("");
    setInquiryEmail("");
    setInquiryMsg("");
    setTimeout(() => setIsSent(false), 5000);
  };

  // 404 / Dossier Not Found State
  if (!rawItem) {
    return (
      <div className="min-h-screen bg-[#090909] text-white selection:bg-[#D4AF37]/30 selection:text-white flex flex-col justify-between">
        <Navbar />
        <main className="pt-44 pb-32 max-w-3xl mx-auto px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-black/80 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
            <Compass className="w-4 h-4 animate-spin" />
            <span>DOSSIER NOT FOUND</span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl text-white font-light tracking-tight">
            Vault Record Empty
          </h1>
          <p className="font-sans text-base sm:text-lg text-zinc-400 font-light max-w-xl mx-auto leading-relaxed">
            The requested project or concept record is not cataloged in the studio archives, or has been marked confidential.
          </p>
          <div className="pt-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#D4AF37] bg-[#D4AF37] text-black font-mono text-xs uppercase tracking-[0.25em] font-bold hover:bg-transparent hover:text-[#D4AF37] transition shadow-[0_0_25px_rgba(212,175,55,0.3)]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>RETURN TO FULL PRODUCTION SLATE</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Normalized Project Meta
  const title = rawItem.title;
  const canonicalSlug = getProjectSlug(rawItem);
  const normType = normalizeProjectType(rawItem as any);
  const normStatus = normalizeProjectStatus(rawItem.status);
  const genre = (rawItem as any).genre || "";
  const tagline = (rawItem as any).tagline || "";
  const logline = (rawItem as any).logline || "";
  const synopsis =
    (rawItem as any).synopsis ||
    (rawItem as any).description ||
    (rawItem as any).premise ||
    "";
  const directorNotes =
    (rawItem as any).directorNotes || (rawItem as any).directorVision || "";
  const posterUrl =
    rawItem.posterUrl || (rawItem as any).heroBannerUrl || "/images/project-placeholder.svg";
  const heroBannerUrl = (rawItem as any).heroBannerUrl || posterUrl;

  const developmentStage =
    (rawItem as any).developmentStage ||
    (rawItem as any).mood ||
    "Screenplay Architecture";
  const expectedCompletion = (rawItem as any).expectedCompletion || "In Development";
  const isBlurred = (rawItem as any).isBlurred || false;

  // Optional arrays
  const cast = (rawItem as any).cast || [];
  const crew = (rawItem as any).crew || [];
  const worldBuilding = (rawItem as any).worldBuilding || [];
  const characters = (rawItem as any).characters || [];
  const timeline = (rawItem as any).timeline || [];
  const seasons = (rawItem as any).seasons || [];
  const episodes = (rawItem as any).episodes || [];
  const videos = (rawItem as any).videos || [];

  // Determine which sections exist
  const hasStory = Boolean(logline || synopsis);
  const hasVision = Boolean(directorNotes);
  const hasWorld = Boolean(worldBuilding.length > 0 || characters.length > 0);
  const hasEpisodes = Boolean(episodes.length > 0 || seasons.length > 0);
  const hasVideos = Boolean(videos.length > 0);
  const hasArchive = Boolean(projectGallery.length > 0);
  const hasTimeline = Boolean(timeline.length > 0);
  const hasCredits = Boolean(cast.length > 0 || crew.length > 0);
  const hasInquiry = Boolean(isConcept);

  // Project-Specific Visual Atmosphere Profile
  const atmosphere = useMemo(() => {
    switch (canonicalSlug) {
      case "cursed-wings":
        return {
          glowColor: "from-purple-950/40 via-zinc-950 to-[#090909]",
          accentTag: "DARK FANTASY & MYTHOLOGY",
          moodBorder: "border-purple-900/40",
          highlightText: "text-purple-400",
        };
      case "untold-stories":
        return {
          glowColor: "from-amber-950/40 via-zinc-950 to-[#090909]",
          accentTag: "INTIMATE RELATIONSHIP DRAMA",
          moodBorder: "border-[#D4AF37]/40",
          highlightText: "text-[#D4AF37]",
        };
      case "the-love":
        return {
          glowColor: "from-rose-950/40 via-zinc-950 to-[#090909]",
          accentTag: "DEVOTION & ENDURANCE",
          moodBorder: "border-rose-900/40",
          highlightText: "text-rose-400",
        };
      case "future-film":
      case "3-days-journey":
        return {
          glowColor: "from-amber-900/30 via-zinc-950 to-[#090909]",
          accentTag: "PSYCHOLOGICAL ROAD CHRONICLE",
          moodBorder: "border-amber-800/40",
          highlightText: "text-amber-400",
        };
      case "the-saviour":
        return {
          glowColor: "from-emerald-950/40 via-zinc-950 to-[#090909]",
          accentTag: "REDEMPTION & HIGH STAKES",
          moodBorder: "border-emerald-900/40",
          highlightText: "text-emerald-400",
        };
      case "brocode-dairies":
        return {
          glowColor: "from-blue-950/40 via-zinc-950 to-[#090909]",
          accentTag: "COMING-OF-AGE BROTHERHOOD",
          moodBorder: "border-blue-900/40",
          highlightText: "text-blue-400",
        };
      case "mayakona":
        return {
          glowColor: "from-violet-950/40 via-zinc-950 to-[#090909]",
          accentTag: "ANCIENT FOLKLORE & CONSCIENCE",
          moodBorder: "border-violet-900/40",
          highlightText: "text-violet-400",
        };
      default:
        return {
          glowColor: "from-[#18150c] via-zinc-950 to-[#090909]",
          accentTag: "AUTEUR SLATE ITEM",
          moodBorder: "border-[#D4AF37]/30",
          highlightText: "text-[#D4AF37]",
        };
    }
  }, [canonicalSlug]);

  // Type label display
  const typeDisplay =
    normType === "EPISODIC_SERIES"
      ? "EPISODIC SERIES"
      : normType === "FEATURE_CONCEPT"
      ? "FUTURE SLATE CONCEPT"
      : ((rawItem as any).projectType || "Feature Film").toUpperCase();

  return (
    <div
      className={`min-h-screen bg-[#090909] text-white selection:bg-[#D4AF37]/30 selection:text-white relative bg-gradient-to-b ${atmosphere.glowColor}`}
    >
      <Navbar />

      <main className="relative z-20 pt-28 sm:pt-32 pb-32">
        {/* Top Breadcrumbs & Previous/Next Quick Nav */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-8 flex items-center justify-between">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#A8A8A8] hover:text-[#D4AF37] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>RETURN TO FULL PRODUCTION SLATE</span>
          </Link>

          <div className="hidden md:flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-zinc-500">
            {prevProject && (
              <Link
                href={getProjectDossierRoute(prevProject)}
                className="hover:text-[#D4AF37] transition"
              >
                ← Prev
              </Link>
            )}
            {prevProject && nextProject && <span>•</span>}
            {nextProject && (
              <Link
                href={getProjectDossierRoute(nextProject)}
                className="hover:text-[#D4AF37] transition"
              >
                Next →
              </Link>
            )}
          </div>

        </div>

        {/* 1. DOSSIER HEADER */}
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-zinc-800">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.4em] text-[#D4AF37] flex items-center gap-2 font-bold">
                <Sparkles className="w-4 h-4" />
                <span>PROJECT DOSSIER // {typeDisplay}</span>
              </span>

              <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-none">
                {title}
              </h1>

              {/* Tagline */}
              {tagline && (
                <p className="font-serif italic text-2xl sm:text-3xl text-[#D4AF37] font-light max-w-3xl leading-relaxed mt-2">
                  &ldquo;{tagline}&rdquo;
                </p>
              )}

              {/* Gold Metadata Line */}
              <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs uppercase tracking-widest text-zinc-300">
                <span className="text-[#D4AF37] font-bold">{typeDisplay}</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-200">{normStatus}</span>
                {genre && (
                  <>
                    <span className="text-zinc-600">•</span>
                    <span className="text-zinc-400">{genre}</span>
                  </>
                )}
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-500">{atmosphere.accentTag}</span>
              </div>
            </div>

            {/* Quick Dossier Index Card */}
            <div className="p-6 rounded-2xl border border-zinc-800/80 bg-[#121212] lg:max-w-xs w-full space-y-3 shadow-xl shrink-0">
              <div className="flex justify-between items-center text-xs font-mono border-b border-zinc-800/60 pb-2.5">
                <span className="text-zinc-500 uppercase tracking-wider text-[10px]">Status</span>
                <span className="text-white font-bold">{normStatus}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono border-b border-zinc-800/60 pb-2.5">
                <span className="text-zinc-500 uppercase tracking-wider text-[10px]">
                  Current Stage
                </span>
                <span className="text-zinc-300 font-medium truncate max-w-[150px]">
                  {developmentStage}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-zinc-500 uppercase tracking-wider text-[10px]">Target</span>
                <span className="text-[#D4AF37] font-semibold">{expectedCompletion}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CINEMATIC HERO BANNER */}
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-10">
          <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/30 bg-[#121212] aspect-[21/9] sm:aspect-[24/9] shadow-[0_25px_80px_rgba(0,0,0,0.9)] group">
            <img
              src={heroBannerUrl}
              alt={title}
              onError={(e) => {
                e.currentTarget.src = "/images/project-placeholder.svg";
              }}
              className={`w-full h-full object-cover filter contrast-[1.1] transition-transform duration-1000 group-hover:scale-105 ${
                isBlurred ? "blur-xl brightness-50" : "brightness-[0.6]"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-black/50" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/80 via-transparent to-transparent" />

            {/* Blurred restricted notice if confidential concept */}
            {isBlurred && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <div className="p-3.5 rounded-full bg-black/80 border border-zinc-800 backdrop-blur-md">
                  <Film className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                  PRE-PRODUCTION ARCHIVE LOCKED
                </span>
                <p className="font-serif italic text-sm text-zinc-300 max-w-sm">
                  Visual assets and treatments are restricted during active co-development negotiations.
                </p>
              </div>
            )}

            {/* Bottom Caption Bar */}
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between z-10">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                  STUDIO ARCHIVE FRAME // {typeDisplay}
                </span>
                <p className="font-serif text-xl sm:text-2xl text-white font-medium mt-1">
                  {title}
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                <Film className="w-4 h-4 text-[#D4AF37]" />
                <span>CONFIDENTIAL PRODUCTION DOSSIER</span>
              </div>
            </div>
          </div>

          {/* Subtle Hero Scroll Indicator */}
          <div className="flex items-center justify-center pt-6 text-center">
            <a
              href="#story"
              className="inline-flex flex-col items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-500 hover:text-[#D4AF37] transition-colors"
            >
              <span>EXPLORE DOSSIER</span>
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              >
                <ArrowDown className="w-3 h-3 text-[#D4AF37]" />
              </motion.div>
            </a>
          </div>
        </section>

        {/* 3. IN-PAGE DOSSIER NAVIGATION PILL BAR */}
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-16 sticky top-20 z-30 pointer-events-none">
          <div className="flex items-center justify-center pointer-events-auto">
            <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-zinc-800 bg-[#090909]/90 backdrop-blur-xl p-1.5 shadow-2xl">
              {hasStory && (
                <a
                  href="#story"
                  className="px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                >
                  Story
                </a>
              )}
              {hasVision && (
                <a
                  href="#vision"
                  className="px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                >
                  Vision
                </a>
              )}
              {hasWorld && (
                <a
                  href="#world"
                  className="px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                >
                  World
                </a>
              )}
              {hasEpisodes && (
                <a
                  href="#episodes"
                  className="px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                >
                  Episodes
                </a>
              )}
              {hasArchive && (
                <a
                  href="#archive"
                  className="px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                >
                  Archive
                </a>
              )}
              {hasVideos && (
                <a
                  href="#watch"
                  className="px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                >
                  Watch
                </a>
              )}
              {hasTimeline && (
                <a
                  href="#status"
                  className="px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                >
                  Production
                </a>
              )}
              {hasCredits && (
                <a
                  href="#credits"
                  className="px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
                >
                  Credits
                </a>
              )}
              {hasInquiry && (
                <a
                  href="#inquiry"
                  className="px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37] hover:text-black transition font-semibold"
                >
                  Inquire
                </a>
              )}
            </div>
          </div>
        </section>

        {/* 4. THE STORY SECTION */}
        {hasStory && (
          <section id="story" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-24 scroll-mt-28">
            <div className="border-t border-zinc-800 pt-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#D4AF37] block font-bold mb-2">
                    01 // NARRATIVE FOUNDATION
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
                    The Story
                  </h2>
                </div>

                <div className="lg:col-span-8 space-y-8">
                  {logline && (
                    <div className="p-8 rounded-2xl border border-zinc-800 bg-[#121212] relative overflow-hidden">
                      <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#D4AF37]" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 block mb-2 font-bold">
                        LOGLINE
                      </span>
                      <p className="font-serif italic text-2xl sm:text-3xl text-zinc-100 font-light leading-relaxed">
                        &ldquo;{logline}&rdquo;
                      </p>
                    </div>
                  )}

                  {synopsis && (
                    <div className="space-y-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 block font-bold">
                        SYNOPSIS & TREATMENT
                      </span>
                      <p className="font-sans text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
                        {synopsis}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 5. THE VISION SECTION */}
        {hasVision && (
          <section id="vision" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-24 scroll-mt-28">
            <div className="border-t border-zinc-800 pt-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#D4AF37] block font-bold mb-2">
                    02 // CREATIVE INTENT
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
                    The Vision
                  </h2>
                </div>

                <div className="lg:col-span-8 space-y-6">
                  <div className="p-8 sm:p-10 rounded-2xl border border-zinc-800 bg-[#121212] space-y-4">
                    <div className="flex items-center gap-2.5">
                      <Feather className="w-5 h-5 text-[#D4AF37]" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                        DIRECTOR&apos;S NOTE
                      </span>
                    </div>
                    <p className="font-serif italic text-xl sm:text-2xl text-zinc-100 leading-relaxed font-light">
                      &ldquo;{directorNotes}&rdquo;
                    </p>
                    <div className="pt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                      DENESH SATYA SAI • AUTEUR STATEMENT
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 6. THE WORLD / CHARACTERS SECTION */}
        {hasWorld && (
          <section id="world" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-24 scroll-mt-28">
            <div className="border-t border-zinc-800 pt-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#D4AF37] block font-bold mb-2">
                    03 // UNIVERSE ARCHITECTURE
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
                    The World & Characters
                  </h2>
                </div>
              </div>

              {/* Characters Grid */}
              {characters.length > 0 && (
                <div className="space-y-6 mb-12">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                    Key Characters & Arcs
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {characters.map((char: any, idx: number) => (
                      <div
                        key={idx}
                        className="p-6 rounded-xl border border-zinc-800 bg-[#121212] space-y-2"
                      >
                        <h4 className="font-serif text-xl font-bold text-white">{char.name}</h4>
                        <p className="font-sans text-xs text-zinc-400 leading-relaxed">{char.arc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* World Building Grid */}
              {worldBuilding.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {worldBuilding.map((item: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-8 rounded-xl border border-zinc-800 bg-[#121212] space-y-3"
                    >
                      <h4 className="font-serif text-2xl text-white font-light">{item.title}</h4>
                      <p className="font-sans text-sm text-zinc-400 leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 7. EPISODES (for Series) */}
        {hasEpisodes && (
          <section id="episodes" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-24 scroll-mt-28">
            <div className="border-t border-zinc-800 pt-16 space-y-8">
              <div className="flex items-center gap-3">
                <Tv className="w-5 h-5 text-[#D4AF37]" />
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#D4AF37] block font-bold">
                    SERIES EPISODES & STRUCTURE
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
                    Seasons & Chapters
                  </h2>
                </div>
              </div>

              <div className="space-y-4">
                {episodes.map((ep: any) => (
                  <div
                    key={ep.id}
                    className="p-6 rounded-xl border border-zinc-800 bg-[#121212] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#D4AF37] font-bold">
                          EPISODE {ep.episodeNumber}
                        </span>
                        {ep.duration && (
                          <span className="font-mono text-[10px] text-zinc-500">
                            {ep.duration}
                          </span>
                        )}
                      </div>
                      <h4 className="font-serif text-xl font-medium text-white">{ep.title}</h4>
                      <p className="font-sans text-xs text-zinc-400 max-w-2xl">{ep.synopsis}</p>
                    </div>

                    {ep.videoUrl && (
                      <button
                        onClick={() => setActiveVideoUrl(ep.videoUrl)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-mono text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-black transition shrink-0"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Watch Clip</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 8. WATCH / SCREENING ROOM */}
        {hasVideos && (
          <section id="watch" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-24 scroll-mt-28">
            <div className="border-t border-zinc-800 pt-16">
              <div className="mb-10">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#D4AF37] block font-bold mb-2">
                  SCREENING ROOM
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
                  Trailers & Teasers
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((vid: any) => (
                  <div
                    key={vid.id}
                    onClick={() => setActiveVideoUrl(vid.url)}
                    className="group cursor-pointer rounded-xl overflow-hidden border border-zinc-800 bg-[#121212] p-4 space-y-3 hover:border-[#D4AF37]/60 transition"
                  >
                    <div className="aspect-video bg-black rounded-lg relative overflow-hidden flex items-center justify-center">
                      <Play className="w-10 h-10 text-[#D4AF37] transition-transform group-hover:scale-110" />
                    </div>
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-white font-medium">{vid.title}</span>
                      <span className="text-[#D4AF37]">{vid.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 9. VISUAL ARCHIVE */}
        {hasArchive && (
          <section id="archive" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-24 scroll-mt-28">
            <div className="border-t border-zinc-800 pt-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#D4AF37] block font-bold mb-2">
                    EXHIBITION ARCHIVE
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
                    Visual Archive: {title}
                  </h2>
                </div>

                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#D4AF37] hover:text-white transition border border-[#D4AF37]/40 hover:border-white rounded-full px-5 py-2.5 bg-[#D4AF37]/10 shrink-0"
                >
                  <span>Explore Full Gallery</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {projectGallery.map((item, idx) => (
                  <div
                    key={item.id || `arch-${idx}`}
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative cursor-pointer overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#121212] shadow-xl transition hover:border-[#D4AF37]/60"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-black relative">
                      <img
                        src={item.imageUrl}
                        alt={item.altText || item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter contrast-[1.08]"
                      />
                      <div className="absolute top-3 left-3 rounded bg-black/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-[#D4AF37] border border-zinc-800">
                        {item.category}
                      </div>
                    </div>

                    <div className="p-6 space-y-2">
                      <h4 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                      <div className="pt-3 flex items-center justify-between font-mono text-[10px] text-[#D4AF37] uppercase tracking-wider">
                        <span>{item.date || "Vault Record"}</span>
                        <span className="flex items-center gap-1 font-bold">
                          <Maximize2 className="h-3 w-3" />
                          <span>Inspect</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 10. TIMELINE / PRODUCTION ROADMAP */}
        {hasTimeline && (
          <section id="status" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-24 scroll-mt-28">
            <div className="border-t border-zinc-800 pt-16">
              <div className="p-10 rounded-2xl border border-zinc-800 bg-[#121212] space-y-8">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#D4AF37]" />
                  <h2 className="font-serif text-3xl text-white font-light">
                    Production Roadmap
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {timeline.map((stage: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-6 rounded-xl border ${
                        stage.completed
                          ? "border-[#D4AF37]/40 bg-[#D4AF37]/5"
                          : "border-zinc-800/80 bg-[#090909]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-xs text-[#D4AF37]">{stage.date}</span>
                        {stage.completed && <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />}
                      </div>
                      <h4 className="font-serif text-lg text-white font-medium mb-2">
                        {stage.stage}
                      </h4>
                      <p className="font-sans text-xs text-zinc-400 font-light">
                        {stage.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 11. CREDITS */}
        {hasCredits && (
          <section id="credits" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-24 scroll-mt-28">
            <div className="border-t border-zinc-800 pt-16">
              <div className="mb-10">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#D4AF37] block font-bold mb-2">
                  PRODUCTION ROSTER
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
                  Key Credits & Talent
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="p-6 rounded-xl border border-zinc-800 bg-[#121212] space-y-1">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                    WRITER • DIRECTOR
                  </span>
                  <h4 className="font-serif text-lg font-bold text-white">Denesh Satya Sai</h4>
                </div>

                {cast.map((actor: any) => (
                  <div
                    key={actor.id}
                    className="p-6 rounded-xl border border-zinc-800 bg-[#121212] space-y-1"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#D4AF37]">
                      CAST // as {actor.roleName}
                    </span>
                    <h4 className="font-serif text-lg font-bold text-white">{actor.name}</h4>
                  </div>
                ))}

                {crew.map((cr: any) => (
                  <div
                    key={cr.id}
                    className="p-6 rounded-xl border border-zinc-800 bg-[#121212] space-y-1"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                      {cr.department.toUpperCase()} // {cr.role}
                    </span>
                    <h4 className="font-serif text-lg font-bold text-white">{cr.name}</h4>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 12. CO-DEVELOPMENT INQUIRY (For Concepts) */}
        {hasInquiry && (
          <section id="inquiry" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-24 scroll-mt-28">
            <div className="border-t border-zinc-800 pt-16">
              <div className="rounded-2xl border border-zinc-800 bg-[#121212] p-8 sm:p-12 space-y-6 max-w-4xl mx-auto">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="font-serif text-3xl font-light text-white">
                    Inquire About Co-Development: {title}
                  </h3>
                </div>
                <p className="font-sans text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
                  Interested in exploring packaging, funding, or co-production options for{" "}
                  <strong className="text-white">{title}</strong>? Submit your details to connect
                  directly with the director.
                </p>

                <form onSubmit={(e) => handleInquirySubmit(e, title)} className="space-y-5 font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <input
                      type="text"
                      placeholder="Your Name / Studio"
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      className="w-full bg-[#090909] border border-zinc-800 rounded-lg px-4 py-3.5 text-sm focus:border-[#D4AF37] focus:outline-none transition text-white placeholder-zinc-600"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      className="w-full bg-[#090909] border border-zinc-800 rounded-lg px-4 py-3.5 text-sm focus:border-[#D4AF37] focus:outline-none transition text-white placeholder-zinc-600"
                    />
                  </div>
                  <textarea
                    placeholder="Proposal or co-production note..."
                    rows={4}
                    required
                    value={inquiryMsg}
                    onChange={(e) => setInquiryMsg(e.target.value)}
                    className="w-full bg-[#090909] border border-zinc-800 rounded-lg px-4 py-3.5 text-sm focus:border-[#D4AF37] focus:outline-none transition text-white placeholder-zinc-600 resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl border border-[#D4AF37] bg-[#D4AF37] text-black hover:bg-transparent hover:text-[#D4AF37] font-mono text-xs uppercase tracking-widest font-bold transition flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Transmit Co-Development Inquiry</span>
                  </button>
                </form>

                {isSent && (
                  <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF37] justify-center py-3 animate-fade-in bg-zinc-900/80 rounded-lg border border-zinc-800">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Inquiry transmitted successfully to Studio Archives.</span>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* 13. RELATED STORIES */}
        {relatedStories.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 mb-20">
            <div className="border-t border-zinc-800 pt-16">
              <div className="mb-10">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#D4AF37] block font-bold mb-2">
                  EXPLORE THE CANON
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-white font-light">
                  Related Stories
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedStories.map((relItem: any, idx: number) => (
                  <div
                    key={relItem.id || `rel-${idx}`}
                    className="group flex flex-col rounded-2xl overflow-hidden border border-zinc-800/80 bg-[#121212] transition-all hover:border-[#D4AF37]/50 justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] overflow-hidden bg-black relative">
                        <img
                          src={relItem.posterUrl || "/images/project-placeholder.svg"}
                          alt={relItem.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter contrast-[1.1]"
                        />

                        <div className="absolute top-3 right-3 rounded-full bg-black/80 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-zinc-300 border border-zinc-800">
                          {relItem.status}
                        </div>
                      </div>

                      <div className="p-6 space-y-2">
                        <h4 className="font-serif text-2xl font-bold text-white group-hover:text-[#D4AF37] transition">
                          {relItem.title}
                        </h4>
                        <p className="text-xs text-zinc-400 font-light line-clamp-2 leading-relaxed">
                          {relItem.logline || relItem.description || relItem.premise}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <Link
                        href={getProjectDossierRoute(relItem)}
                        className="w-full flex items-center justify-center space-x-2 rounded-xl border border-zinc-800 bg-zinc-900/80 py-3 text-xs font-mono uppercase tracking-[0.2em] text-zinc-200 transition group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]/10 group-hover:text-[#D4AF37]"
                      >
                        <span>Open Cinematic Dossier</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 14. PROJECT SLATE PAGINATION: PREVIOUS / NEXT PROJECT & RETURN TO SLATE */}
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-8 border-t border-zinc-800/80">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {prevProject ? (
              <Link
                href={getProjectDossierRoute(prevProject)}
                className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 hover:text-[#D4AF37] transition"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-[#D4AF37]" />
                <div className="text-left">
                  <span className="block text-[9px] text-zinc-500">← PREVIOUS PROJECT</span>
                  <span className="font-serif text-sm text-white group-hover:text-[#D4AF37] font-medium">
                    {prevProject.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            <Link
              href="/projects"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-zinc-800 bg-[#121212] text-zinc-300 font-mono text-xs uppercase tracking-[0.25em] hover:border-[#D4AF37] hover:text-[#D4AF37] transition shadow-xl shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>RETURN TO FULL PRODUCTION SLATE</span>
            </Link>

            {nextProject ? (
              <Link
                href={getProjectDossierRoute(nextProject)}
                className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 hover:text-[#D4AF37] transition text-right"
              >
                <div className="text-right">
                  <span className="block text-[9px] text-zinc-500">NEXT PROJECT →</span>
                  <span className="font-serif text-sm text-white group-hover:text-[#D4AF37] font-medium">
                    {nextProject.title}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#D4AF37]" />
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
          </div>
        </section>
      </main>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && projectGallery[lightboxIndex] && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 max-w-5xl w-full overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#121212] shadow-2xl flex flex-col max-h-[90vh]"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-[#0b0b0b]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#D4AF37] font-bold">
                  {title} // EXHIBITION FRAME {lightboxIndex + 1} OF {projectGallery.length}
                </span>
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white"
                >
                  <span>CLOSE [ESC]</span>
                  <X className="h-4 w-4 text-[#D4AF37]" />
                </button>
              </div>

              <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[45vh] max-h-[65vh]">
                <img
                  src={projectGallery[lightboxIndex].imageUrl}
                  alt={projectGallery[lightboxIndex].title}
                  className="max-h-[65vh] w-auto max-w-full object-contain"
                />

                {projectGallery.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + projectGallery.length) % projectGallery.length
                        )
                      }
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/80 border border-zinc-800 text-white hover:text-[#D4AF37]"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % projectGallery.length)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/80 border border-zinc-800 text-white hover:text-[#D4AF37]"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 bg-[#0c0c0c] border-t border-zinc-800 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-xl font-bold text-white">
                    {projectGallery[lightboxIndex].title}
                  </h4>
                  {projectGallery[lightboxIndex].description && (
                    <p className="text-xs text-zinc-400 mt-1">
                      {projectGallery[lightboxIndex].description}
                    </p>
                  )}
                </div>
                <span className="font-mono text-xs text-[#D4AF37]">
                  {projectGallery[lightboxIndex].category}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
