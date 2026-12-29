import RouteStructuredData from "../components/RouteStructuredData";
import Link from "next/link";
import { LibraryGrid, LibraryHeader, ResourceCard } from "@/components/consulting/ResourceLibrary";
import { ConsultingCta } from "@/components/consulting/ConsultingSite";
import { buildMetadata, pageSeo } from "@/lib/seo";
import { websiteStudies } from "@/lib/website-studies";
import { examples } from "./examples";

export const metadata = buildMetadata(pageSeo["/case-studies"]);
export default function CaseStudiesPage() {
  return <div className="consult-page">
    <RouteStructuredData pathname="/case-studies" />
    <LibraryHeader active="/case-studies" title="Client case studies and worked examples">
      Explore CRM implementation, e-commerce and website projects alongside three fictional examples. <Link className="consult-link" href="/results">Browse all projects by service and industry</Link>.
    </LibraryHeader>
    <div className="consult-services">
      <Link className="consult-service-row" href="/case-studies/carlow-hearing-crm">
        <h2>Carlow Hearing</h2><p>Audiology CRM · Appointment scheduling, check-in, consent and six SMS workflows.</p><span>Read project →</span>
      </Link>
      <Link className="consult-service-row" href="/case-studies/farrell-quote-form">
        <h2>Farrell Contract Cleaning</h2><p>Past client work · A three-step quote form for homes and businesses.</p><span>Read project →</span>
      </Link>
      {websiteStudies.filter(entry => !entry.badge).map(({project, path, title}) =>
        <Link key={path} className="consult-service-row" href={path}>
          <h2>{project.name}</h2><p>{title}</p><span>Read project →</span>
        </Link>)}
    </div>
    <h2 className="consult-section">Fictional worked examples</h2>
    <LibraryGrid>{examples.map(item => <ResourceCard key={item.slug} title={item.title}
      summary={item.summary} href={"/case-studies/sample/"+item.slug} alt={item.alt} image={"/case-studies/"+item.slug+".webp"}
      label={"Sample case study · "+item.sector} action="Read sample" />)}</LibraryGrid>
    <ConsultingCta />
  </div>;
}

