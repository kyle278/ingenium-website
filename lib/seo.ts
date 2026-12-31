import { gatedGuides } from "@/lib/ebooks";
import { industries } from "./industries";
import { websiteStudies } from "./website-studies";
import { consultingServices } from "@/lib/consulting";
import { tools } from "@/lib/business-tools";
import { guides } from "@/lib/tool-guides";
import type { Metadata } from "next";

function resolveSiteUrl() {
  const fallback = "https://www.ingeniumconsulting.net";
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || fallback;

  try {
    const url = new URL(raw);

    if (url.hostname === "ingeniumconsulting.net") {
      url.hostname = "www.ingeniumconsulting.net";
    }

    return url.origin.replace(/\/$/, "");
  } catch {
    return fallback;
  }
}

export const SITE_NAME = "Ingenium Consulting";
export const ORGANIZATION_NAME = "Ingenium Digital Consulting";
export const ORGANIZATION_ALTERNATE_NAME = "Ingenium Consulting";
export const ORGANIZATION_LEGAL_NAME = "Ingenium Digital Consulting";
export const ORGANIZATION_PHONE = "+353 85 148 4462";
export const ORGANIZATION_TEL = "tel:" + ORGANIZATION_PHONE.replaceAll(" ", "");
export const ORGANIZATION_EMAIL = "hello@ingeniumconsulting.net";
export const ORGANIZATION_ADDRESS = {
  streetAddress: "87 Barrowvale, Graiguecullen",
  addressLocality: "Carlow",
  postalCode: "R93 P8D4",
  addressCountry: "IE",
} as const;
export const ORGANIZATION_SAME_AS = [
  "https://share.google/ehEnUKclDy5MII9Gh",
  "https://www.linkedin.com/company/ingeniumconsulting",
] as const;
export const SITE_URL = resolveSiteUrl();
export const DEFAULT_DESCRIPTION =
  "Digital consultancy for Irish businesses. Business process improvement, CRM implementation and ongoing advice. Based in Carlow.";
export const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/opengraph-image`;

export const keywordClusters = {
  platform: [
    "connected website platform",
    "website crm integration",
    "marketing automation platform",
    "ai workflow platform",
    "digital growth platform",
  ],
  websites: [
    "crm connected website",
    "b2b service business website",
    "high intent website journeys",
    "lead capture system",
    "proof led conversion paths",
  ],
  crm: [
    "crm execution system",
    "lead routing for service businesses",
    "crm lifecycle design",
    "pipeline visibility",
    "sales to delivery handoff",
  ],
  ai: [
    "governed ai agents",
    "ai agents for service businesses",
    "human approval ai workflows",
    "ai workflow governance",
    "operational ai agents",
  ],
  automation: [
    "revenue workflow automation",
    "sla driven automation",
    "pipeline automation",
    "lead routing automation",
    "workflow rollback control",
  ],
  governance: [
    "ai governance",
    "audit trail automation",
    "technical review support",
    "role based workflow approvals",
    "secure revenue operations",
  ],
  proof: [
    "service business case studies",
    "revenue systems case studies",
    "platform implementation outcomes",
    "named customer outcomes",
    "proof led product website",
  ],
} as const;

export const aeoQueryThemes = [
  "How do you connect a website to a CRM and marketing automation?",
  "What does a connected website and CRM system do for a growing business?",
  "How can AI workflows support lead follow-up and reporting?",
  "What should startups and SMEs review before rebuilding their website stack?",
  "How do you replace disconnected sales and marketing tools with one system?",
];

export type PageSeoConfig = {
  title: string;
  description: string;
  path: string;
  keywords: string[];
  socialImage?: string;
  socialImageAlt?: string;
  ogTitle?: string;
  ogDescription?: string;
  noIndex?: boolean;
  pageType?: "WebPage" | "ContactPage" | "CollectionPage";
};

export const pageSeo: Record<string, PageSeoConfig> = {
  "/": {
    title: "Connected Websites, CRM, Marketing and AI | Ingenium",
    description:
      "Launch a connected website that works with your CRM, marketing tools, and AI. Ingenium builds digital growth systems for startups and SMEs.",
    path: "/",
    keywords: [...keywordClusters.platform],
  },
  "/platform": {
    title: "Connected Growth Platform | Ingenium",
    description:
      "See how Ingenium connects website capture, CRM workflows, marketing activation, reporting, and AI support in one operating layer.",
    path: "/platform",
    keywords: [...keywordClusters.platform, "crm marketing ai platform"],
  },
  "/services": {
    title: "Website, CRM, Automation and AI Services | Ingenium",
    description:
      "Ingenium builds websites and CRM systems first, then connects automation and AI where they improve follow-up, migration clarity, and delivery continuity.",
    path: "/services",
    keywords: [
      "website development services",
      "crm integration services",
      "marketing automation services",
      "ai workflow services",
      ...keywordClusters.platform,
    ],
  },
  "/websites": {
    title: "CRM-Connected Website Development | Ingenium Consulting",
    description:
      "Ingenium builds and rebuilds CRM-connected websites that capture better leads, support your brand, and connect directly to reporting and follow-up.",
    path: "/websites",
    keywords: [...keywordClusters.websites],
  },
  "/crm": {
    title: "Custom CRM Integration | Ingenium Consulting",
    description:
      "Set up, migrate, or rebuild a CRM workspace with cleaner lead routing, lifecycle logic, reporting, and handoff continuity across your business.",
    path: "/crm",
    keywords: [...keywordClusters.crm],
  },
  "/ai-agents": {
    title: "AI-Enabled Workflows | Ingenium Consulting",
    description:
      "Use AI-enabled workflows for follow-up, summaries, recommendations, and reporting with context from your website, CRM, and marketing system.",
    path: "/ai-agents",
    keywords: [...keywordClusters.ai],
  },
  "/agents": {
    title: "AI Agents Redirect | Ingenium",
    description: "Legacy route redirecting to the governed AI agents page.",
    path: "/agents",
    keywords: ["legacy ai agents route"],
    noIndex: true,
  },
  "/automations": {
    title: "Marketing Automation and Follow-Up Flows | Ingenium Consulting",
    description:
      "Connect email, SMS, nurture journeys, and follow-up flows to your CRM so campaigns launch from live business data.",
    path: "/automations",
    keywords: [...keywordClusters.automation],
  },
  "/security": {
    title: "Security and Reliability | Ingenium",
    description:
      "Review the visible controls, approval paths, audit history, and technical review support built into the Ingenium platform.",
    path: "/security",
    keywords: [...keywordClusters.governance],
  },
  "/data-handling": {
    title: "Data Handling | Ingenium Consulting",
    description:
      "Review how Ingenium handles business, customer, CRM, automation, reporting, and workflow data during implementation and support.",
    path: "/data-handling",
    keywords: ["data handling", "crm data handling", "workflow data boundaries", ...keywordClusters.governance],
  },
  "/privacy": {
    title: "Privacy Notice | Ingenium Consulting",
    description:
      "Read Ingenium's basic privacy notice for website visitors, business enquiries, form submissions, and project conversations.",
    path: "/privacy",
    keywords: ["privacy notice", "website privacy", "business enquiry privacy", ...keywordClusters.governance],
  },
  "/security-review": {
    title: "Security Review Process | Ingenium Consulting",
    description:
      "See how Ingenium reviews access, approvals, data flows, AI workflow boundaries, deployment assumptions, and operational risks.",
    path: "/security-review",
    keywords: ["security review process", "technical security review", ...keywordClusters.governance],
  },
  "/support": {
    title: "Client Support for Existing Projects | Ingenium Consulting",
    description:
      "Report an issue with your website or business system. Find the support contact, what to include and how to share information safely.",
    path: "/support",
    keywords: ["support process", "website support", "crm support", "automation support", ...keywordClusters.platform],
  },
  "/implementation-methodology": {
    title: "Implementation Methodology | Ingenium Consulting",
    description:
      "See how Ingenium scopes, builds, reviews, launches, and improves connected websites, CRM systems, automations, and AI workflows.",
    path: "/implementation-methodology",
    keywords: ["implementation methodology", "website crm implementation", ...keywordClusters.platform],
  },
  "/implementation": {
    title: "Implementation and Rollout | Ingenium",
    description:
      "See how Ingenium maps gaps, rebuilds the operating path, and launches connected website, CRM, marketing, and AI systems with control.",
    path: "/implementation",
    keywords: [...keywordClusters.platform, "implementation model"],
  },
  "/contact": {
    title: "Contact Ingenium | Connected Website and CRM Partner",
    description:
      "Contact Ingenium to discuss your website, CRM, marketing automation, or AI implementation and choose the right next step.",
    path: "/contact",
    keywords: ["book demo", "technical review", "revenue systems teardown", ...keywordClusters.platform],
    pageType: "ContactPage",
  },
  "/demo": {
    title: "Request a Demo | Ingenium",
    description:
      "Request a walkthrough of the website and CRM workflow. The Ingenium team will follow up to arrange a suitable time.",
    path: "/demo",
    keywords: ["book ingenium demo", "revenue systems demo", ...keywordClusters.platform],
    pageType: "ContactPage",
  },
  "/revenue-systems-teardown": {
    title: "Request a Sales Enquiry Review | Ingenium Consulting",
    description:
      "Tell us how a website enquiry reaches your sales team. We’ll discuss where enquiries get lost and agree the scope of a review with you.",
    path: "/revenue-systems-teardown",
    keywords: ["revenue systems teardown", "crm teardown", "lead routing audit", ...keywordClusters.platform],
    pageType: "ContactPage",
  },
  "/technical-review": {
    title: "Request a Website or CRM Technical Review | Ingenium",
    description:
      "Ask about hosting, data access, permissions or connecting your existing systems. We’ll confirm what we can support before you commit.",
    path: "/technical-review",
    keywords: ["technical review", "security review", "workflow approvals", ...keywordClusters.governance],
    pageType: "ContactPage",
  },
  "/projects": {
    title: "Project Library | Ingenium Consulting",
    description:
      "Browse Ingenium project examples showing website delivery, service positioning, CRM-connected journeys, proof structure, and conversion improvements.",
    path: "/projects",
    keywords: [
      "ingenium projects",
      "website project examples",
      "crm connected website examples",
      ...keywordClusters.proof,
    ],
    pageType: "CollectionPage",
  },
  "/about": {
    title: "About Ingenium Consulting",
    description: "Learn how Ingenium helps startups and SMEs grow with connected websites, CRM systems, marketing automation, and AI workflows.",
    path: "/about",
    keywords: [
      "about ingenium consulting",
      "website crm automation agency",
      "connected growth partner",
    ],
  },
  "/team": {
    title: "Meet the Team | Ingenium Consulting",
    description:
      "Meet the Ingenium Consulting team behind strategy, sales, development, and design for connected websites, CRM systems, automation, and AI delivery.",
    path: "/team",
    keywords: [
      "ingenium team",
      "meet the team",
      "founder led delivery",
      "website crm automation team",
      "service business consulting team",
    ],
  },
  "/departments": {
    title: "Legacy Departments Page | Ingenium",
    description: "Legacy departments page retained for reference.",
    path: "/departments",
    keywords: ["legacy departments page"],
    noIndex: true,
  },
  "/website-brief": {
    title: "Website Project Brief | Ingenium",
    description: "Private client intake form.",
    path: "/website-brief",
    keywords: ["website brief"],
    noIndex: true,
  },
  "/internal/revenue-calculator": {
    title: "Revenue Calculator | Ingenium Internal",
    description: "Internal revenue calculator.",
    path: "/internal/revenue-calculator",
    keywords: ["internal revenue calculator"],
    noIndex: true,
  },
};

// Public metadata follows the services currently offered; redirected URLs are excluded from discovery.
const rebuiltPages: Record<string, [string, string]> = {
  "/": ["Websites & CRM for Small Businesses | Ingenium", "Websites, CRM projects, or both built together. Discuss a clearly scoped project with the Ingenium team in Ireland."],
  "/websites": ["Business Website Design | Ingenium", "A website built around your business, with clear scope, mobile-friendly pages, enquiry forms and a supported launch."],
  "/crm": ["CRM Setup & Implementation | Ingenium", "Organise contacts, sales stages and follow-up with a CRM project scoped around your team. Setup, migration and training agreed before delivery."],
  "/connected": ["Website + CRM, Built Together | Ingenium", "Plan your website and CRM as one project, with the core enquiry-to-follow-up connection included in the agreed scope."],
  "/ecommerce": ["Ecommerce Website Development in Ireland | Ingenium", "Plan an online shop around your products, payments, delivery and order handling. See what affects platform choice, ongoing care and launch costs."],
  "/pricing": ["Website & CRM Pricing | Ingenium", "Compare website, CRM and connected project options. Understand setup, ongoing care and what is included before you commit."],
  "/how-we-work": ["How We Work | Ingenium", "From scope and design to testing, launch and handover. See how Ingenium plans website and CRM projects with you."],
  "/services": ["Website & CRM Services | Ingenium", "Choose a website, a CRM project, or both built together. Explore ecommerce and supporting automation services."],
  "/projects": ["Our Work | Ingenium", "Explore published Ingenium project examples, their scope and the work delivered."],
  "/about": ["About the Ingenium Team", "Meet the people responsible for website design, CRM delivery and project conversations at Ingenium Consulting in Carlow, Ireland."],
  "/contact": ["Discuss Your Project | Ingenium", "Tell Ingenium about your website, CRM or ecommerce project. Send an enquiry or contact the team directly."],
  "/demo": ["Request a Demo | Ingenium", "Request a walkthrough of the website and CRM workflow. The Ingenium team will follow up to arrange a suitable time."],
  "/automations": ["Workflow Automation for Sales Teams | Ingenium", "Route new enquiries to the right person, create follow-up tasks and notify colleagues when a sale changes. Start with one task your team repeats."],
  "/ai-agents": ["AI Workflow Support | Ingenium", "Discuss AI assistance for repeatable work, with agreed inputs, review responsibilities and practical limits."],
  "/starter-website": ["Starter Website for Small Businesses & Start-ups | Ingenium", "Websites for small businesses and start-ups, written for you and live in 5 working days. €495 + €50/month, hosting and monthly changes included. Based in Carlow, working across Ireland."],
  "/security": ["Security & Project Responsibilities | Ingenium", "Review how access, data boundaries and approval responsibilities are agreed for Ingenium projects."],
};
for (const [path, [title, description]] of Object.entries(rebuiltPages)) {
  pageSeo[path] = { ...pageSeo[path], title, description, path, keywords: ["Ingenium Consulting", title.split(" | ")[0]] };
}
for (const path of ["/platform", "/implementation", "/implementation-methodology"]) {
  pageSeo[path].noIndex = true;
}

const localBusinessPages: Record<string, [string, string]> = {
  "/": ["Websites, CRM & Connected Systems | Ingenium", "A better website. A clearer next step. Website design, CRM setup and connected enquiry workflows, with clear scope and practical handover. Based in Carlow, Ireland."],
  "/packages": ["Website & Enquiry Follow-up Packages and Prices | Ingenium", "Starter build normally €795, currently €495 plus €49/month care. Up to five pages at €1,495 plus €99/month. CRM work is quoted individually."],
  "/phone-ringing-website": ["Phone Ringing Website for Local Businesses | Ingenium", "Give referrals somewhere to check your services, see your work and get in touch. Website design and copy for local businesses in Ireland."],
  "/never-miss-a-lead": ["Never Miss a Lead: Better Enquiry Follow-up | Ingenium", "Keep customer replies, quotes and next actions in view. Practical enquiry follow-up for local businesses and small teams."],
  "/leads-to-jobs": ["Leads to Jobs: Website & Enquiry Follow-up | Ingenium", "Bring your website and enquiry follow-up together, from checking your services to asking for a quote and hearing back."],
  "/results": ["Irish CRM, Ecommerce & Web Portfolio | Ingenium Consulting", "Filter our projects by industry, service or website type. Explore Carlow Hearing’s appointment system and Nitro’s connected till and online shop."],
  "/how-it-works": ["How Our Consulting Projects Work | Ingenium Consulting", "See how we agree scope, fees and responsibilities, test changes with your team and hand over a working system. Start with a free 15-minute call."],
  "/visibility-check": ["Free Google Visibility Check | Ingenium", "Can local customers find your business online? Request a free, human-reviewed Google Visibility Check for your service and town, delivered by email."],
  "/book-a-call": ["Book a Free 15-minute Call | Ingenium", "Talk through your website, enquiries and quote follow-up with Ingenium. A free 15-minute conversation, with no preparation needed."],
  "/about": ["Meet the Ingenium Consulting Team in Carlow", "Meet the people who plan, build and hand over your project. Learn about our experience in CRM, business processes and web design in Ireland."],
};
for (const [path, [title, description]] of Object.entries(localBusinessPages)) {
  pageSeo[path] = { title, description, path, keywords: ["Ingenium Consulting", "local business websites Ireland", "enquiry follow-up", "Carlow web design"] };
}
for (const path of ["/websites", "/crm", "/connected", "/pricing", "/services", "/projects", "/how-we-work", "/contact", "/demo", "/team", "/starter-website"]) {
  if (pageSeo[path]) pageSeo[path].noIndex = true;
}

// The three-package IA is canonical. Keep metadata free of expiring offer prices.
const corePackagePages: Record<string, [string, string]> = {
  "/": ["Business Growth & Automation for Irish Businesses | Ingenium", "Ingenium sets up CRM and follow-up workflows for Irish teams. Keep your website or connect a new one to manage enquiries. Based in Carlow."],
  "/packages": ["Consulting Engagements & Pricing | Ingenium Consulting", "Compare the €2,500 monthly Consulting Partnership with €1,500 monthly Advisory, one-off process discovery and CRM and website packages."],
  "/starter-website": ["One-Page Website Package for Irish Small Businesses | Ingenium", "See what’s included in a starter website with up to five sections, a mobile-friendly layout, an enquiry form, hosting and ongoing technical care."],
  "/business-growth": ["Website & Glyde CRM Package for Enquiries | Ingenium", "Connect your new website to Glyde so enquiries reach your sales pipeline. Includes one agreed enquiry workflow and training."],
  "/crm-automation": ["Glyde CRM Package for Quotes & Renewals | Ingenium", "See who owns each open quote and when follow-up is due. Glyde brings quotes and renewals into one pipeline your team can test."],
  "/quote-follow-up": ["Quote Follow-Up Checklist for Service Businesses | Ingenium", "Review your last five enquiries. Find where quotes stall, agree an owner and a next action, and decide whether your website or workflow needs work."],
  "/follow-up-calculator": ["Slow Reply Cost Calculator | Ingenium", "Estimate the potential job value affected by slow or missed enquiry replies. Adjust your monthly enquiries, job value and win rate with Ingenium’s free calculator."],
};
for (const [path, [title, description]] of Object.entries(corePackagePages)) {
  pageSeo[path] = { title, description, path, keywords: ["Ingenium Consulting", "small business Ireland", "business growth", "CRM automation", "website design Carlow"] };
}
for (const path of ["/phone-ringing-website", "/never-miss-a-lead", "/leads-to-jobs"]) {
  pageSeo[path].noIndex = true;
}

pageSeo["/tools"] = {
  path: "/tools", title: "Free Business Calculators & Assessments | Ingenium",
  pageType: "CollectionPage",
  socialImage: "/tools/previews/directory.png",
  description: `Explore ${tools.length + 1} free calculators and assessments for sales, CRM, marketing, website conversions, automation and operations. No sign-up required.`,
  keywords: ["business calculators", "free business tools"],
};
for (const tool of tools) {
  const path = "/tools/" + tool.slug;
  const guide = guides[tool.slug];
  pageSeo[path] = {
    path, title: guide.title + " | Ingenium",
    description: guide.description,
    socialImage: "/tools/previews/" + tool.slug + ".png",
    keywords: [tool.title, tool.category],
  };
}
const consultingPages: Record<string, [string, string]> = {
  "/case-studies": ["CRM & Website Case Studies and Examples | Ingenium", "Read how we handled clinic reminders, shared retail stock and cleaning quotes. Compare client projects with clearly labelled fictional examples."],
  "/case-studies/carlow-hearing-crm": ["Carlow Hearing CRM Case Study | Ingenium Consulting", "How Carlow Hearing moved from Excel to Glyde, chose the right contact for family bookings and tested SMS reminders and annual recalls."],
  "/case-studies/farrell-quote-form": ["Cleaning Quote Forms & Client Intake | Farrell Contract Cleaning", "How Farrell Contract Cleaning’s website separates a three-step quote request from the details needed for a home clean or commercial site visit."],
  "/contract-mobilisation/workshop": ["First Shift Workshop for Cleaning Teams | Ingenium Consulting", "Run a 20-minute contract mobilisation workshop with four decisions about staffing, site access and equipment."],
  "/contract-mobilisation": ["Cleaning Contract Mobilisation in Ireland | Ingenium Consulting", "Test how a new cleaning contract moves from sales to site operations. See a first-shift example and review five starts privately."],
  "/contract-mobilisation/decision": ["Contract Mobilisation Decision Brief | Ingenium Consulting", "A worked cleaning contract example comparing a process change, CRM alert and scheduling integration, with a sample discovery proposal."],
  "/tools/contract-mobilisation-check": ["First Shift Check for Cleaning Contractors | Ingenium Consulting", "Compare sales and operations on five site starts. Check first-time acceptance, total staff minutes and print your action plan."],
  "/": ["CRM & Business Process Consulting in Ireland | Ingenium", "Ingenium Consulting helps Irish businesses connect sales and operations. Based in Carlow, we improve handovers and implement CRM systems with your team."],
  "/services": ["Digital Consultancy Services | Ingenium Consulting", "Compare process mapping, CRM implementation, marketing automation, website design and ongoing advice. Choose where to start with your team."],
  "/resources": ["Free Business Resources | Ingenium Consulting", "Find practical guides, calculators, worksheets and examples for quote follow-up, manual admin, slow replies and marketing ROI."],
  "/ebooks": ["Free Ebooks & Checklists | Ingenium Consulting", "Download practical PDFs on quote follow-up, lead scoring, automation, implementation and Pardot."],
  "/attribution": ["Attribution Policy | Ingenium Consulting", "How to credit Ingenium Consulting when citing a guide, tool or worksheet."],
  "/book-a-call": ["Request a Free Discovery Call | Ingenium Consulting", "Leave your number and we’ll contact you to arrange a free 15-minute discovery call about your website, enquiries or business processes."],
};
const serviceMetadata: Record<string, [string, string]> = {
  "digital-strategy": ["Business Process Mapping & Improvement in Ireland | Ingenium", "Trace one workflow with your team. Get a process map, options and a written recommendation on what to change before investing in software."],
  "crm-implementation": ["CRM Implementation & Integration in Ireland | Ingenium", "Plan your CRM rollout, migrate customer records and connect sales with delivery. We configure your system, test handovers and train your team."],
  "ongoing-consultancy": ["Monthly CRM Consulting & Advisory | Ingenium", "Compare 25 hours of hands-on CRM consulting for €2,500 a month with 12 hours of advisory support for €1,500. See scope, response times and terms."],
  "marketing-automation": ["Marketing Automation & Pardot Consulting | Ingenium", "Connect campaigns to sales enquiries, set follow-up rules and check which activity leads to work. Get help with Pardot or your existing email platform."],
  websites: ["Website Design for Irish Service Businesses | Ingenium", "Help customers choose a service and request a quote. We design mobile pages and test how each enquiry reaches your team by email or CRM."],
};
for (const service of consultingServices) {
  consultingPages["/services/" + service.slug] = serviceMetadata[service.slug] ?? [service.name + " | Ingenium Consulting", service.short + " " + service.headline];
}
for (const [path, [title, description]] of Object.entries(consultingPages)) {
  pageSeo[path] = { path, title, description, keywords: ["Ingenium Consulting", "digital consultancy Ireland"] };
}
for (const path of ["/case-studies", "/services", "/resources"]) {
  pageSeo[path].pageType = "CollectionPage";
}
Object.assign(pageSeo["/results"], {
  pageType: "CollectionPage",
  socialImage: "/brand/ingenium-projects.jpg",
  socialImageAlt: "Ingenium Consulting projects featuring Carlow Hearing and Nitro Sports Supplements",
  ogTitle: "Our work in Ireland | Ingenium Consulting",
});
pageSeo["/case-studies/carlow-hearing-crm"].socialImage = "/case-studies/carlow-hearing-crm.webp";
pageSeo["/case-studies/farrell-quote-form"].socialImage = "/project-previews/farrell-quote-mobile.webp";
const studyTitles: Record<string,string> = {
  "nitro-sports-supplements": "Nitro Sports Supplements POS & Shared Stock Case Study",
  "epx-interiors": "Painter and Decorator Website Design | EPX Interiors",
  "earth-and-aura": "Yoga & Pilates Studio Booking Website | Earth & Aura",
  "connie-byrne-yoga": "Yoga Teacher Website Design in Carlow | Connie Byrne Yoga",
  "holland-pianos": "Piano Catalogue & Showroom Website | Holland Pianos",
  "attic-jiu-jitsu": "Jiu Jitsu Family Booking System | Attic Jiu Jitsu",
  "byf-portarlington": "Gym Programme Finder & Member App | BYF Portarlington",
  "taking-care-of-beauty": "Salon Appointment Website Preview | Taking Care of Beauty",
  "kennypm": "Construction Project Management Website | KennyPM",
  "tantrum": "Wedding Band Website & Enquiry Design | Tantrum",
  "emerald-golf-distribution": "Golf Equipment Shop Preview | Emerald Golf Distribution",
  "fight-factory-pro-wrestling": "Wrestling School Website Design | Fight Factory",
};
for (const { path, project, summary, title, badge } of websiteStudies) {
  pageSeo[path] = {
    path, title: studyTitles[project.slug] ?? project.name + " | " + title,
    description: summary, socialImage: project.image, noIndex: Boolean(badge),
    keywords: [project.name, title],
  };
}
pageSeo["/industries"] = {
  path: "/industries",
  title: "Consulting for Hearing Clinics & Retailers | Ingenium",
  description: "Choose a free check for your clinic diary or shop stock. See an Irish client project and explore consulting options for hearing clinics and retailers.",
  pageType: "CollectionPage",
  socialImage: "/brand/ingenium-projects.jpg",
  keywords: [],
};
for (const industry of industries) {
  const path = "/industries/" + industry.slug;
  pageSeo[path] = {
    path, title: industry.title, description: industry.description, keywords: [],
    socialImage: industry.image, socialImageAlt: industry.client + " project by Ingenium Consulting",
  };
}

for (const guide of gatedGuides) {
  const path = "/ebooks/" + guide.slug;
  pageSeo[path] = { path, title: guide.title + " | Free PDF | Ingenium Consulting", description: guide.summary,
    keywords: [guide.title], socialImage: path + ".webp" };
}
export const PAGE_SEO = pageSeo;

export const PRIVATE_PATHS = ["/website-brief"] as const;
export const PRIVATE_PATH_PREFIXES = ["/internal/"] as const;

export const PUBLIC_DISCOVERY_PATHS = Object.entries(pageSeo)
  .filter(([, config]) => !config.noIndex)
  .map(([path]) => path)
  .filter((path) => {
    if (PRIVATE_PATHS.includes(path as (typeof PRIVATE_PATHS)[number])) return false;
    return !PRIVATE_PATH_PREFIXES.some((prefix) => path.startsWith(prefix));
  });

export function buildMetadata(config: PageSeoConfig): Metadata {
  const canonical = config.path === "/" ? SITE_URL : `${SITE_URL}${config.path}`;
  const socialImage = {
    url: config.socialImage ? SITE_URL + config.socialImage : DEFAULT_SOCIAL_IMAGE,
    ...((config.path.startsWith("/case-studies/") || config.path.startsWith("/industries/")) && config.socialImage
      ? { alt: config.socialImageAlt ?? config.title }
      : { width: 1200, height: 630, alt: config.socialImageAlt ?? `${SITE_NAME} social preview` }),
  };

  return {
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    alternates: { canonical },
    openGraph: {
      title: config.ogTitle ?? config.title,
      description: config.ogDescription ?? config.description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_IE",
      type: "website",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: config.ogTitle ?? config.title,
      description: config.ogDescription ?? config.description,
      images: [config.socialImageAlt ? socialImage : socialImage.url],
    },
    robots: config.noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : undefined,
  };
}
