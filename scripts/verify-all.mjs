/**
 * DSS Portfolio — Universal Project Dossier Validation Script
 * Tests:
 * 1. getCanonicalProjectSlug & getProjectDossierRoute mappings & legacy aliases
 * 2. findProjectBySlug resolver logic
 * 3. HTTP status codes (200) for all dynamic dossier routes
 * 4. Content validation (exact project title and unique metadata present on page)
 * 5. Universal navigation audit (verifying all project cards on /, /projects, /about, and dossiers link to canonical URLs)
 */

function slugify(text) {
  if (!text) return "";
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

const PROJECT_PAGE_ROUTES = {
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

const LEGACY_PROJECT_ALIASES = {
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

function getCanonicalProjectSlug(projectOrIdentifier) {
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

  if (projectOrIdentifier.id) return slugify(projectOrIdentifier.id);
  if (projectOrIdentifier.title) return slugify(projectOrIdentifier.title);

  return "";
}

function getProjectDossierRoute(projectOrIdentifier) {
  if (!projectOrIdentifier) return "/projects";

  const canonicalSlug = getCanonicalProjectSlug(projectOrIdentifier);
  if (!canonicalSlug) return "/projects";

  return `/projects/${canonicalSlug}`;
}

async function runFullVerification() {
  console.log("================================================================");
  console.log("  DSS PORTFOLIO — UNIVERSAL PROJECT DOSSIER AUDIT ");
  console.log("================================================================");

  let passedCount = 0;
  let failedCount = 0;

  const check = (cond, title) => {
    if (!cond) {
      console.error(`❌ FAILED: ${title}`);
      failedCount++;
      process.exitCode = 1;
    } else {
      console.log(`✅ PASSED: ${title}`);
      passedCount++;
    }
  };

  // 1. Canonical Project Slug & Dossier Route Tests
  console.log("\n[1] Testing Canonical Slug & Dossier Route Resolution...");

  const canonicalCases = [
    // Untold Stories
    { input: { slug: "untold-stories" }, expectedSlug: "untold-stories", expectedRoute: "/projects/untold-stories" },
    { input: { id: "untold-stories" }, expectedSlug: "untold-stories", expectedRoute: "/projects/untold-stories" },
    { input: { title: "Untold Stories" }, expectedSlug: "untold-stories", expectedRoute: "/projects/untold-stories" },
    { input: "untold-stories", expectedSlug: "untold-stories", expectedRoute: "/projects/untold-stories" },
    { input: "untold", expectedSlug: "untold-stories", expectedRoute: "/projects/untold-stories" },

    // Cursed Wings
    { input: { slug: "cursed-wings", id: "cursed-wings-series", title: "Cursed Wings" }, expectedSlug: "cursed-wings", expectedRoute: "/projects/cursed-wings" },
    { input: { id: "cursed-wings-series" }, expectedSlug: "cursed-wings", expectedRoute: "/projects/cursed-wings" },
    { input: { title: "Cursed Wings" }, expectedSlug: "cursed-wings", expectedRoute: "/projects/cursed-wings" },
    { input: "cursed-wings", expectedSlug: "cursed-wings", expectedRoute: "/projects/cursed-wings" },
    { input: "cursed-wings-series", expectedSlug: "cursed-wings", expectedRoute: "/projects/cursed-wings" },
    { input: "cursed", expectedSlug: "cursed-wings", expectedRoute: "/projects/cursed-wings" },

    // The Love
    { input: { slug: "the-love" }, expectedSlug: "the-love", expectedRoute: "/projects/the-love" },
    { input: { id: "the-love" }, expectedSlug: "the-love", expectedRoute: "/projects/the-love" },
    { input: { title: "The Love" }, expectedSlug: "the-love", expectedRoute: "/projects/the-love" },
    { input: "the-love", expectedSlug: "the-love", expectedRoute: "/projects/the-love" },
    { input: "love", expectedSlug: "the-love", expectedRoute: "/projects/the-love" },

    // Future Film
    { input: { slug: "future-film" }, expectedSlug: "future-film", expectedRoute: "/projects/future-film" },
    { input: { id: "future-film" }, expectedSlug: "future-film", expectedRoute: "/projects/future-film" },
    { input: { title: "Future Film" }, expectedSlug: "future-film", expectedRoute: "/projects/future-film" },
    { input: "future-film", expectedSlug: "future-film", expectedRoute: "/projects/future-film" },
    { input: "future", expectedSlug: "future-film", expectedRoute: "/projects/future-film" },

    // 3 Days Journey
    { input: { slug: "3-days-journey" }, expectedSlug: "3-days-journey", expectedRoute: "/projects/3-days-journey" },
    { input: { id: "3-days-journey" }, expectedSlug: "3-days-journey", expectedRoute: "/projects/3-days-journey" },
    { input: { title: "3 Days Journey" }, expectedSlug: "3-days-journey", expectedRoute: "/projects/3-days-journey" },
    { input: "3-days-journey", expectedSlug: "3-days-journey", expectedRoute: "/projects/3-days-journey" },
    { input: "3-days", expectedSlug: "3-days-journey", expectedRoute: "/projects/3-days-journey" },
    { input: "three-days-journey", expectedSlug: "3-days-journey", expectedRoute: "/projects/3-days-journey" },

    // The Saviour
    { input: { slug: "the-saviour" }, expectedSlug: "the-saviour", expectedRoute: "/projects/the-saviour" },
    { input: { id: "the-saviour" }, expectedSlug: "the-saviour", expectedRoute: "/projects/the-saviour" },
    { input: { title: "The Saviour" }, expectedSlug: "the-saviour", expectedRoute: "/projects/the-saviour" },
    { input: "the-saviour", expectedSlug: "the-saviour", expectedRoute: "/projects/the-saviour" },
    { input: "the-savior", expectedSlug: "the-saviour", expectedRoute: "/projects/the-saviour" },
    { input: "saviour", expectedSlug: "the-saviour", expectedRoute: "/projects/the-saviour" },
    { input: "savior", expectedSlug: "the-saviour", expectedRoute: "/projects/the-saviour" },

    // BroCode Diaries
    { input: { slug: "brocode-dairies" }, expectedSlug: "brocode-dairies", expectedRoute: "/projects/brocode-dairies" },
    { input: { id: "brocode-dairies" }, expectedSlug: "brocode-dairies", expectedRoute: "/projects/brocode-dairies" },
    { input: { title: "brocode dairies" }, expectedSlug: "brocode-dairies", expectedRoute: "/projects/brocode-dairies" },
    { input: "brocode-dairies", expectedSlug: "brocode-dairies", expectedRoute: "/projects/brocode-dairies" },
    { input: "brocode-diaries", expectedSlug: "brocode-dairies", expectedRoute: "/projects/brocode-dairies" },
    { input: "brocode", expectedSlug: "brocode-dairies", expectedRoute: "/projects/brocode-dairies" },

    // Mayakona
    { input: { slug: "mayakona" }, expectedSlug: "mayakona", expectedRoute: "/projects/mayakona" },
    { input: { id: "mayakona" }, expectedSlug: "mayakona", expectedRoute: "/projects/mayakona" },
    { input: { title: "mayakona" }, expectedSlug: "mayakona", expectedRoute: "/projects/mayakona" },
    { input: "mayakona", expectedSlug: "mayakona", expectedRoute: "/projects/mayakona" },

    // New dynamically created project support
    { input: { slug: "new-indie-feature", title: "New Indie Feature" }, expectedSlug: "new-indie-feature", expectedRoute: "/projects/new-indie-feature" },
  ];

  for (const tc of canonicalCases) {
    const actualSlug = getCanonicalProjectSlug(tc.input);
    const actualRoute = getProjectDossierRoute(tc.input);
    check(
      actualSlug === tc.expectedSlug,
      `getCanonicalProjectSlug(${JSON.stringify(tc.input)}) -> "${actualSlug}" === "${tc.expectedSlug}"`
    );
    check(
      actualRoute === tc.expectedRoute,
      `getProjectDossierRoute(${JSON.stringify(tc.input)}) -> "${actualRoute}" === "${tc.expectedRoute}"`
    );
  }

  // 2. Integration: Fetch & Validate All Canonical Dossier Routes (HTTP 200 + Content Validation)
  console.log("\n[2] Auditing Dedicated Project Dossier Routes (HTTP 200 & Content Fidelity)...");

  const canonicalProjects = [
    { slug: "untold-stories", title: "Untold Stories", expectedSnippet: "Untold Stories", notSnippet: "Born with forbidden wings of obsidian" },
    { slug: "cursed-wings", title: "Cursed Wings", expectedSnippet: "Cursed Wings", notSnippet: "Untold Stories is an intimate narrative" },
    { slug: "the-love", title: "The Love", expectedSnippet: "The Love", notSnippet: "Untold Stories is an intimate narrative" },
    { slug: "future-film", title: "Future Film", expectedSnippet: "Future Film", notSnippet: "Untold Stories is an intimate narrative" },
    { slug: "3-days-journey", title: "3 Days Journey", expectedSnippet: "3 Days Journey", notSnippet: "Untold Stories is an intimate narrative" },
    { slug: "the-saviour", title: "The Saviour", expectedSnippet: "The Saviour", notSnippet: "Untold Stories is an intimate narrative" },
    { slug: "brocode-dairies", title: "brocode dairies", expectedSnippet: "brocode dairies", notSnippet: "Untold Stories is an intimate narrative" },
    { slug: "mayakona", title: "mayakona", expectedSnippet: "mayakona", notSnippet: "Untold Stories is an intimate narrative" },
  ];

  const baseUrl = "http://localhost:3000";

  for (const p of canonicalProjects) {
    try {
      const url = `${baseUrl}/projects/${p.slug}`;
      const res = await fetch(url);
      check(res.status === 200, `${url} responds with HTTP 200`);
      const html = await res.text();
      
      check(!html.includes("Vault Record Empty"), `${url} is an active dossier (not 404)`);
      check(html.includes("PROJECT DOSSIER"), `${url} renders PROJECT DOSSIER layout`);
      check(
        html.toLowerCase().includes(p.expectedSnippet.toLowerCase()),
        `${url} displays exact project title: "${p.title}"`
      );
      check(
        !html.includes(p.notSnippet),
        `${url} does NOT leak foreign project synopsis "${p.notSnippet}"`
      );
    } catch (err) {
      check(false, `Fetch ${baseUrl}/projects/${p.slug} failed: ${err.message}`);
    }
  }

  // 3. Integration: Test Legacy Aliases Resolve to the Correct Dossier
  console.log("\n[3] Auditing Legacy Alias URLs...");
  const aliasTests = [
    { alias: "cursed-wings-series", expectedTitle: "Cursed Wings" },
    { alias: "love", expectedTitle: "The Love" },
    { alias: "3-days", expectedTitle: "3 Days Journey" },
    { alias: "the-savior", expectedTitle: "The Saviour" },
    { alias: "brocode-diaries", expectedTitle: "brocode dairies" },
  ];

  for (const a of aliasTests) {
    try {
      const url = `${baseUrl}/projects/${a.alias}`;
      const res = await fetch(url);
      check(res.status === 200, `Legacy alias ${url} responds with HTTP 200`);
      const html = await res.text();
      check(
        html.toLowerCase().includes(a.expectedTitle.toLowerCase()),
        `Legacy alias ${url} correctly resolves and renders "${a.expectedTitle}"`
      );
    } catch (err) {
      check(false, `Fetch ${baseUrl}/projects/${a.alias} failed: ${err.message}`);
    }
  }

  // 4. Integration: Universal Navigation & Project Card Links
  console.log("\n[4] Auditing Project Card Links on Index Pages...");
  
  // Projects Page (/projects)
  try {
    const projRes = await fetch(`${baseUrl}/projects`);
    check(projRes.status === 200, "/projects responds with HTTP 200");
    const projHtml = await projRes.text();
    for (const p of canonicalProjects) {
      check(
        projHtml.includes(`/projects/${p.slug}`),
        `/projects contains canonical link for ${p.title}: "/projects/${p.slug}"`
      );
    }
  } catch (err) {
    check(false, `Audit /projects failed: ${err.message}`);
  }

  // Home Page (/)
  try {
    const homeRes = await fetch(`${baseUrl}/`);
    check(homeRes.status === 200, "Home page (/) responds with HTTP 200");
    const homeHtml = await homeRes.text();
    check(
      homeHtml.includes("/projects/"),
      "Home page contains canonical Open Cinematic Dossier links"
    );
  } catch (err) {
    check(false, `Audit / failed: ${err.message}`);
  }

  // About Page (/about)
  try {
    const aboutRes = await fetch(`${baseUrl}/about`);
    check(aboutRes.status === 200, "About page (/about) responds with HTTP 200");
    const aboutHtml = await aboutRes.text();
    for (const p of canonicalProjects) {
      check(
        aboutHtml.includes(`/projects/${p.slug}`),
        `/about slate table row for ${p.title} links to "/projects/${p.slug}"`
      );
    }
  } catch (err) {
    check(false, `Audit /about failed: ${err.message}`);
  }

  console.log("\n================================================================");
  console.log(`  AUDIT COMPLETE: ${passedCount} PASSED / ${failedCount} FAILED`);
  console.log("================================================================");

  if (failedCount > 0) {
    process.exit(1);
  }
}

runFullVerification().catch((e) => {
  console.error("FATAL ERROR during verification:", e);
  process.exit(1);
});
