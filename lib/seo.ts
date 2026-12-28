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
export const ORGANIZATION_PHONE = "+353 85 830 2554";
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
  "Digital consultancy for Irish businesses. Websites, process mapping, CRM and marketing automation. Based in Carlow.";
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
    title: "Support Process | Ingenium Consulting",
    description:
      "Review Ingenium's basic support process for active website, CRM, automation, reporting, and AI workflow clients.",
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
  "/case-studies": {
    title: "Sample Case Studies | Ingenium Consulting",
    description: "Explore fictional case studies on joinery quotes, duplicate trade orders and survey appointments.",
    path: "/case-studies",
    keywords: [...keywordClusters.proof],
    pageType: "CollectionPage",
    noIndex: true,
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
    title: "Revenue Systems Teardown | Ingenium",
    description:
      "Request a teardown of the gaps between your website, CRM, automation, delivery handoff, and reporting.",
    path: "/revenue-systems-teardown",
    keywords: ["revenue systems teardown", "crm teardown", "lead routing audit", ...keywordClusters.platform],
    pageType: "ContactPage",
  },
  "/technical-review": {
    title: "Technical Review | Ingenium",
    description:
      "Request a technical review covering architecture, approvals, audit history, and data-handling boundaries.",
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
  "/ecommerce": ["Ecommerce Website Projects | Ingenium", "Discuss an online store with a defined catalogue, checkout and launch scope. Platform, payment and integration costs explained separately."],
  "/pricing": ["Website & CRM Pricing | Ingenium", "Compare website, CRM and connected project options. Understand setup, ongoing care and what is included before you commit."],
  "/how-we-work": ["How We Work | Ingenium", "From scope and design to testing, launch and handover. See how Ingenium plans website and CRM projects with you."],
  "/services": ["Website & CRM Services | Ingenium", "Choose a website, a CRM project, or both built together. Explore ecommerce and supporting automation services."],
  "/projects": ["Our Work | Ingenium", "Explore published Ingenium project examples, their scope and the work delivered."],
  "/about": ["About the Ingenium Team", "Meet the people responsible for website design, CRM delivery and project conversations at Ingenium Consulting in Carlow, Ireland."],
  "/contact": ["Discuss Your Project | Ingenium", "Tell Ingenium about your website, CRM or ecommerce project. Send an enquiry or contact the team directly."],
  "/demo": ["Request a Demo | Ingenium", "Request a walkthrough of the website and CRM workflow. The Ingenium team will follow up to arrange a suitable time."],
  "/automations": ["CRM & Follow-Up Automation | Ingenium", "Explore scoped automation for enquiry routing, tasks and follow-up, with clear ownership and review steps."],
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
  "/results": ["Our Work: CRM Workflows & Website Projects | Ingenium", "Explore quote and renewal workflows using sample data, a published enquiry form, and website projects by Ingenium."],
  "/how-it-works": ["How It Works: We Draft, You Approve | Ingenium", "Start with a free 15-minute call. We gather the details, draft your content, build and check the customer journey with you."],
  "/visibility-check": ["Free Google Visibility Check | Ingenium", "Can local customers find your business online? Request a free, human-reviewed Google Visibility Check for your service and town, delivered by email."],
  "/book-a-call": ["Book a Free 15-minute Call | Ingenium", "Talk through your website, enquiries and quote follow-up with Ingenium. A free 15-minute conversation, with no preparation needed."],
  "/about": ["Meet the Website, Design & CRM Team | Ingenium", "Meet Kyle, Clayton and Sophie: the people behind Ingenium website design, technical delivery, CRM implementation and project conversations. Based in Carlow."],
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
  "/packages": ["CRM, Business Growth & Starter Website Packages | Ingenium", "Compare CRM and automation for established teams, a new website with enquiry management, and Starter Website for a first site."],
  "/starter-website": ["Starter Website for Irish Small Businesses | Ingenium", "A professional one-page website with up to five sections, mobile-friendly design, enquiry form and basic SEO. Hosting and technical care at 50 euro per month. No VAT charged."],
  "/business-growth": ["Business Growth: Enquiry Management & Website | Ingenium", "Connect your new website to Ingenium Portal so enquiries reach your sales pipeline. Includes one agreed enquiry workflow and training."],
  "/crm-automation": ["CRM & Automation for Irish Teams | Ingenium", "See who owns each open quote and when follow-up is due. Ingenium Portal brings quotes and renewals into one pipeline your team can test."],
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
  description: `Explore ${tools.length} free calculators and assessments for sales, CRM, marketing, website conversions, automation and operations. No sign-up required.`,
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
  "/": ["Digital Consultancy, Websites & CRM | Ingenium Consulting", "Based in Carlow, we help Irish businesses improve websites, track enquiries, follow up on quotes and make better use of CRM and marketing automation."],
  "/services": ["Digital Consultancy Services | Ingenium Consulting", "Website design, process mapping, CRM implementation, marketing automation and ongoing Salesforce and Pardot advice."],
  "/resources": ["Free Business Resources | Ingenium Consulting", "Find practical guides, calculators, worksheets and examples for quote follow-up, manual admin, slow replies and marketing ROI."],
  "/ebooks": ["Free Ebooks & Checklists | Ingenium Consulting", "Download practical PDFs on quote follow-up, lead scoring, automation, implementation and Pardot."],
  "/attribution": ["Attribution Policy | Ingenium Consulting", "How to credit Ingenium Consulting when citing a guide, tool or worksheet."],
  "/book-a-call": ["Request a Free Discovery Call | Ingenium Consulting", "Leave your number and we’ll contact you to arrange a free 15-minute discovery call about your website, enquiries or business processes."],
};
for (const service of consultingServices) {
  consultingPages["/services/" + service.slug] = [service.name + " | Ingenium Consulting", service.short + " " + service.headline];
}
for (const [path, [title, description]] of Object.entries(consultingPages)) {
  pageSeo[path] = { path, title, description, keywords: ["Ingenium Consulting", "digital consultancy Ireland"] };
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
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} social preview`,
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
      images: [socialImage.url],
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
