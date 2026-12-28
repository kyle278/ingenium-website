import Link from "next/link";
import type { Tool } from "@/lib/business-tools";

const topics = {
  "Sales & Revenue": "sales follow-up",
  "Marketing & Acquisition": "campaign performance",
  "Website & SEO": "your website",
  "AI & Automation": "automation opportunities",
  "Strategy & Operations": "your processes",
};

export default function ConsultationLink({ tool }: { tool: Tool }) {
  return <div className="bt-advice">
    <strong>Want to discuss {topics[tool.category]}?</strong>
    <p>Request a free 15-minute call. We’ll contact you to agree a time. Only the tool name carries over to the form.</p>
    <Link className="bt-consult" href={`/book-a-call?tool=${tool.slug}`}>Request a discovery call →</Link>
  </div>;
}
