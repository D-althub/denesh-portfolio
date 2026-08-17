"use client";

import React, { useState, useMemo } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Project, DevelopingConcept } from "@/data/portfolioData";
import { Film, Plus, Edit2, Trash2, Eye, EyeOff, Lock, Check, X, Sparkles, Upload, AlertCircle, Layers } from "lucide-react";

export interface UnifiedWorkItem {
  id: string;
  title: string;
  genre: string;
  status: string;
  progress: number;
  description: string;
  developmentStage: string;
  expectedCompletion: string;
  posterUrl: string;
  directorNotes: string;
  visibility: "public" | "draft" | "private";
  isConcept: boolean;
}

export function ProjectsManager() {
  const {
    data,
    addProject,
    updateProject,
    deleteProject,
    addConcept,
    updateConcept,
    deleteConcept,
  } = usePortfolio();

  const { projects = [], concepts = [] } = data;

  const [activeFilter, setActiveFilter] = useState<"ALL" | "PRODUCTIONS" | "CONCEPTS">("ALL");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [uploadingPoster, setUploadingPoster] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const [formState, setFormState] = useState<Partial<UnifiedWorkItem>>({
    title: "",
    genre: "Feature Film // Drama",
    status: "Active Production",
    progress: 50,
    description: "",
    developmentStage: "Pre-Production / Casting",
    expectedCompletion: "Q4 2026",
    posterUrl: "/images/project-placeholder.svg",
    directorNotes: "",
    visibility: "public",
    isConcept: false,
  });

  // Combine projects and concepts into a unified list
  const allWorks = useMemo<UnifiedWorkItem[]>(() => {
    const normProjects: UnifiedWorkItem[] = projects.map((p) => ({
      id: p.id,
      title: p.title,
      genre: p.genre || "Feature Film",
      status: p.status || "Active Production",
      progress: p.progress ?? 50,
      description: p.logline || p.description || "",
      developmentStage: p.developmentStage || "Pre-Production",
      expectedCompletion: p.expectedCompletion || "Q4 2026",
      posterUrl: p.posterUrl || "/images/project-placeholder.svg",
      directorNotes: p.directorNotes || "",
      visibility: (p.visibility as any) || "public",
      isConcept: false,
    }));

    const normConcepts: UnifiedWorkItem[] = concepts.map((c) => ({
      id: c.id,
      title: c.title,
      genre: c.genre || "Genesis Concept",
      status: c.status || "In Research",
      progress: 30,
      description: c.premise || c.mood || "",
      developmentStage: c.mood || "Conceptual Research",
      expectedCompletion: "Future Slate",
      posterUrl: c.posterUrl || "/images/the-saviour.jpg",
      directorNotes: "",
      visibility: "public",
      isConcept: true,
    }));

    return [...normProjects, ...normConcepts];
  }, [projects, concepts]);

  // Filtered list based on active tab filter
  const displayedWorks = useMemo(() => {
    if (activeFilter === "PRODUCTIONS") {
      return allWorks.filter((w) => !w.isConcept);
    }
    if (activeFilter === "CONCEPTS") {
      return allWorks.filter((w) => w.isConcept);
    }
    return allWorks;
  }, [allWorks, activeFilter]);

  const handleEdit = (w: UnifiedWorkItem) => {
    setEditingId(w.id);
    setFormState({ ...w });
    setIsCreating(false);
    setUploadError(null);
  };

  const handleStartCreate = () => {
    setIsCreating(true);
    setEditingId(null);
    setUploadError(null);
    setFormState({
      id: `work-${Date.now()}`,
      title: "",
      genre: "Feature Film // Drama",
      status: "Active Production",
      progress: 50,
      description: "",
      developmentStage: "Pre-Production / Casting",
      expectedCompletion: "Q4 2026",
      posterUrl: "/images/project-placeholder.svg",
      directorNotes: "",
      visibility: "public",
      isConcept: false,
    });
  };

  const handlePosterUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingPoster(true);
    setUploadError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Poster upload failed. Check server permissions.");
      }

      const json = await res.json();
      if (json.success && json.url) {
        setFormState((prev) => ({
          ...prev,
          posterUrl: json.url,
        }));
      } else {
        throw new Error(json.error || "Unknown upload error");
      }
    } catch (err: any) {
      setUploadError(err.message || "Failed to upload poster image.");
    } finally {
      setUploadingPoster(false);
    }
  };

  const saveWithVisibility = (targetVisibility: "public" | "draft" | "private") => {
    if (!formState.title) return;

    const isConcept = formState.isConcept || false;

    if (isCreating) {
      const newId = formState.id || `${isConcept ? "concept" : "project"}-${Date.now()}`;
      if (isConcept) {
        addConcept({
          id: newId,
          title: formState.title || "Untitled Concept",
          genre: formState.genre || "Genesis Concept",
          status: formState.status || "In Research",
          premise: formState.description || "",
          mood: formState.developmentStage || "Conceptual Research",
          posterUrl: formState.posterUrl || "/images/the-saviour.jpg",
          isBlurred: false,
        });
      } else {
        addProject({
          id: newId,
          title: formState.title || "Untitled Production",
          status: formState.status || "In Development",
          genre: formState.genre || "Feature Film",
          progress: Number(formState.progress) || 0,
          description: formState.description || "",
          developmentStage: formState.developmentStage || "Development",
          expectedCompletion: formState.expectedCompletion || "TBA",
          posterUrl: formState.posterUrl || "/images/project-placeholder.svg",
          directorNotes: formState.directorNotes || "",
          visibility: targetVisibility,
        });
      }
    } else if (editingId) {
      if (isConcept) {
        updateConcept(editingId, {
          title: formState.title,
          genre: formState.genre,
          status: formState.status,
          premise: formState.description,
          mood: formState.developmentStage,
          posterUrl: formState.posterUrl,
        });
      } else {
        updateProject(editingId, {
          title: formState.title,
          genre: formState.genre,
          status: formState.status,
          progress: Number(formState.progress) || 0,
          description: formState.description,
          developmentStage: formState.developmentStage,
          expectedCompletion: formState.expectedCompletion,
          posterUrl: formState.posterUrl,
          directorNotes: formState.directorNotes,
          visibility: targetVisibility,
        });
      }
    }

    setEditingId(null);
    setIsCreating(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveWithVisibility(formState.visibility || "public");
  };

  const handleDelete = (w: UnifiedWorkItem) => {
    if (confirm(`Delete "${w.title}" from studio slate?`)) {
      if (w.isConcept) {
        deleteConcept(w.id);
      } else {
        deleteProject(w.id);
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsCreating(false);
    setUploadError(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
            <Film className="h-6 w-6 text-[#D4AF37]" />
            <span>THEATRICAL PRODUCTIONS CANON</span>
          </h2>
          <p className="font-mono text-xs text-zinc-400 mt-1 uppercase tracking-wider">
            Manage all feature films, web series, and genesis concepts (`{allWorks.length}` total works).
          </p>
        </div>

        {!isCreating && !editingId && (
          <button
            onClick={handleStartCreate}
            className="flex items-center gap-2 rounded-lg border border-[#D4AF37] bg-[#D4AF37] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-black shadow-[0_0_20px_rgba(212,175,55,0.4)] transition hover:bg-transparent hover:text-[#D4AF37]"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Work</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      {!isCreating && !editingId && (
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setActiveFilter("ALL")}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs uppercase tracking-wider transition ${
              activeFilter === "ALL"
                ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37] font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                : "border-zinc-800 bg-black/60 text-zinc-400 hover:border-zinc-700 hover:text-white"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>All Works ({allWorks.length})</span>
          </button>

          <button
            onClick={() => setActiveFilter("PRODUCTIONS")}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs uppercase tracking-wider transition ${
              activeFilter === "PRODUCTIONS"
                ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37] font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                : "border-zinc-800 bg-black/60 text-zinc-400 hover:border-zinc-700 hover:text-white"
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            <span>Feature Films & Series ({projects.length})</span>
          </button>

          <button
            onClick={() => setActiveFilter("CONCEPTS")}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs uppercase tracking-wider transition ${
              activeFilter === "CONCEPTS"
                ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37] font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                : "border-zinc-800 bg-black/60 text-zinc-400 hover:border-zinc-700 hover:text-white"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Genesis Concepts ({concepts.length})</span>
          </button>
        </div>
      )}

      {/* Editor / Form Modal */}
      {(isCreating || editingId) && (
        <form onSubmit={handleSave} className="rounded-xl border border-[#D4AF37]/50 bg-[#121212] p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
              {isCreating ? "NEW DOSSIER ENTRY" : `EDITING // ${formState.title}`}
            </span>
            <button type="button" onClick={handleCancel} className="text-zinc-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Classification Type
              </label>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setFormState({ ...formState, isConcept: false })}
                  className={`py-2 px-3 rounded border font-mono text-xs uppercase tracking-wider transition ${
                    !formState.isConcept
                      ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37] font-bold"
                      : "border-zinc-800 bg-black text-zinc-400"
                  }`}
                >
                  Feature Film / Series
                </button>
                <button
                  type="button"
                  onClick={() => setFormState({ ...formState, isConcept: true })}
                  className={`py-2 px-3 rounded border font-mono text-xs uppercase tracking-wider transition ${
                    formState.isConcept
                      ? "border-amber-400 bg-amber-400/20 text-amber-300 font-bold"
                      : "border-zinc-800 bg-black text-zinc-400"
                  }`}
                >
                  Genesis Concept
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Production Title *
              </label>
              <input
                type="text"
                required
                value={formState.title || ""}
                onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                className="w-full rounded border border-zinc-800 bg-black px-4 py-2.5 font-mono text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                placeholder="e.g. Untold Stories"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Genre / Classification
              </label>
              <input
                type="text"
                value={formState.genre || ""}
                onChange={(e) => setFormState({ ...formState, genre: e.target.value })}
                className="w-full rounded border border-zinc-800 bg-black px-4 py-2.5 font-mono text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                placeholder="Feature Film // Psychological Drama"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Production Status
              </label>
              <input
                type="text"
                value={formState.status || ""}
                onChange={(e) => setFormState({ ...formState, status: e.target.value })}
                className="w-full rounded border border-zinc-800 bg-black px-4 py-2.5 font-mono text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                placeholder="Active Production / Post-Production"
              />
            </div>

            {!formState.isConcept && (
              <div className="space-y-2">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                  Development Progress ({formState.progress || 0}%)
                </label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={formState.progress || 0}
                  onChange={(e) => setFormState({ ...formState, progress: Number(e.target.value) })}
                  className="w-full accent-[#D4AF37] cursor-pointer mt-2"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Current Milestone / Mood
              </label>
              <input
                type="text"
                value={formState.developmentStage || ""}
                onChange={(e) => setFormState({ ...formState, developmentStage: e.target.value })}
                className="w-full rounded border border-zinc-800 bg-black px-4 py-2.5 font-mono text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                placeholder="Screenplay Finalization / Principal Photography"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Target Release / Timeline
              </label>
              <input
                type="text"
                value={formState.expectedCompletion || ""}
                onChange={(e) => setFormState({ ...formState, expectedCompletion: e.target.value })}
                className="w-full rounded border border-zinc-800 bg-black px-4 py-2.5 font-mono text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                placeholder="Q4 2026 / Festival Slate"
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Logline / Premise Synopsis
              </label>
              <textarea
                rows={3}
                value={formState.description || ""}
                onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                className="w-full rounded border border-zinc-800 bg-black px-4 py-2.5 font-mono text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                placeholder="Brief narrative premise..."
              />
            </div>

            {/* Poster Upload & URL */}
            <div className="space-y-3 sm:col-span-2 rounded-lg border border-zinc-800/80 bg-black/60 p-4">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-300 font-bold">
                Poster Artwork (`Upload Poster` or URL)
              </label>
              <div className="flex flex-col sm:flex-row gap-3 items-center">
                <input
                  type="text"
                  value={formState.posterUrl || ""}
                  onChange={(e) => setFormState({ ...formState, posterUrl: e.target.value })}
                  className="flex-1 w-full rounded border border-zinc-800 bg-black px-4 py-2 font-mono text-xs text-white focus:border-[#D4AF37] focus:outline-none"
                  placeholder="/images/project-placeholder.svg"
                />
                <label className="flex items-center gap-2 rounded border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black cursor-pointer transition shrink-0">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploadingPoster ? "Uploading..." : "Upload Poster File"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePosterUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Poster Preview */}
              {formState.posterUrl && (
                <div className="mt-2 relative aspect-[16/10] w-36 overflow-hidden rounded border border-zinc-700 bg-black">
                  <img
                    src={formState.posterUrl}
                    alt="Poster Preview"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/images/project-placeholder.svg";
                    }}
                  />
                </div>
              )}

              {uploadError && (
                <p className="text-xs font-mono text-red-400 flex items-center gap-1.5 pt-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{uploadError}</span>
                </p>
              )}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Visibility Status
              </label>
              <div className="grid grid-cols-3 gap-4 pt-1">
                {(["public", "draft", "private"] as const).map((status) => (
                  <button
                    type="button"
                    key={status}
                    onClick={() => setFormState({ ...formState, visibility: status })}
                    className={`flex items-center justify-center gap-2 rounded border py-3 px-4 font-mono text-xs uppercase tracking-wider transition ${
                      formState.visibility === status
                        ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37] font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                        : "border-zinc-800 bg-black text-zinc-400 hover:border-zinc-600"
                    }`}
                  >
                    {status === "public" && <Eye className="h-4 w-4" />}
                    {status === "draft" && <EyeOff className="h-4 w-4" />}
                    {status === "private" && <Lock className="h-4 w-4" />}
                    <span>{status}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Workflow Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-800">
            <button
              type="button"
              onClick={handleCancel}
              className="rounded border border-zinc-700 bg-zinc-900 px-6 py-2.5 font-mono text-xs uppercase tracking-wider text-zinc-300 hover:border-white transition"
            >
              Cancel
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => saveWithVisibility("draft")}
                className="flex items-center gap-2 rounded border border-amber-500/60 bg-amber-950/40 px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-amber-300 hover:bg-amber-500 hover:text-black transition"
              >
                <EyeOff className="h-4 w-4" />
                <span>Save Draft (Hidden)</span>
              </button>

              <button
                type="button"
                onClick={() => saveWithVisibility("public")}
                className="flex items-center gap-2 rounded border border-[#D4AF37] bg-[#D4AF37] px-8 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-black shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:bg-transparent hover:text-[#D4AF37] transition"
              >
                <Check className="h-4 w-4" />
                <span>Publish to Live Site</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Projects & Concepts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayedWorks.map((w) => {
          const visibility = w.visibility || "public";
          return (
            <div
              key={w.id}
              className="group relative flex flex-col justify-between rounded-xl border border-zinc-800 bg-[#121212] p-6 transition hover:border-zinc-700 space-y-6 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-16 w-12 overflow-hidden rounded border border-zinc-800 bg-black shrink-0">
                    <img src={w.posterUrl} alt={w.title} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition">
                        {w.title}
                      </h3>
                      {w.isConcept && (
                        <span className="rounded bg-amber-500/20 border border-amber-500/40 px-2 py-0.5 font-mono text-[9px] uppercase text-amber-300 font-bold">
                          Concept
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-xs text-zinc-400 mt-1">{w.genre}</p>
                    <p className="font-mono text-[10px] text-[#D4AF37] mt-0.5">{w.status}</p>
                  </div>
                </div>

                {/* Visibility Badge */}
                <div className="shrink-0">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase font-bold tracking-wider border ${
                      visibility === "public"
                        ? "border-emerald-500/40 bg-emerald-950/40 text-emerald-300"
                        : visibility === "draft"
                        ? "border-amber-500/40 bg-amber-950/40 text-amber-300"
                        : "border-red-500/40 bg-red-950/40 text-red-300"
                    }`}
                  >
                    {visibility === "public" && <Eye className="h-3 w-3" />}
                    {visibility === "draft" && <EyeOff className="h-3 w-3" />}
                    {visibility === "private" && <Lock className="h-3 w-3" />}
                    <span>{visibility}</span>
                  </span>
                </div>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">{w.description}</p>

              {/* Progress Bar (or Concept Stage) */}
              <div className="space-y-1.5 pt-2 border-t border-zinc-800/80">
                <div className="flex justify-between items-center text-[10px] font-mono uppercase text-zinc-400">
                  <span>Stage: {w.developmentStage}</span>
                  <span className="text-[#D4AF37] font-bold">{w.isConcept ? "Genesis" : `${w.progress}%`}</span>
                </div>
                <div className="h-1 w-full rounded-full bg-zinc-900 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#D4AF37]"
                    style={{ width: `${w.isConcept ? 35 : w.progress}%` }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  {visibility !== "public" ? (
                    <button
                      onClick={() => {
                        if (w.isConcept) {
                          updateConcept(w.id, { isBlurred: false });
                        } else {
                          updateProject(w.id, { visibility: "public" });
                        }
                      }}
                      className="flex items-center gap-1.5 rounded border border-[#D4AF37]/60 bg-[#D4AF37]/15 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-bold transition"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Publish</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        if (!w.isConcept) {
                          updateProject(w.id, { visibility: "draft" });
                        }
                      }}
                      className="flex items-center gap-1.5 rounded border border-amber-500/40 bg-amber-950/30 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-amber-300 hover:border-amber-400 transition"
                    >
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Unpublish</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEdit(w)}
                    className="flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-3 py-1.5 font-mono text-xs uppercase text-zinc-300 hover:border-[#D4AF37] hover:text-white transition"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(w)}
                    className="flex items-center gap-1 rounded border border-red-900/50 bg-red-950/30 px-3 py-1.5 font-mono text-xs uppercase text-red-400 hover:bg-red-600 hover:text-white transition"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
