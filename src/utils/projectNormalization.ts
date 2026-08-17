import { slugify } from "./slugMatcher";
import { getCanonicalProjectSlug } from "./projectRoutes";

export type NormalizedType =
  | "FEATURE_FILM"
  | "EPISODIC_SERIES"
  | "FEATURE_CONCEPT";

export type NormalizedStatus =
  | "RELEASED"
  | "IN PRODUCTION"
  | "PRE-PRODUCTION"
  | "IN DEVELOPMENT"
  | "IN WRITING"
  | "CONCEPT"
  | "SCRIPT"
  | "UPCOMING"
  | "ARCHIVED";

export type StoryGroupId =
  | "films"
  | "series"
  | "upcoming"
  | "developing"
  | "concepts"
  | "script";

export interface StoryGroupMeta {
  id: StoryGroupId;
  number: string;
  title: string;
  tagline: string;
}

export const STORY_GROUPS_META: StoryGroupMeta[] = [
  {
    id: "films",
    number: "01",
    title: "FILMS",
    tagline: "Feature films and active cinematic productions",
  },
  {
    id: "series",
    number: "02",
    title: "SERIES",
    tagline: "Episodic universes and limited series chronicles",
  },
  {
    id: "upcoming",
    number: "03",
    title: "UPCOMING",
    tagline: "Productions actively moving toward principal photography",
  },
  {
    id: "developing",
    number: "04",
    title: "DEVELOPING",
    tagline: "Stories currently being written, structured and developed",
  },
  {
    id: "concepts",
    number: "05",
    title: "CONCEPTS",
    tagline: "Early-stage ideas, world architecture and genesis concepts",
  },
  {
    id: "script",
    number: "06",
    title: "SCRIPT ONLY",
    tagline: "Completed screenplays and literary cinematic treatments",
  },
];

/**
 * Normalizes project type across all variations and inputs
 */
export function normalizeProjectType(
  item: {
    projectType?: string;
    type?: string;
    category?: string;
    genre?: string;
    isConcept?: boolean;
  } | string
): NormalizedType {
  if (typeof item === "string") {
    const raw = item.toLowerCase().trim();
    if (
      raw.includes("concept") ||
      raw.includes("idea") ||
      raw.includes("incubator")
    ) {
      return "FEATURE_CONCEPT";
    }
    if (
      raw.includes("series") ||
      raw.includes("episodic") ||
      raw.includes("web_series") ||
      raw.includes("web-series") ||
      raw.includes("tv")
    ) {
      return "EPISODIC_SERIES";
    }
    return "FEATURE_FILM";
  }

  if (item.isConcept) return "FEATURE_CONCEPT";

  const raw = `${item.projectType || ""} ${item.type || ""} ${item.category || ""} ${item.genre || ""}`.toLowerCase();

  if (
    raw.includes("concept") ||
    raw.includes("idea") ||
    raw.includes("incubator") ||
    raw.includes("premise")
  ) {
    return "FEATURE_CONCEPT";
  }

  if (
    raw.includes("series") ||
    raw.includes("episodic") ||
    raw.includes("web_series") ||
    raw.includes("web-series") ||
    raw.includes("tv") ||
    raw.includes("show")
  ) {
    return "EPISODIC_SERIES";
  }

  return "FEATURE_FILM";
}

/**
 * Normalizes project status into clean, filmmaker-focused standard status
 */
export function normalizeProjectStatus(rawStatus?: string): NormalizedStatus {
  if (!rawStatus) return "IN DEVELOPMENT";
  const s = rawStatus.toUpperCase().trim();

  if (s.includes("RELEASED") || s.includes("COMPLETE") || s.includes("COMPLETED")) {
    return "RELEASED";
  }
  if (s.includes("PRODUCTION") && !s.includes("PRE")) {
    return "IN PRODUCTION";
  }
  if (s.includes("PRE-PRODUCTION") || s.includes("PRE PRODUCTION") || s.includes("PREPRODUCTION")) {
    return "PRE-PRODUCTION";
  }
  if (s.includes("WRITING") || s.includes("SCREENPLAY") || s.includes("DRAFT")) {
    return "IN WRITING";
  }
  if (s.includes("CONCEPT") || s.includes("IDEA") || s.includes("INCUBATOR")) {
    return "CONCEPT";
  }
  if (s.includes("SCRIPT")) {
    return "SCRIPT";
  }
  if (s.includes("UPCOMING") || s.includes("SLATE")) {
    return "UPCOMING";
  }
  if (s.includes("ARCHIVE") || s.includes("VAULT")) {
    return "ARCHIVED";
  }
  if (s.includes("DEVELOP")) {
    return "IN DEVELOPMENT";
  }

  return "IN DEVELOPMENT";
}

/**
 * Categorizes a project into its creative story group
 */
export function getStoryGroup(item: {
  projectType?: string;
  type?: string;
  category?: string;
  genre?: string;
  status?: string;
  isConcept?: boolean;
}): StoryGroupId {
  const normType = normalizeProjectType(item);
  const normStatus = normalizeProjectStatus(item.status);

  // Concepts group
  if (normType === "FEATURE_CONCEPT" || normStatus === "CONCEPT" || item.isConcept) {
    return "concepts";
  }

  // Script Only group
  if (normStatus === "SCRIPT") {
    return "script";
  }

  // Series group
  if (normType === "EPISODIC_SERIES") {
    return "series";
  }

  return "films";
}


/**
 * Returns a stable, canonical slug for any project or concept
 */
export function getProjectSlug(item: {
  id?: string;
  slug?: string;
  title?: string;
}): string {
  return getCanonicalProjectSlug(item);
}


