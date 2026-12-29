// Filtering is local UI state. Bookmarks share a fragment, never a new indexable route.
export const filterPrefix = "#filters=";
const keys = ["work", "industry", "format", "sort"] as const;

export function legacyPortfolioUrl(url: URL) {
  const clean = new URL(url);
  const filters = new URLSearchParams();
  for (const key of keys) {
    for (const value of clean.searchParams.getAll(key)) if (value) filters.append(key, value);
    clean.searchParams.delete(key);
  }
  if (!keys.some(key => url.searchParams.has(key))) return null;
  if (filters.size) clean.hash = filterPrefix + filters.toString();
  return clean;
}
