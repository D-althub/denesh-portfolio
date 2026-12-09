"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import { ArrowRight } from "lucide-react";
import { getProjectDossierRoute } from "@/utils/projectRoutes";

// A 3D tilting card — mouse-reactive on hover
function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 20,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CurrentProjectsSection() {
  const { data } = usePortfolio();
  const projects = (data.projects || []).filter(
    (p) => !p.visibility || p.visibility === "public"
  );

  return (
    <section
      id="projects"
      className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Hairline dividers */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/15 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6"
        >
          <div className="max-w-2xl">
            <span className="section-num mb-5 block">
              N° 02 — Active Production Slate
            </span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white tracking-[-0.02em] leading-[1]">
              Current <span className="italic text-gold-gradient">Projects</span>
            </h2>
          </div>
          <p className="font-sans text-base text-zinc-400 max-w-sm leading-relaxed">
            Original features and episodic cinema in active development — tracked here
            in real time from first draft to premiere.
          </p>
        </motion.div>

        {/* 3D tilting grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" style={{ perspective: "1200px" }}>
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <TiltCard className="glass-gold group relative flex flex-col overflow-hidden rounded-2xl h-full">
                {/* Poster */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={project.posterUrl}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-[#0a0a0d]/20 to-transparent" />

                  {/* Live status pill */}
                  <div className="absolute top-4 right-4 flex items-center gap-2 glass-pill px-3 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37] animate-pulse-gold" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#D4AF37]">
                      {project.status}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4">
                    <span className="glass-pill px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-200">
                      {project.genre}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-7 space-y-6">
                  <div>
                    <h3 className="font-display text-3xl text-white group-hover:text-[#D4AF37] transition leading-tight">
                      {project.title}
                    </h3>
                    <p className="font-sans text-sm text-zinc-400 leading-relaxed mt-3 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-5 pt-5 border-t border-white/5">
                    {/* Progress */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-400">
                          Progress
                        </span>
                        <span className="font-mono text-[11px] text-[#D4AF37] font-bold">
                          {project.progress}%
                        </span>
                      </div>
                      <div className="relative h-[3px] w-full rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${project.progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#9A7B1C] via-[#D4AF37] to-[#F2D37A] shadow-[0_0_12px_rgba(212,175,55,0.6)]"
                        />
                      </div>
                    </div>

                    {/* Stage & Date */}
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="glass rounded-lg p-3">
                        <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-500">
                          Stage
                        </div>
                        <div className="text-zinc-200 truncate font-medium mt-1">
                          {project.developmentStage}
                        </div>
                      </div>
                      <div className="glass rounded-lg p-3">
                        <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-500">
                          Expected
                        </div>
                        <div className="text-[#D4AF37] font-medium mt-1">
                          {project.expectedCompletion}
                        </div>
                      </div>
                    </div>

                    <Link
                      href={getProjectDossierRoute(project)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full glass-pill py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-200 hover:text-[#D4AF37] transition"
                    >
                      <span>Open Dossier</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
