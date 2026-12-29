import { currentProjects, industryTags, websiteTypeTags, type CurrentProject } from "./current-projects";
import { getProjectBadge, projectPathFor } from "./project-status";

export const services = {
  consulting: "Consulting", crm: "CRM", automation: "Automation", custom: "Custom builds",
  website: "Websites", ecommerce: "E-commerce", booking: "Booking systems",
  seo: "SEO", tracking: "Advanced tracking",
} as const;

export type Service = keyof typeof services;
export const serviceKeys = Object.keys(services) as Service[];
export type Work = {
  slug: string; name: string; description: string; href: string;
  tags: Service[]; industries: string[]; formats: string[]; website?: CurrentProject;
  image?: string; imageAlt?: string; badge?: "In progress" | "Sample"; featured?: boolean;
  otherServices?: string[];
};

export const carlow: Work = {
  slug: "carlow-hearing", name: "Carlow Hearing",
  description: "An audiology CRM that manages family bookings, SMS reminders and annual recalls.",
  href: "/case-studies/carlow-hearing-crm", image: "/case-studies/carlow-hearing-crm.webp",
  tags: ["crm", "automation", "consulting", "booking"], industries: ["Audiology"], formats: [],
  imageAlt: "Hearing aids beside an example appointment booked by a relative, with a reminder scheduled.",
  featured: true,
};

// Edit this list to set the default order. Visitors can also sort by name.
const selections: [string, string, Service[]][] = [
  ["nitro-sports-supplements", "A custom POS and online supplement store sharing stock, with SumUp payments.", ["custom","ecommerce","website","tracking"]],
  ["epx-interiors", "A decorating website with local SEO and a step-by-step quote form.", ["website","seo","tracking"]],
  ["holland-pianos", "A showroom catalogue that tells staff which piano a buyer asked about.", ["website","custom","seo","tracking"]],
  ["earth-and-aura", "Group classes and private appointments in one yoga studio website.", ["website","booking","custom"]],
  ["farrell-cleaning", "Separate enquiry and intake forms for home and commercial cleaning.", ["website","custom","tracking","seo"]],
  ["connie-byrne-yoga", "A Carlow yoga teacher’s class guide and booking links.", ["website"]],
  ["attic-jiu-jitsu", "A family booking system that keeps each student’s classes separate.", ["booking","custom","website","seo","tracking"]],
  ["byf-portarlington", "A gym programme finder and a member area for managing bookings.", ["website","booking","custom"]],
  ["taking-care-of-beauty", "A treatment menu that opens availability for the selected service.", ["website","booking"]],
  ["emerald-golf-distribution", "A golf equipment catalogue with product options and a checkout preview.", ["website","ecommerce"]],
  ["kennypm", "A construction consultancy website with a downloadable project brief.", ["website","custom"]],
  ["tantrum", "Wedding music packages and a date enquiry for a live band.", ["website"]],
  ["fight-factory-pro-wrestling", "Separate routes for students looking for training and fans buying tickets.", ["website"]],
];

export const portfolio: Work[] = [carlow, ...selections.map(([slug, description, tags]): Work => {
  const website = currentProjects.find(p => p.slug === slug)!;
  const badge = getProjectBadge(website.url, slug);
  return {
    slug, name: website.name, description, tags, website, href: projectPathFor(slug),
    industries: industryTags.filter(t=>website.industries.includes(t.id)).map(t=>t.label),
    formats: websiteTypeTags.filter(t=>website.types.includes(t.id)).map(t=>t.label),
    badge: badge === "WIP" ? "In progress" : badge || undefined,
  };
})];

export function matchServices(values: string[]) {
  const aliases: Record<string, Service> = {
    consulting:"consulting", consultancy:"consulting", "digital consulting":"consulting",
    crm:"crm", "crm implementation":"crm", "crm build":"crm", "crm customisation":"crm",
    automation:"automation", automations:"automation", "marketing automation":"automation",
    "custom builds":"custom", "custom development":"custom", customisation:"custom", customization:"custom",
    website:"website", websites:"website", "website build":"website", "web design":"website",
    ecommerce:"ecommerce", "e-commerce":"ecommerce", "booking systems":"booking",
    seo:"seo", "local seo":"seo", "advanced tracking":"tracking",
  };
  const tags = new Set<Service>();
  const otherServices: string[] = [];
  for (const raw of values) {
    const value = raw.trim().toLowerCase();
    if (value === "crm & automation") { tags.add("crm"); tags.add("automation"); }
    else if (Object.hasOwn(aliases,value)) tags.add(aliases[value]);
    else if (value) otherServices.push(raw);
  }
  return {tags:[...tags], otherServices};
}

export function selectWork(items: Work[], selected: string[], industry: string, format: string, search: string, order: string) {
  const words = search.trim().toLowerCase().split(/\s+/);
  const filtered = items.filter(p => {
    if (selected.length && !p.tags.some(s=>selected.includes(s)) && !p.otherServices?.some(s=>selected.includes(s))) return false;
    if (industry && !p.industries.includes(industry)) return false;
    if (format && !p.formats.includes(format)) return false;
    const text = [p.name,p.description,...p.industries,...p.formats,...p.tags.map(s=>services[s]),...(p.otherServices || []),
      p.tags.includes("crm") ? "customer relationship management" : "",
      p.tags.includes("ecommerce") ? "ecommerce online shop" : "",
      p.tags.includes("custom") ? "customisation customization" : "",
      p.tags.includes("automation") ? "automations" : "",
      p.tags.includes("tracking") ? "analytics attribution conversion tracking" : "",
      p.tags.includes("seo") ? "search engine optimisation optimization" : "",
      p.website?.description].join(" ").toLowerCase();
    return words.every(w=>text.includes(w));
  });
  return order === "az" || order === "za"
    ? filtered.sort((a,b)=>a.name.localeCompare(b.name,"en-IE")*(order==="za"?-1:1)) : filtered;
}

export function projectListSchema(items: Work[], site: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": site + "/results#projects",
    name: "Ingenium Consulting projects",
    numberOfItems: items.length,
    itemListElement: items.map((p, index) => {
      const image = p.image ?? p.website?.image;
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "WebPage",
          "@id": site + p.href + "#webpage",
          url: site + p.href,
          name: p.badge ? p.name + " (" + p.badge + ")" : p.name,
          description: p.description,
          ...(image && { image: site + image }),
        },
      };
    }),
  };
}
