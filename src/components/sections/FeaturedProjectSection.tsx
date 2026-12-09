"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Film, Calendar, CheckCircle2, Circle, ArrowRight, Sparkles } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { initialPortfolioData } from "@/data/portfolioData";
import { getProjectDossierRoute } from "@/utils/projectRoutes";

export function FeaturedProjectSection() {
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
      className="relative py-32 overflow-hidden aurora-bg"
    >
      {/* Top & bottom hairline separators */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/15 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <div className="section-num inline-flex items-center gap-2 mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>N° 01 — Featured Production</span>
            </div>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white tracking-[-0.02em] leading-[1]">
              {project.title}
            </h2>
          </div>

          <div className="mt-6 md:mt-0 flex items-center gap-3">
            <span className="glass-pill px-4 py-2 text-[#D4AF37] font-mono text-[10px] uppercase tracking-[0.3em] border border-[#D4AF37]/30">
              {project.genre}
            </span>
            <span className="glass-pill px-4 py-2 text-zinc-300 font-mono text-[10px] uppercase tracking-[0.3em]">
              {project.status}
            </span>
          </div>
        </motion.div>

        {/* Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative group glass-gold rounded-2xl overflow-hidden aspect-[2/3]">
              <img
                src={project.posterUrl}
                alt={`${project.title} — Official Poster`}
                onError={(e) => {
                  e.currentTarget.src = "/images/project-placeholder.svg";
                }}
                className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent opacity-85" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-2xl pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <span className="section-num block">A Film by Denesh Satya Sai</span>
                  <h3 className="font-display text-3xl text-white mt-2 leading-tight">
                    {project.title}
                  </h3>
                </div>
                <div className="h-11 w-11 rounded-full glass-pill flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Film className="w-4 h-4" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col"
          >
            <span className="section-num block mb-4">Synopsis · Vision</span>
            <p className="font-display text-3xl sm:text-4xl text-white leading-[1.25] mb-7 italic">
              &ldquo;{project.description}&rdquo;
            </p>
            <p className="font-sans text-base sm:text-lg text-zinc-400 leading-relaxed mb-10 max-w-2xl">
              {project.synopsis}
            </p>

            {project.themes && (
              <div className="mb-12">
                <span className="section-num block mb-4">Themes Explored</span>
                <div className="flex flex-wrap gap-2.5">
                  {project.themes.map((theme: any, i: number) => (
                    <span
                      key={i}
                      className="glass px-4 py-2 rounded-full text-xs font-mono text-zinc-200 tracking-wide"
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-white/5">
              <Link
                href={getProjectDossierRoute(project)}
                className="btn-gold group"
              >
                <span>Open Cinematic Dossier</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Characters */}
        {project.characters && project.characters.length > 0 && (
          <div className="mb-24">
            <div className="flex items-end justify-between mb-10">
              <h3 className="font-display text-3xl sm:text-4xl text-white leading-tight">
                Lead Characters
              </h3>
              <span className="section-num">Dramatis Personae</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.characters.map((char: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: index * 0.08 }}
                  className="glass-gold rounded-2xl p-8 transition group"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div>
                      <h4 className="font-display text-3xl text-white">
                        {char.name}
                      </h4>
                      <span className="font-mono text-[10px] text-[#D4AF37] uppercase tracking-[0.3em] block mt-2">
                        {char.role} · {char.actorOrArchetype}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-zinc-600 group-hover:text-[#D4AF37] transition">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="font-sans text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {char.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Stills */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mb-24">
            <div className="flex items-end justify-between mb-10">
              <h3 className="font-display text-3xl sm:text-4xl text-white leading-tight">
                Cinematic Stills
              </h3>
              <span className="section-num">Visual Palette</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {project.gallery.slice(0, 3).map((still: any, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.1 }}
                  className="group relative rounded-2xl overflow-hidden glass aspect-[16/10]"
                >
                  <img
                    src={still.imageUrl}
                    alt={still.title}
                    className="w-full h-full object-cover transition-transform duration-[1000ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="section-num block">Still N° 0{idx + 1}</span>
                    <p className="font-display text-xl text-white mt-1 leading-tight">
                      {still.title}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Timeline */}
        {project.timeline && (
          <div className="glass-gold rounded-3xl p-8 sm:p-12">
            <div className="flex items-center gap-3 mb-10">
              <Calendar className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-display text-3xl text-white">
                Development Timeline
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              {project.timeline.map((stage: any, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className={`relative rounded-xl p-5 transition ${
                    stage.completed
                      ? "border border-[#D4AF37]/40 bg-[#D4AF37]/5"
                      : "border border-white/5 bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] text-[#D4AF37] uppercase tracking-[0.3em]">
                      {stage.date}
                    </span>
                    {stage.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                    ) : (
                      <Circle className="w-4 h-4 text-zinc-500" />
                    )}
                  </div>
                  <h4 className="font-display text-xl text-white mb-2">
                    {stage.stage}
                  </h4>
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                    {stage.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
