"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import { initialPortfolioData } from "@/data/portfolioData";
import { getProjectDossierRoute } from "@/utils/projectRoutes";

export function FeaturedFrame() {
  const { data } = usePortfolio();
  const publicProjects = (data.projects || []).filter(
    (p) => !p.visibility || p.visibility === "public"
  );
  const project: any =
    (data as any).featuredProject ||
    publicProjects[0] ||
    (initialPortfolioData as any).featuredProject;

  if (!project) return null;

  return (
    <section
      id="featured"
      className="frame frame-paper relative overflow-hidden flex items-center justify-center py-20"
    >
      <div className="relative z-10 max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-20 w-full">
        {/* Header */}
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <span className="section-num text-ink block mb-4">N° 04 — Featured Production</span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-ink tracking-[-0.025em] leading-[1]">
              {project.title}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="glass-pill-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.3em]">
              {project.genre}
            </span>
            <span className="glass-pill-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.3em]">
              {project.status}
            </span>
          </div>
        </div>

        {/* Showcase — poster + synopsis */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative group overflow-hidden aspect-[2/3] bg-ink rounded-lg border border-ink/20 shadow-[0_24px_60px_rgba(22,22,22,0.22)]">
              <img
                src={project.posterUrl}
                alt={project.title}
                onError={(e) => { e.currentTarget.src = "/images/project-placeholder.svg"; }}
                className="w-full h-full object-cover filter grayscale contrast-110 transition-all duration-[1200ms] group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/30" />

              {/* Director's Field Monitor Viewfinder HUD */}
              <div className="pointer-events-none absolute inset-3 z-10">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#8A2BE2]" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#8A2BE2]" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#8A2BE2]" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#8A2BE2]" />
                <div className="flex items-center justify-between px-2 pt-1 font-mono text-[8px] uppercase tracking-[0.3em] text-bone/85">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8A2BE2] animate-pulse-dot" />
                    REC · 2.39:1
                  </span>
                  <span>50MM · T1.4</span>
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 z-10">
                <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone block">
                  A film by Denesh Satya Sai
                </span>
                <h3 className="font-display text-2xl text-bone mt-1 leading-tight">
                  {project.title}
                </h3>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p className="font-display text-3xl sm:text-4xl text-ink italic leading-[1.25] mb-6">
              &ldquo;{project.description}&rdquo;
            </p>
            <p className="font-sans text-base text-ink/70 leading-relaxed mb-8">
              {project.synopsis}
            </p>

            {project.themes && (
              <div className="mb-8">
                <span className="section-num text-ink/60 block mb-3">Themes</span>
                <div className="flex flex-wrap gap-2">
                  {project.themes.map((theme: any, i: number) => (
                    <span key={i} className="glass-pill-paper px-3 py-1.5 text-xs font-mono tracking-wide">
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <Link
              href={getProjectDossierRoute(project)}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-ink text-bone font-mono text-[10px] uppercase tracking-[0.3em] hover:bg-ink/85 transition"
            >
              Open Cinematic Dossier
              <span aria-hidden>→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
