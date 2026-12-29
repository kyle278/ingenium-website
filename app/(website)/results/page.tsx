import Link from "next/link";
import RouteStructuredData from "../components/RouteStructuredData";
import { EditorFlow, EditorSection } from "@/components/website-editor/Editable";
import CurrentProjects from "@/components/rebuild/CurrentProjects";
import { getPublishedProjects, getPortalProjectTitle, getPortalProjectSummary, getPortalProjectPresentation } from "@/lib/portalIntegration/projects";
import { matchServices, portfolio, type Work } from "@/lib/portfolio";
import { buildMetadata, pageSeo, SITE_URL } from "@/lib/seo";

export const metadata = buildMetadata(pageSeo["/results"]);

export default async function ResultsPage() {
  const { projects } = await getPublishedProjects();
  const published: Work[] = projects.filter(p=>!portfolio.some(item=>item.slug === p.slug)).map(p=>{
    const presentation = getPortalProjectPresentation(p);
    const description = getPortalProjectSummary(p) || (presentation.teaser.missing ? "" : presentation.teaser.text);
    return {
      slug:p.slug, name:getPortalProjectTitle(p), href:"/projects/" + p.slug,
      description:description.length > 110 ? description.slice(0,107).replace(/\s+\S*$/, "") + "…" : description,
      formats:[], industries:presentation.industry.missing ? [] : [presentation.industry.text],
      ...matchServices(presentation.services.filter(s=>!s.missing).map(s=>s.text))
    };
  });

  return <><RouteStructuredData pathname="/results" />
    <EditorFlow containerId="rebuild.app.website.results.page.tsx.flow.ef446cdafbd9" className="local-page core-packages-page">
      <EditorSection editorId="work.showcase.intro" className="work-showcase-intro" aria-labelledby="work-heading">
        <h1 id="work-heading">Business consulting and technology projects</h1>
        <p>Filter our work for Irish businesses by service or industry, from CRM and automation to websites and e-commerce.</p>
      </EditorSection>
      <CurrentProjects published={published} site={SITE_URL} />
      <section className="core-section core-close">
        <div><h2>Have a project in mind?</h2>
          <p>Explore <Link className="rebuild-text-link" href="/services/crm-implementation">CRM implementation</Link>, <Link className="rebuild-text-link" href="/services/websites">website design</Link> or <Link className="rebuild-text-link" href="/ecommerce">e-commerce consultancy</Link>.</p>
        </div>
        <Link className="rebuild-button" href="/book-a-call">Discuss your project</Link>
      </section>
    </EditorFlow>
  </>;
}
