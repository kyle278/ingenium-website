import type { StaticImageData } from "next/image";

import claytonHeadshot from "../../ingeniumTeam/clayton-long-ingenium-blue.webp";
import kyleHeadshot from "../../ingeniumTeam/kyle-redmond-ingenium-blue.webp";
import sophieHeadshot from "../../ingeniumTeam/sophie-coleman-ingenium-blue.webp";

export interface TeamMemberRecord {
  name: string;
  role: string;
  email: string;
  linkedinUrl: string;
  websiteUrl?: string;
  category: string;
  accent: string;
  summary: string;
  focus: string[];
  image: StaticImageData;
  imageClassName?: string;
}

export const teamMembers: TeamMemberRecord[] = [
  {
    name: "Kyle Redmond",
    role: "Founder, Ingenium",
    email: "kyle@ingeniumconsulting.net",
    linkedinUrl: "https://www.linkedin.com/in/kyle-redmond-2020/",
    category: "Founder, Ingenium",
    accent: "from-[rgba(0,87,191,0.18)] via-white to-[rgba(0,103,102,0.14)]",
    summary:
      "Previously Lead Solutions Consultant at MarCloud and Salesforce Consultant at Tether, Kyle leads process discovery, CRM implementation and adoption with sales and operations teams.",
    focus: ["Web design", "CRM development", "Automation and AI design"],
    image: kyleHeadshot,
  },
  {
    name: "Clayton Long",
    role: "Co-Owner / Head of Sales",
    email: "clayton@ingeniumconsulting.net",
    linkedinUrl: "https://www.linkedin.com/in/clayton-long-518201368/",
    category: "Co-Owner / Head of Sales",
    accent: "from-[rgba(0,103,102,0.16)] via-white to-[rgba(0,87,191,0.10)]",
    summary:
      "Clayton owns commercial conversations, qualification, and sales process clarity so prospects understand the work, the rollout, and the right next step quickly.",
    focus: ["Sales discovery", "Commercial fit", "Buyer guidance"],
    image: claytonHeadshot,
  },
  {
    name: "Sophie Coleman",
    role: "Lead Design Consultant",
    email: "sophie@ingeniumconsulting.net",
    linkedinUrl: "https://www.linkedin.com/in/sophie-coleman-912384205/",
    websiteUrl: "https://sophie-coleman-design-website.vercel.app",
    category: "Lead Design Consultant",
    accent: "from-[rgba(24,28,31,0.08)] via-white to-[rgba(0,87,191,0.12)]",
    summary:
      "Sophie shapes the visual system across brand, layout, and presentation so the work feels polished, legible, and commercially credible from first impression onward.",
    focus: ["Graphic design", "Brand guidelines", "Design Consulting"],
    image: sophieHeadshot,
  },
];
