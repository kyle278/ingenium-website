import { industries } from "@/lib/industries";
import { tools, version } from "@/lib/business-tools";
import { getSeoRevision,mergeManagedSchemas } from "@/lib/portalIntegration/seo-runtime";
import { pageSeo as managedSeo } from "@/lib/portalIntegration/seo-adapter";

import {
  ORGANIZATION_ADDRESS,
  ORGANIZATION_ALTERNATE_NAME,
  ORGANIZATION_EMAIL,
  ORGANIZATION_NAME,
  ORGANIZATION_LEGAL_NAME,
  ORGANIZATION_PHONE,
  ORGANIZATION_SAME_AS,
  PRIVATE_PATHS,
  PRIVATE_PATH_PREFIXES,
  SITE_NAME,
  SITE_URL,
  pageSeo,
} from "@/lib/seo";

type JsonLd = Record<string, unknown>;

const routeLabelMap: Record<string, string> = {
  "/tools": "Free business tools",
  "/tools/contract-mobilisation-check": "First Shift Check",
  ...Object.fromEntries(tools.map(t => ["/tools/" + t.slug, t.title])),
  "/packages": "Packages",
  "/starter-website": "Starter Website",
  "/business-growth": "Business Growth",
  "/crm-automation": "CRM & Automation",
  "/phone-ringing-website": "Phone Ringing Website",
  "/never-miss-a-lead": "Never Miss a Lead",
  "/leads-to-jobs": "Leads to Jobs",
  "/results": "Our work",
  "/case-studies/nitro-sports-supplements-website": "Nitro Sports Supplements POS and e-commerce",
  "/case-studies/carlow-hearing-crm": "Carlow Hearing CRM",
  "/case-studies/farrell-quote-form": "Farrell Contract Cleaning",
  "/how-it-works": "How it works",
  "/visibility-check": "Free visibility check",
  "/follow-up-calculator": "Follow-up cost calculator",
  "/book-a-call": "Book a free call",
  "/": "Home",
  "/services": "Services",
  "/connected": "Website + CRM",
  "/ecommerce": "Ecommerce",
  "/pricing": "Pricing",
  "/how-we-work": "How we work",
  "/websites": "Websites",
  "/crm": "CRM",
  "/ai-agents": "AI Agents",
  "/automations": "Automations",
  "/security": "Security",
  "/security-review": "Security Review",
  "/data-handling": "Data Handling",
  "/privacy": "Privacy",
  "/support": "Support",
  "/implementation-methodology": "Implementation Methodology",
  "/case-studies": "Case studies",
  "/implementation": "Implementation",
  "/projects": "Projects",
  "/about": "About",
  "/team": "Team",
  "/contact": "Contact",
  "/demo": "Demo",
  "/revenue-systems-teardown": "Revenue Systems Teardown",
  "/technical-review": "Technical Review",
};

function normalizePathname(pathname: string) {
  if (pathname === "/index") {
    return "/";
  }

  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed.length > 0 ? trimmed : "/";
}

function formatSegmentLabel(segment: string) {
  return segment
    .split("-")
    .map((part) => (part.length > 0 ? `${part.charAt(0).toUpperCase()}${part.slice(1)}` : part))
    .join(" ");
}

function toAbsoluteUrl(pathname: string) {
  return pathname && pathname !== "/" ? `${SITE_URL}${pathname}` : SITE_URL;
}

function isPrivatePath(pathname: string) {
  return (
    PRIVATE_PATHS.includes(pathname as (typeof PRIVATE_PATHS)[number]) ||
    PRIVATE_PATH_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  );
}

function buildBreadcrumb(pathname: string): JsonLd {
  const normalizedPathname = normalizePathname(pathname);
  const segments = normalizedPathname.split("/").filter(Boolean);
  const items = [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }];
  let builtPath = "";

  segments.forEach((segment, index) => {
    builtPath += `/${segment}`;
    items.push({
      "@type": "ListItem",
      position: index + 2,
      name: routeLabelMap[builtPath] ?? formatSegmentLabel(segment),
      item: toAbsoluteUrl(builtPath),
    });
  });

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${toAbsoluteUrl(normalizedPathname)}#breadcrumb`,
    itemListElement: items,
  };
}

function buildOrganizationSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORGANIZATION_NAME,
    alternateName: ORGANIZATION_ALTERNATE_NAME,
    legalName: ORGANIZATION_LEGAL_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/ingenium-logo.png`,
    email: ORGANIZATION_EMAIL,
    telephone: ORGANIZATION_PHONE,
    address: {
      "@type": "PostalAddress",
      ...ORGANIZATION_ADDRESS,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales and support",
      email: ORGANIZATION_EMAIL,
      telephone: ORGANIZATION_PHONE,
      url: `${SITE_URL}/book-a-call`,
    },
    areaServed: ["Ireland"],
    sameAs: [...ORGANIZATION_SAME_AS],
    description:
      "Ingenium Consulting provides website design, process mapping, CRM implementation, marketing automation and ongoing digital advice.",
  };
}

function buildWebSiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

function buildWebPageSchema(pathname: string): JsonLd | null {
  const normalizedPathname = normalizePathname(pathname);
  const config = pageSeo[normalizedPathname];
  if (!config || config.noIndex) return null;

  const tool = tools.find(t => "/tools/" + t.slug === normalizedPathname);
  const url = toAbsoluteUrl(normalizedPathname);
  const industry = industries.find(item => normalizedPathname === "/industries/" + item.slug);
  const isService = normalizedPathname.startsWith("/services/");
  const mainEntity = normalizedPathname === "/services" ? {
    "@type": "ItemList",
    itemListElement: Object.values(pageSeo)
      .filter(item => item.path.startsWith("/services/") && !item.noIndex)
      .map((item, index) => ({
        "@type": "ListItem", position: index + 1,
        name: item.title.split(" | ")[0], url: toAbsoluteUrl(item.path),
      })),
  } : industry || isService ? {
    "@type": "Service", "@id": url + "#service", url,
    name: industry?.service ?? config.title.split(" | ")[0], description: config.description,
    provider: { "@id": SITE_URL + "/#organization" },
    areaServed: { "@type": "Country", name: "Ireland" },
    ...(industry && { subjectOf: { "@id": SITE_URL + industry.project + "#webpage" } }),
  } : normalizedPathname === "/industries" ? {
    "@type": "ItemList", numberOfItems: industries.length,
    itemListElement: industries.map((item, i) => ({
      "@type": "ListItem", position: i + 1, name: item.service, url: url + "/" + item.slug,
    })),
  } : tool ? {
    "@type": "WebApplication",
    "@id": url + "#tool",
    name: tool.title,
    description: config.description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "JavaScript enabled",
    softwareVersion: version,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR", url },
    publisher: { "@id": SITE_URL + "/#organization" },
  } : normalizedPathname === "/results" ? { "@id": url + "#projects" } : normalizedPathname === "/tools" ? {
    "@type": "ItemList",
    numberOfItems: tools.length,
    itemListElement: tools.map((t, i) => ({
      "@type": "ListItem", position: i + 1, name: t.title, url: url + "/" + t.slug,
    })),
  } : undefined;
  return {
    mainEntity,
    ...(config.socialImage && { image: SITE_URL + config.socialImage }),
    "@context": "https://schema.org",
    "@type": config.pageType ?? "WebPage",
    "@id": `${toAbsoluteUrl(normalizedPathname)}#webpage`,
    name: config.title,
    description: config.description,
    url: toAbsoluteUrl(normalizedPathname),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    ...(normalizedPathname !== "/" && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

function buildServiceSchema(pathname: string): JsonLd | null {
  const normalizedPathname = normalizePathname(pathname);
  const servicePaths = ["/phone-ringing-website", "/never-miss-a-lead", "/leads-to-jobs", "/ecommerce", "/automations", "/ai-agents"];
  const config = pageSeo[normalizedPathname];
  const service = servicePaths.includes(normalizedPathname) && config
    ? { name: config.title.split(" | ")[0], description: config.description }
    : null;
  if (!service) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${toAbsoluteUrl(normalizedPathname)}#service`,
    name: service.name,
    description: service.description,
    provider: { "@id": `${SITE_URL}/#organization` },
    url: toAbsoluteUrl(normalizedPathname),
  };
}

export default async function RouteStructuredData({pathname}:{pathname:string}) {
  const revision=await getSeoRevision();const override=revision?managedSeo(revision.snapshot,toAbsoluteUrl(pathname)):null;

  if (isPrivatePath(pathname) || pathname === "/blog" || pathname.startsWith("/blog/") || /\/(confirmed|thanks)$/.test(pathname)) return null;

  const schemas = [buildOrganizationSchema(), buildWebSiteSchema()];
  if (normalizePathname(pathname) !== "/") schemas.push(buildBreadcrumb(pathname));
  const pageSchema = buildWebPageSchema(pathname);
  const serviceSchema = buildServiceSchema(pathname);

  if (pageSchema) schemas.push(pageSchema);
  if (serviceSchema) schemas.push(serviceSchema);

  return (
    <>
      {mergeManagedSchemas(schemas,override?.schema).map((schema, index) => (
        <script
          key={`${pathname}-jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
