import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { industries } from "@/lib/industries";
import { buildMetadata, pageSeo } from "@/lib/seo";
import styles from "@/components/consulting/carlow.module.css";
import RouteStructuredData from "../../components/RouteStructuredData";
import WorkflowCheck from "../WorkflowCheck";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

async function resolveIndustry({ params }: Props) {
  const { slug } = await params;
  return industries.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const item = await resolveIndustry(props);
  return buildMetadata(pageSeo["/industries/" + item.slug]);
}

export default async function IndustryPage(props: Props) {
  const item = await resolveIndustry(props);
  const clinic = item.slug === "audiology";
  const call = "/book-a-call?focus=" + item.slug;
  return <article className={`consult-page ${styles.study}`}>
    <RouteStructuredData pathname={"/industries/" + item.slug} />
    <header className="consult-hero">
      <div>
        <Link className="consult-link" href="/industries">← Industries</Link>
        <p className="consult-label">{clinic ? "Audiology · Ireland" : "Specialist retail · Ireland"}</p>
        <h1>{item.headline}</h1>
        <p className="consult-lead">{item.intro}</p>
        <div className="consult-actions">
          <a className="consult-button" href="#check">{clinic ? "Check your recall process" : "Try the last-item test"}</a>
          <Link className="consult-link" href={call}>{item.cta} →</Link>
        </div>
      </div>
      <figure className="consult-example">
        <Image src={item.image} alt={clinic ? "Hearing aids beside an example assessment booked by a relative, with a reminder scheduled" : "Nitro Sports Supplements online shop"} width={clinic ? 1536 : 1200} height={clinic ? 1024 : 833} sizes="(max-width: 760px) 94vw, 40vw" priority />
        <figcaption><Link className="consult-link" href={item.project}>{item.client} case study →</Link></figcaption>
      </figure>
    </header>
    <section className="consult-section consult-split">
      <div><p className="consult-label">{clinic ? "At reception" : "On the shop floor"}</p><h2>{item.problemTitle}</h2></div>
      <ul className="consult-statement-list">{item.problems.map(([title, detail]) =>
        <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ul>
    </section>
    <section className="consult-section consult-split" id="check">
      <div><p className="consult-label">Free self-check</p><h2>{item.checkTitle}</h2>
        <p>Choose an answer for each question. You’ll get practical steps for anything you’re unsure about. No email needed.</p>
      </div>
      <WorkflowCheck checks={item.checks} />
    </section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">Client work · {item.client}</p><h2>{item.proofTitle}</h2></div>
      <div><p>{item.proof}</p><div className="consult-actions">
        <Link className="consult-link" href={item.project}>Read the {item.client} project →</Link>
        {!clinic && <Link className="consult-link" href="/case-studies/holland-pianos-website">See how Holland Pianos handles showroom enquiries →</Link>}
      </div></div>
    </section>
    <section className="consult-section consult-method">
      <div><p className="consult-label">{item.service}</p><h2>{item.methodTitle}</h2>
        <div className="consult-actions"><Link className="consult-link" href={clinic ? "/services/crm-implementation" : "/ecommerce"}>
          {clinic ? "Explore CRM implementation" : "Explore ecommerce services"} →</Link></div></div>
      <ol>{item.steps.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ol>
    </section>
    <section className="consult-section consult-split">
      <h2>{clinic ? "What does a clinic CRM review cost?" : "What does a retail systems review cost?"}</h2>
      <div><p>{item.price}</p><div className="consult-actions">
        <Link className="consult-link" href="/packages">Compare consulting fees →</Link>
        <Link className="consult-link" href={item.tool}>{item.toolName} →</Link>
      </div></div>
    </section>
    <section className="consult-section consult-split">
      <h2>{clinic ? "Questions from hearing clinics" : "Questions from shop owners"}</h2>
      <div className={styles.rules}>{item.questions.map(([question, answer], i) =>
        <details key={question} open={i === 0}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
    <section className="consult-close">
      <div><h2>{item.callTitle}</h2><p>{item.callCopy}</p></div>
      <Link className="consult-button" href={call}>Request a free 15-minute call</Link>
    </section>
  </article>;
}
