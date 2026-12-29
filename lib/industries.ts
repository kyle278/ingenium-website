import { audiology } from "./industry-audiology";
import { retail } from "./industry-retail";

export const industries = [
  {
    ...audiology,
    service: "Audiology CRM implementation",
    summary: "Check who gets an appointment reminder and when a booking should stop a recall.",
    image: "/case-studies/carlow-hearing-crm.webp",
    client: "Carlow Hearing",
    project: "/case-studies/carlow-hearing-crm",
    tool: "/tools/crm-health-assessment",
    toolName: "Assess your CRM",
  },
  {
    ...retail,
    service: "Retail EPOS and ecommerce integration",
    summary: "Check whether your till and online shop agree on stock while a payment is pending.",
    image: "/project-previews/nitro-sports-supplements-20261203-desktop.webp",
    client: "Nitro Sports Supplements",
    project: "/case-studies/nitro-sports-supplements-website",
    tool: "/tools/manual-data-entry-cost-calculator",
    toolName: "Estimate the cost of updating stock by hand",
  },
];
