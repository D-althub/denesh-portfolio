import { slugify, matchesSlug } from "./slugMatcher";
import { Project, DevelopingConcept, initialPortfolioData } from "@/data/portfolioData";

/**
 * Centralized Project-to-Dedicated-Page Route Registry
 * Maps every known project ID, slug, and title variation to its exact canonical dossier URL.
 */
export const PROJECT_PAGE_ROUTES: Record<string, string> = {
  // Films & Series
  "untold-stories": "/projects/untold-stories",
  "untold": "/projects/untold-stories",
  "untold-stories-feature": "/projects/untold-stories",

  "cursed-wings": "/projects/cursed-wings",
  "cursed-wings-series": "/projects/cursed-wings",
  "cursed": "/projects/cursed-wings",

  "the-love": "/projects/the-love",
  "love": "/projects/the-love",

  "future-film": "/projects/future-film",
  "future": "/projects/future-film",

  "3-days-journey": "/projects/3-days-journey",
  "3-days": "/projects/3-days-journey",
  "three-days-journey": "/projects/3-days-journey",

  // Developing Concepts
  "the-saviour": "/projects/the-saviour",
  "saviour": "/projects/the-saviour",
  "the-savior": "/projects/the-saviour",
  "savior": "/projects/the-saviour",

  "brocode-dairies": "/projects/brocode-dairies",
  "brocode-diaries": "/projects/brocode-dairies",
  "brocode": "/projects/brocode-dairies",

  "mayakona": "/projects/mayakona",
};

/**
 * Explicit Legacy Alias Mappings to Canonical Slugs
 */
export const LEGACY_PROJECT_ALIASES: Record<string, string> = {
  "cursed-wings-series": "cursed-wings",
  "cursed": "cursed-wings",
  "untold": "untold-stories",
  "untold-stories-feature": "untold-stories",
  "love": "the-love",
  "future": "future-film",
  "3-days": "3-days-journey",
  "three-days-journey": "3-days-journey",
  "saviour": "the-saviour",
  "the-savior": "the-saviour",
  "savior": "the-saviour",
  "brocode-diaries": "brocode-dairies",
  "brocode": "brocode-dairies",
};

/**
 * Resolves the canonical URL slug for any project, concept, or identifier.
 * Priority:
 * 1. project.slug
 * 2. project.id
 * 3. project.title
 * Normalizes using slugify with full legacy alias support.
 */
export function getCanonicalProjectSlug(
  projectOrIdentifier?:
    | { id?: string; slug?: string; title?: string }
    | string
    | null
): string {
  if (!projectOrIdentifier) return "";

  if (typeof projectOrIdentifier === "string") {
    const s = slugify(projectOrIdentifier);
    if (!s) return "";
    if (LEGACY_PROJECT_ALIASES[s]) {
      return LEGACY_PROJECT_ALIASES[s];
    }
    if (PROJECT_PAGE_ROUTES[s]) {
      return PROJECT_PAGE_ROUTES[s].replace("/projects/", "");
    }
    return s;
  }

  // Object case: Priority 1: slug, Priority 2: id, Priority 3: title
  if (projectOrIdentifier.slug) {
    const s = slugify(projectOrIdentifier.slug);
    if (s) {
      if (LEGACY_PROJECT_ALIASES[s]) {
        return LEGACY_PROJECT_ALIASES[s];
      }
      if (PROJECT_PAGE_ROUTES[s]) {
        return PROJECT_PAGE_ROUTES[s].replace("/projects/", "");
      }
      return s;
    }
  }

  if (projectOrIdentifier.id) {
    const idSlug = slugify(projectOrIdentifier.id);
    if (idSlug) {
      if (LEGACY_PROJECT_ALIASES[idSlug]) {
        return LEGACY_PROJECT_ALIASES[idSlug];
      }
      if (PROJECT_PAGE_ROUTES[idSlug]) {
        return PROJECT_PAGE_ROUTES[idSlug].replace("/projects/", "");
      }
    }
  }

  if (projectOrIdentifier.title) {
    const titleSlug = slugify(projectOrIdentifier.title);
    if (titleSlug) {
      if (LEGACY_PROJECT_ALIASES[titleSlug]) {
        return LEGACY_PROJECT_ALIASES[titleSlug];
      }
      if (PROJECT_PAGE_ROUTES[titleSlug]) {
        return PROJECT_PAGE_ROUTES[titleSlug].replace("/projects/", "");
      }
    }
  }

  // Fallback to normalized id or title if not found in alias maps
  if (projectOrIdentifier.id) {
    return slugify(projectOrIdentifier.id);
  }
  if (projectOrIdentifier.title) {
    return slugify(projectOrIdentifier.title);
  }

  return "";
}

/**
 * Universal Dossier Navigation Resolver
 * Accepts a project object, slug string, id string, or title string.
 * Normalizes the input and resolves to the exact canonical dossier URL: /projects/[canonicalSlug]
 */
export function getProjectDossierRoute(
  projectOrIdentifier?:
    | { id?: string; slug?: string; title?: string }
    | string
    | null
): string {
  if (!projectOrIdentifier) {
    return "/projects";
  }

  const canonicalSlug = getCanonicalProjectSlug(projectOrIdentifier);

  if (!canonicalSlug) {
    return "/projects";
  }

  return `/projects/${canonicalSlug}`;
}

/**
 * Backward-compatible alias for getProjectDossierRoute
 */
export const getProjectRoute = getProjectDossierRoute;

export interface ResolvedProject {
  project: Project | DevelopingConcept;
  isConcept: boolean;
  canonicalSlug: string;
}

/**
 * Shared Project Resolver
 * Resolves a URL slug into the exact matching project or concept from live state or fallbacks.
 * Searches projects first, then concepts.
 */
export function findProjectBySlug(
  slugOrIdentifier: string,
  projects?: Project[],
  concepts?: DevelopingConcept[]
): ResolvedProject | null {
  if (!slugOrIdentifier) return null;

  const targetCanonicalSlug = getCanonicalProjectSlug(slugOrIdentifier);
  if (!targetCanonicalSlug) return null;

  const projectList = projects && projects.length > 0 ? projects : initialPortfolioData.projects;
  const conceptList = concepts && concepts.length > 0 ? concepts : initialPortfolioData.concepts;

  // 1. Search in projects collection first
  for (const p of projectList) {
    const pCanonical = getCanonicalProjectSlug(p);
    if (
      pCanonical === targetCanonicalSlug ||
      matchesSlug(p, slugOrIdentifier) ||
      matchesSlug(p, targetCanonicalSlug)
    ) {
      return {
        project: p,
        isConcept: false,
        canonicalSlug: pCanonical || targetCanonicalSlug,
      };
    }
  }

  // 2. Search in concepts collection if not found in projects
  for (const c of conceptList) {
    const cCanonical = getCanonicalProjectSlug(c);
    if (
      cCanonical === targetCanonicalSlug ||
      matchesSlug(c, slugOrIdentifier) ||
      matchesSlug(c, targetCanonicalSlug)
    ) {
      return {
        project: c,
        isConcept: true,
        canonicalSlug: cCanonical || targetCanonicalSlug,
      };
    }
  }

  return null;
}
