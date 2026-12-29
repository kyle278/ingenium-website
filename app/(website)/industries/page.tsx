import Link from "next/link";
import { industries } from "@/lib/industries";
import { buildMetadata, pageSeo } from "@/lib/seo";
import RouteStructuredData from "../components/RouteStructuredData";

export const metadata = buildMetadata(pageSeo["/industries"]);

export default function Industries() {
  return <article className="consult-page">
    <RouteStructuredData pathname="/industries" />
    <header className="consult-page-hero">
      <p className="consult-label">Industries · Ireland</p>
      <h1>Consulting for hearing clinics and specialist retailers</h1>
      <p className="consult-lead">What does your team have to check in two places? Choose your industry to try a free check, see a client project and work out where to start.</p>
    </header>
    {industries.map(item => <section key={item.slug} className="consult-section consult-split">
      <div><p className="consult-label">{item.name}</p><h2>{item.service}</h2></div>
      <div><p>{item.summary}</p><div className="consult-actions">
        <Link className="consult-button" href={"/industries/" + item.slug}>{item.slug === "audiology" ? "Explore clinic workflows" : "Explore retail stock control"}</Link>
        <Link className="consult-link" href={item.project}>See the {item.client} project →</Link>
      </div></div>
    </section>)}
    <section className="consult-close"><div><h2>Work in a different industry?</h2>
      <p>Start with the task that takes up your team’s time.</p></div>
      <Link className="consult-button" href="/services">Browse consulting services</Link>
    </section>
  </article>;
}
