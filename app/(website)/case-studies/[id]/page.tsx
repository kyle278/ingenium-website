import Link from "next/link";
import { NitroOpening, NitroVerification } from "@/components/consulting/NitroStudy";
import ProjectResearch from "@/components/consulting/ProjectResearch";
import styles from "@/components/consulting/carlow.module.css";
import ProjectPreview from "@/components/rebuild/ProjectPreview";
import { websiteStudies } from "@/lib/website-studies";
import { projectPathFor } from "@/lib/project-status";
import { buildMetadata, pageSeo } from "@/lib/seo";
import RouteStructuredData from "../../components/RouteStructuredData";
import { notFound, permanentRedirect } from "next/navigation";

import { caseStudies, getCaseStudyById } from "@/src/lib/caseStudies";
import { getCanonicalProofPathForCaseStudy } from "@/src/lib/proofStories";

interface CaseStudyPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return [...caseStudies.map(study => ({ id: study.id })),
    ...websiteStudies.map(study => ({ id: study.path.split("/").pop()! }))];
}

function findWebsite(id: string) {
  return websiteStudies.find(study => study.path === "/case-studies/" + id);
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const entry = findWebsite((await params).id);
  return entry ? buildMetadata(pageSeo[entry.path]) : {};
}

function WebsiteStudy({ entry }: { entry: typeof websiteStudies[number] }) {
  const { project, title, summary, steps, question, answer, badge, path, related } = entry;
  const nitro = project.slug === "nitro-sports-supplements";
  const shop = project.types.includes("ecommerce");
  const other = websiteStudies.find(s => s.project.slug === related);
  return <article className={`consult-page ${styles.study}`}>
    <RouteStructuredData pathname={path} />
    <header className="consult-hero">
      <div>
        <Link className="consult-link" href={"/results#project-" + project.slug}>← Our work</Link>
        <p className="consult-label">{project.name} · {badge === "WIP" ? "Work in progress" : badge === "Sample" ? "Sample design" : nitro ? "Retail technology" : "Website project"}</p>
        <h1>{title}</h1>
        <p className="consult-lead">{summary}</p>
        <div className="consult-actions">
          <a className="consult-button" href={nitro ? "#stock-demo" : "#details"}>{nitro ? "Try the stock example" : "Explore the project"}</a>
          <a className="consult-link" href={project.url} target="_blank" rel="noopener noreferrer">{badge ? "Open preview" : "Visit website"} ↗</a>
        </div>
      </div>
      <figure style={{minWidth:0, width:"100%"}}>
        <ProjectPreview project={project}/>
        <figcaption className="consult-note">{project.name} · Desktop and mobile views from the project archive</figcaption>
      </figure>
    </header>
    {nitro && <nav aria-label="Nitro project sections" className="consult-actions">
      <a className="consult-link" href="#details">Shared inventory</a>
      <a className="consult-link" href="#storefront">Online store</a>
      <a className="consult-link" href="#verification">Stock tests</a>
      <a className="consult-link" href="#questions">Retailer questions</a>
    </nav>}
    {nitro && <NitroOpening />}
    <section className="consult-method consult-section" id={nitro ? "storefront" : "details"}>
      <div><p className="consult-label">{project.name}</p><h2>{nitro ? "E-commerce for a sports supplement store" : badge ? "Inside the design" : "What we built"}</h2></div>
      <ol>{steps.map(([heading,body]) => <li key={heading}><h3>{heading}</h3><p>{body}</p></li>)}</ol>
    </section>
    {nitro && <NitroVerification />}
    <ProjectResearch slug={project.slug} />
    <section className="consult-split consult-section">
      <h2>{question}</h2><div><p>{answer}</p>
        <div className="consult-actions">
          {(nitro || project.slug === "holland-pianos") && <Link className="consult-link" href="/industries/specialist-retail">Consulting for specialist retailers →</Link>}
          <Link className="consult-link" href={shop ? "/ecommerce" : "/services/websites"}>{shop ? "Plan an online store" : "Explore website consultancy"} →</Link>
          <Link className="consult-link" href={projectPathFor(related)}>Related project · {other?.project.name ?? "Farrell Cleaning"} →</Link>
        </div>
      </div>
    </section>
    <section className="consult-close"><div><h2>{nitro ? "Can your shop sell the last item twice?" : shop ? "Where do shoppers get stuck?" : "What should a visitor do next?"}</h2>
      <p>{nitro ? "Bring one product, your current till and the name of your payment provider to a free 15-minute call. We’ll map what happens when two customers try to buy it." : shop ? "Bring a product with a complicated buying decision to a free 15-minute call." : "Bring an example of a booking or enquiry you want to improve."}</p></div>
      <Link className="consult-button" href={nitro ? "/book-a-call?service=ecommerce&focus=nitro-pos" : "/book-a-call?focus=websites"}>{nitro ? "Discuss your POS" : "Discuss your website"}</Link>
    </section>
  </article>;
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { id } = await params;
  const website = findWebsite(id);
  if (website) return <WebsiteStudy entry={website} />;
  const study = getCaseStudyById(id);

  if (!study) {
    notFound();
  }

  const canonicalPath = getCanonicalProofPathForCaseStudy(id);

  if (!canonicalPath) {
    notFound();
  }

  permanentRedirect(canonicalPath);
}
