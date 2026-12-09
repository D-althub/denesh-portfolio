"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import { getProjectDossierRoute } from "@/utils/projectRoutes";

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const handleLeave = () => { mx.set(0); my.set(0); };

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

export function SlateFrame() {
  const { data } = usePortfolio();
  const projects = (data.projects || []).filter((p) => !p.visibility || p.visibility === "public");

  return (
    <section
      id="slate"
      className="frame-soft frame-ink relative overflow-hidden py-24"
    >
      <div className="max-w-[90rem] mx-auto px-6 sm:px-12 lg:px-20 w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="section-num block mb-4">N° 05 — Active Slate</span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-bone tracking-[-0.025em] leading-[1]">
              Stories <span className="italic">in motion</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-silver max-w-md leading-relaxed">
            Features and episodic cinema in active development — tracked here in real time
            from first draft to premiere.
          </p>
        </div>

        {/* 3D tilting grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{ perspective: "1200px" }}
        >
          {projects.slice(0, 6).map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.75, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard className="group relative flex flex-col overflow-hidden rounded-xl bg-ink-soft border border-white/8 h-full">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={project.posterUrl}
                    alt={project.title}
                    className="h-full w-full object-cover filter grayscale contrast-110 transition-all duration-[1200ms] group-hover:grayscale-0 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <div className="absolute top-4 right-4 glass-pill px-3 py-1.5 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-bone animate-pulse-dot" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone">
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="glass-pill px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.3em] text-silver">
                      {project.genre}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                  <div>
                    <h3 className="font-display text-2xl text-bone leading-tight group-hover:italic transition-all">
                      {project.title}
                    </h3>
                    <p className="font-sans text-sm text-silver leading-relaxed mt-2 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/5">
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-silver">
                          Progress
                        </span>
                        <span className="font-mono text-[10px] text-bone">
                          {project.progress}%
                        </span>
                      </div>
                      <div className="relative h-[2px] w-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${project.progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-y-0 left-0 bg-bone"
                        />
                      </div>
                    </div>

                    <Link
                      href={getProjectDossierRoute(project)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 border border-white/15 rounded-full font-mono text-[10px] uppercase tracking-[0.3em] text-silver hover:text-bone hover:border-bone transition"
                    >
                      Open Dossier
                      <span aria-hidden>→</span>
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
