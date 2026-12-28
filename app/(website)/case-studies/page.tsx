import Link from "next/link";
import { LibraryGrid, LibraryHeader, ResourceCard } from "@/components/consulting/ResourceLibrary";
import { ConsultingCta } from "@/components/consulting/ConsultingSite";
import { buildMetadata, pageSeo } from "@/lib/seo";
import { examples } from "./examples";

export const metadata = buildMetadata(pageSeo["/case-studies"]);
export default function CaseStudiesPage() {
  return <div className="consult-page">
    <LibraryHeader active="/case-studies" title="Case studies">
      These three fictional examples show how a team could improve everyday work. For published client projects, <Link className="consult-link" href="/results">see our work</Link>.
    </LibraryHeader>
    <LibraryGrid>{examples.map(item => <ResourceCard key={item.slug} title={item.title}
      summary={item.summary} href={"/case-studies/sample/"+item.slug} alt={item.alt} image={"/case-studies/"+item.slug+".webp"}
      label={"Sample case study · "+item.sector} action="Read sample" />)}</LibraryGrid>
    <ConsultingCta />
  </div>;
}

