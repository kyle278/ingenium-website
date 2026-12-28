import { LibraryGrid, LibraryHeader, ResourceCard } from "@/components/consulting/ResourceLibrary";
import { buildMetadata, pageSeo } from "@/lib/seo";
import { ConsultingCta } from "@/components/consulting/ConsultingSite";
import Link from "next/link";
export const metadata = buildMetadata(pageSeo["/ebooks"]);
export default function Page() {
  return <article className="consult-page"><LibraryHeader active="/ebooks" title="Ebooks &amp; checklists">Download a fillable PDF to work through with your team. No email address required.</LibraryHeader>
    <LibraryGrid>{[
      ["my-quotes-go-cold", "My quotes go cold", "Decide when and how to follow up on a sent quote."],
      ["lead-scoring-framework", "Lead scoring framework", "Agree which enquiries need attention first."],
      ["automation-audit", "Automation audit", "Identify repeat tasks and decide what to automate."],
      ["three-follow-up-campaigns", "Three follow-up campaigns", "Plan a sequence of useful customer messages."],
      ["automation-roi-workbook", "Automation ROI workbook", "Compare the time saved with the cost of a change."],
      ["implementation-checklist", "Implementation checklist", "Prepare your team for a systems change."],
      ["pardot-decision-guide", "Pardot decision guide", "Consider whether Salesforce Account Engagement fits your needs."],
    ].map(([slug, name, summary]) => <ResourceCard key={slug} title={name} summary={summary}
      href={"/ebooks/"+slug+".pdf"} image={"/ebooks/"+slug+".webp"} label="PDF · 3 pages" download action="Download PDF" />)}</LibraryGrid>
    <div className="consult-actions"><Link href="/quote-follow-up" className="consult-link">Five-enquiry checklist</Link><Link href="/resources" className="consult-link">Browse resources</Link></div>
    <ConsultingCta /></article>;
}
