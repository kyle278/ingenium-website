import Link from "next/link";
import ProjectResearch from "@/components/consulting/ProjectResearch";
import Image from "next/image";
import { buildMetadata, pageSeo } from "@/lib/seo";
import RouteStructuredData from "../../components/RouteStructuredData";

export const metadata = buildMetadata(pageSeo["/case-studies/farrell-quote-form"]);
export default function Page() {
  return <article className="consult-page">
    <RouteStructuredData pathname="/case-studies/farrell-quote-form" />
    <header className="consult-hero">
      <div><Link className="consult-link" href="/results#project-farrell-cleaning">← Our work</Link>
        <p className="consult-label">Past client work · Farrell Contract Cleaning</p>
        <h1>Cleaning quote forms and client intake for Farrell</h1>
        <p className="consult-lead">A home clean and a commercial site visit call for different first conversations. We designed a three-step quote request for Farrell that starts with the service and the customer’s preferred way to hear back.</p>
      </div>
      <figure style={{maxWidth:270,justifySelf:"center"}}>
        <Image src="/project-previews/farrell-quote-mobile.webp" alt="Step one of the Farrell quote form with service, name and contact preferences" width={716} height={1394} sizes="270px" priority />
        <figcaption className="consult-note">Project archive · First step of the original form</figcaption>
      </figure>
    </header>
    <section className="consult-split">
      <h2>Two decisions in the first step</h2>
      <div><p><strong>Which service?</strong> Customers could select the cleaning service before describing the job. The person preparing a quote could use that selection to decide which questions to ask next.</p>
        <p><strong>How should we reply?</strong> Email, phone and either were explicit choices. Giving a number and an email address alone would leave the team guessing which to use.</p></div>
    </section>
    <ProjectResearch slug="farrell-cleaning" />
    <section className="consult-section consult-split">
      <h2>How to test a similar form</h2>
      <div><p>Send two dummy requests, one for each service. Choose email for one and phone for the other. Ask the person receiving them to identify the service, preferred channel and next action without opening the website.</p>
        <p>For your next five real enquiries, count how often the team has to ask for information already entered. That tests whether the answers reach the right person. This is a suggested test for your team. We have no measured conversion or response-time result to report for Farrell.</p>
        <div className="consult-actions"><Link className="consult-link" href="/quote-follow-up">Review your last five enquiries →</Link><a className="consult-link" href="https://www.farrellcleaning.ie/" target="_blank" rel="noopener noreferrer">Visit Farrell Cleaning ↗</a></div>
      </div>
    </section>
    <section className="consult-close"><div><h2>What happens after submit?</h2><p>Trace an enquiry from your form to the person responsible for replying.</p></div><Link className="consult-button" href="/services/websites">Explore enquiry design</Link></section>
  </article>;
}
