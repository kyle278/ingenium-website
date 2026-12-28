import { buildMetadata, pageSeo } from "@/lib/seo";
import { ConsultingCta } from "@/components/consulting/ConsultingSite";
import Link from "next/link";
export const metadata = buildMetadata(pageSeo["/ebooks"]);
export default function Page() {
  return <article className="consult-page"><header className="consult-page-hero"><p className="consult-label">Ingenium Consulting</p>
    <h1>Ebooks & checklists</h1><p className="consult-lead">Download a PDF to work through with your team. No email address required.</p></header>
    <div className="consult-services">{[
      ["my-quotes-go-cold", "My quotes go cold", "Decide when and how to follow up on a sent quote."],
      ["lead-scoring-framework", "Lead scoring framework", "Agree which enquiries need attention first."],
      ["automation-audit", "Automation audit", "Identify repeat tasks and decide what to automate."],
      ["three-follow-up-campaigns", "Three follow-up campaigns", "Plan a sequence of useful customer messages."],
      ["automation-roi-workbook", "Automation ROI workbook", "Compare the time saved with the cost of a change."],
      ["implementation-checklist", "Implementation checklist", "Prepare your team for a systems change."],
      ["pardot-decision-guide", "Pardot decision guide", "Consider whether Salesforce Account Engagement fits your needs."],
    ].map(([slug, name, summary]) => <a className="consult-service-row" key={slug} href={`/ebooks/${slug}.pdf`} download><h3>{name}</h3><p>{summary}</p><span>Download PDF ↓</span></a>)}</div>
    <div className="consult-actions"><Link href="/quote-follow-up" className="consult-link">Five-enquiry checklist</Link><Link href="/resources" className="consult-link">Browse resources</Link></div>
    <ConsultingCta /></article>;
}
