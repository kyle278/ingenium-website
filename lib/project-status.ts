const workInProgress = new Set(["byf-portarlington", "fight-factory-pro-wrestling", "attic-jiu-jitsu", "kennypm", "tantrum"]);

export function getProjectBadge(url: string, slug: string) {
  // Live client work can also use its Vercel deployment address.
  if (slug === "farrell-cleaning") return null;
  if (workInProgress.has(slug)) return "WIP";
  return new URL(url).hostname.endsWith(".vercel.app") ? "Sample" : null;
}

export function projectPathFor(slug: string) {
  return slug === "farrell-cleaning" ? "/case-studies/farrell-quote-form" : "/case-studies/" + slug + "-website";
}
