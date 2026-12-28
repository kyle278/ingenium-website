const descriptions: Record<string, string> = {
  "a-clearer-journey-from-website-enquiry-to-follow-up": "An enquiry becomes an assigned task with a follow-up date.",
  "how-quickly-should-i-reply-to-a-quote-request": "An example reply sets a clear time for the next call.",
  "move-from-spreadsheets-into-a-crm": "Clean a spreadsheet, map its columns and check a trial CRM import.",
  "what-happens-after-website-contact-form": "A submitted form needs confirmation for the visitor and a task for the team.",
  "track-construction-enquiries-quotes": "A site visit leads to a quote and a scheduled review.",
  "crm-or-spreadsheet-small-business": "A comparison of a spreadsheet and a CRM for a shared customer list.",
  "small-business-website-cost-ireland": "Separate the initial website build from ongoing monthly care.",
  "prepare-for-website-redesign": "A website redesign inventory covers existing pages, brand assets and redirects."
};

export function editorialCover(slug: string) {
  const alt = descriptions[slug];
  if (typeof alt !== "string") return undefined;
  return { url: "/article-images/" + slug + ".webp", width: 1440, height: 900, alt };
}
