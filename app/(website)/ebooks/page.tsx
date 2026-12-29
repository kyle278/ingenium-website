import { LibraryGrid, LibraryHeader, ResourceCard } from "@/components/consulting/ResourceLibrary";
import { buildMetadata, pageSeo } from "@/lib/seo";
import { ConsultingCta } from "@/components/consulting/ConsultingSite";
import { guides } from "@/lib/ebooks";
import Link from "next/link";

export const metadata = buildMetadata(pageSeo["/ebooks"]);
export default function Page() {
  return <article className="consult-page">
    <LibraryHeader active="/ebooks" title="Ebooks &amp; checklists">
      All seven guides are free. Download two straight away or fill in a short form for the other five.
    </LibraryHeader>
    <LibraryGrid>{guides.map(({slug, title, summary, points}) =>
      <ResourceCard key={slug} title={title} summary={summary}
        href={"/ebooks/"+slug+(points ? "" : ".pdf")} image={"/ebooks/"+slug+".webp"}
        label={points ? "Free PDF · Short form" : "Free PDF · No form"} download={!points}
        action={points ? "Preview guide" : "Download PDF"} />
    )}</LibraryGrid>
    <div className="consult-actions"><Link href="/quote-follow-up" className="consult-link">Five-enquiry checklist</Link><Link href="/resources" className="consult-link">Browse resources</Link></div>
    <ConsultingCta />
  </article>;
}
