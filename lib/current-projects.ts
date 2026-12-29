// Projects can have any combination of industry and website-type tags.
export const industryTags = [
  {
    "id": "health-fitness",
    "label": "Health & fitness"
  },
  {
    "id": "yoga",
    "label": "Yoga & wellbeing"
  },
  {
    "id": "martial-arts",
    "label": "Jiu jitsu & martial arts"
  },
  {
    "id": "beauty",
    "label": "Beauty"
  },
  {
    "id": "construction",
    "label": "Construction & trades"
  },
  {
    "id": "interiors",
    "label": "Interiors & decorating"
  },
  {
    "id": "project-management",
    "label": "Project management"
  },
  {
    "id": "home-services",
    "label": "Home services"
  },
  {
    "id": "retail",
    "label": "Retail"
  },
  {
    "id": "sport",
    "label": "Sport & recreation"
  },
  {
    "id": "music",
    "label": "Music & entertainment"
  },
  {
    "id": "events",
    "label": "Weddings & events"
  }
] as const;

export const websiteTypeTags = [
  {
    "id": "business",
    "label": "Business websites"
  },
  {
    "id": "ecommerce",
    "label": "Ecommerce"
  },
  {
    "id": "classes",
    "label": "Booking & classes"
  },
  {
    "id": "portfolio",
    "label": "Portfolios"
  },
  {
    "id": "personal",
    "label": "Personal brands & freelance"
  },
  {
    "id": "catalogue",
    "label": "Product catalogues"
  },
  { "id": "content", "label": "Blogs & guides" },
  {
    "id": "community",
    "label": "Clubs & communities"
  }
] as const;

export type IndustryTag = (typeof industryTags)[number]['id'];
export type WebsiteTypeTag = (typeof websiteTypeTags)[number]['id'];
export interface CurrentProject {
  slug: string;
  name: string;
  url: string;
  image: string;
  mobileImage: string;
  accent: string;
  description: string;
  industries: IndustryTag[];
  types: WebsiteTypeTag[];
  order: number;
}
export interface ProjectFilters {
  industries: readonly string[];
  types: readonly string[];
  query?: string;
}

export const currentProjects: CurrentProject[] = [
  {
    "slug": "byf-portarlington",
    "image": "/project-previews/byf-portarlington-20261203-desktop.webp",
    "name": "BYF Portarlington",
    "url": "https://byf-portarlington-website.vercel.app/",
    "accent": "#B34D48",
    "industries": [
      "martial-arts",
      "health-fitness",
      "sport"
    ],
    "types": [
      "business",
      "classes",
      "community"
    ],
    "description": "Jiu jitsu, fitness and a clear route to your first class.",
    "order": 5,
    "mobileImage": "/project-previews/byf-portarlington-20261203-mobile.webp"
  },
  {
    "slug": "epx-interiors",
    "image": "/project-previews/epx-interiors-20261203-desktop.webp",
    "name": "EPX Interiors",
    "url": "https://epxinteriors.ie/",
    "accent": "#B69748",
    "industries": [
      "construction",
      "interiors",
      "home-services"
    ],
    "types": [
      "business",
      "portfolio"
    ],
    "description": "Painting, wallpaper and specialist interior finishes.",
    "order": 0,
    "mobileImage": "/project-previews/epx-interiors-20261203-mobile.webp"
  },
  {
    "slug": "taking-care-of-beauty",
    "image": "/project-previews/taking-care-of-beauty-20261203-desktop.webp",
    "name": "Taking Care of Beauty",
    "url": "https://taking-care-of-beauty.vercel.app/",
    "accent": "#8E5672",
    "industries": [
      "beauty"
    ],
    "types": [
      "business",
      "classes",
      "portfolio",
      "personal"
    ],
    "description": "Nail and beauty treatments, with online appointment booking.",
    "order": 1,
    "mobileImage": "/project-previews/taking-care-of-beauty-20261203-mobile.webp"
  },
  {
    "slug": "earth-and-aura",
    "image": "/project-previews/earth-and-aura-20261203-desktop.webp",
    "name": "Earth & Aura",
    "url": "https://earthandaura.ie/",
    "accent": "#B65D3C",
    "industries": [
      "yoga",
      "health-fitness"
    ],
    "types": [
      "business",
      "classes",
      "personal"
    ],
    "description": "Yoga, Pilates and wellbeing with Laura.",
    "order": 2,
    "mobileImage": "/project-previews/earth-and-aura-20261203-mobile.webp"
  },
  {
    "slug": "farrell-cleaning",
    "image": "/project-previews/farrell-cleaning-20261203-desktop.webp",
    "name": "Farrell Cleaning",
    "url": "https://www.farrellcleaning.ie/",
    "accent": "#00A6C0",
    "industries": [
      "home-services"
    ],
    "types": [
      "business"
    ],
    "description": "Cleaning services for homes and businesses.",
    "order": 4,
    "mobileImage": "/project-previews/farrell-cleaning-20261203-mobile.webp"
  },
  {
    "slug": "holland-pianos",
    "image": "/project-previews/holland-pianos-20261203-desktop.webp",
    "name": "Holland Pianos",
    "url": "https://www.hollandpianos.ie",
    "accent": "#A77743",
    "industries": [
      "music",
      "retail"
    ],
    "types": [
      "business",
      "catalogue"
    ],
    "description": "Pianos, specialist services and showroom enquiries.",
    "order": 10,
    "mobileImage": "/project-previews/holland-pianos-20261203-mobile.webp"
  },
  {
    "slug": "tantrum",
    "image": "/project-previews/tantrum-20261203-desktop.webp",
    "name": "Tantrum",
    "url": "https://tantrum-website.vercel.app",
    "accent": "#A987C3",
    "industries": [
      "music",
      "events"
    ],
    "types": [
      "business",
      "portfolio"
    ],
    "description": "A live band for weddings, events and a good night.",
    "order": 9,
    "mobileImage": "/project-previews/tantrum-20261203-mobile.webp"
  },
  {
    "slug": "kennypm",
    "image": "/project-previews/kennypm-20261203-desktop.webp",
    "name": "KennyPM",
    "url": "https://kennypm-website.vercel.app/",
    "accent": "#263D72",
    "industries": [
      "project-management",
      "construction"
    ],
    "types": [
      "business",
      "portfolio",
      "personal"
    ],
    "description": "Project management, cost advice and construction expertise.",
    "order": 7,
    "mobileImage": "/project-previews/kennypm-20261203-mobile.webp"
  },
  {
    "slug": "attic-jiu-jitsu",
    "image": "/project-previews/attic-jiu-jitsu-20261203-desktop.webp",
    "name": "Attic Jiu Jitsu",
    "url": "https://attic-jiu-jitsu-website.vercel.app/",
    "accent": "#9B3335",
    "industries": [
      "martial-arts",
      "health-fitness",
      "sport"
    ],
    "types": ["business","classes","community","content"],
    "description": "A jiu jitsu academy with classes for all levels.",
    "order": 8,
    "mobileImage": "/project-previews/attic-jiu-jitsu-20261203-mobile.webp"
  },
  {
    "slug": "connie-byrne-yoga",
    "image": "/project-previews/connie-byrne-yoga-20261203-desktop.webp",
    "name": "Connie Byrne Yoga",
    "url": "https://www.conniebyrneyoga.com/",
    "accent": "#82A88D",
    "industries": [
      "yoga",
      "health-fitness"
    ],
    "types": [
      "business",
      "classes",
      "personal"
    ],
    "description": "Yoga classes with a clear path to booking.",
    "order": 3,
    "mobileImage": "/project-previews/connie-byrne-yoga-20261203-mobile.webp"
  },
  {
    "slug": "nitro-sports-supplements",
    "image": "/project-previews/nitro-sports-supplements-20261203-desktop.webp",
    "name": "Nitro Sports Supplements",
    "url": "https://nitrosportssupplements.ie/",
    "accent": "#73A739",
    "industries": [
      "retail",
      "health-fitness",
      "sport"
    ],
    "types": [
      "ecommerce"
    ],
    "description": "Custom POS, shared in-store and online inventory, and SumUp payments for a sports supplement retailer.",
    "order": 6,
    "mobileImage": "/project-previews/nitro-sports-supplements-20261203-mobile.webp"
  },
  {
    "slug": "emerald-golf-distribution",
    "image": "/project-previews/emerald-golf-distribution-20261203-desktop.webp",
    "name": "Emerald Golf Distribution",
    "url": "https://emerald-golf-distribution.vercel.app/",
    "accent": "#43957A",
    "industries": [
      "retail",
      "sport"
    ],
    "types": ["ecommerce","catalogue"],
    "description": "Golf equipment, product ranges and trade enquiries.",
    "order": 11,
    "mobileImage": "/project-previews/emerald-golf-distribution-20261203-mobile.webp"
  },
  {
    "slug": "fight-factory-pro-wrestling",
    "image": "/project-previews/fight-factory-pro-wrestling-20261203-desktop.webp",
    "name": "Fight Factory Pro Wrestling",
    "url": "https://fight-factory-pro-wrestling.vercel.app/",
    "accent": "#4B946D",
    "industries": ["martial-arts","sport","health-fitness","events"],
    "types": ["business","classes","community","content"],
    "description": "Professional wrestling training and academy information.",
    "order": 12,
    "mobileImage": "/project-previews/fight-factory-pro-wrestling-20261203-mobile.webp"
  }
];

export const showcaseProjects = [...currentProjects].sort((a, b) => a.order - b.order);

/** Any selected tag within a group; both selected groups must match. */
export function filterProjects(projects: readonly CurrentProject[], filters: ProjectFilters): CurrentProject[] {
  const query = filters.query?.trim().toLocaleLowerCase() || '';
  return projects.filter(project => {
    const industryMatch = !filters.industries.length || project.industries.some(tag => filters.industries.includes(tag));
    const typeMatch = !filters.types.length || project.types.some(tag => filters.types.includes(tag));
    const labels = [...industryTags.filter(tag => project.industries.includes(tag.id)), ...websiteTypeTags.filter(tag => project.types.includes(tag.id))].map(tag => tag.label);
    const searchMatch = !query || [project.name, project.description, ...labels].join(' ').toLocaleLowerCase().includes(query);
    return industryMatch && typeMatch && searchMatch;
  });
}
