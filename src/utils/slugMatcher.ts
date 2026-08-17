export function slugify(text: string): string {
  if (!text) return "";
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function matchesSlug(
  item: { id?: string; title?: string; slug?: string },
  slug: string
): boolean {
  if (!slug || !item) return false;
  const target = slugify(slug);

  const itemSlug = item.slug ? slugify(item.slug) : "";
  if (itemSlug && itemSlug === target) {
    return true;
  }

  const itemId = item.id ? slugify(item.id) : "";
  if (itemId && itemId === target) {
    return true;
  }

  const titleSlug = item.title ? slugify(item.title) : "";
  if (titleSlug && titleSlug === target) {
    return true;
  }

  // Handle known legacy ID mappings
  if (itemId === "cursed-wings-series" && target === "cursed-wings") {
    return true;
  }
  if (
    itemId === "brocode-dairies" &&
    (target === "brocode-diaries" || target === "brocode")
  ) {
    return true;
  }
  if (
    itemId === "the-saviour" &&
    (target === "the-savior" || target === "saviour" || target === "savior")
  ) {
    return true;
  }

  return false;
}


