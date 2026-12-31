import Partnerships from "@/components/consulting/Partnerships";
import Image from "next/image";
import Link from "next/link";
import { EditorFlow, EditorSection, EditorText } from "@/components/website-editor/Editable";
import { consultingServices } from "@/lib/consulting";
import { teamMembers } from "@/src/lib/team";

export function ConsultingCta({ focus }: { focus?: string } = {}) {
  const service = consultingServices.find(item => item.slug === focus);
  return <section className="consult-close"><div><h2>{service?.callTitle ?? "Bring one example."}</h2>
    <p>{service?.callExample ?? "A handover that failed, a report you can’t trust or a task you repeat every Friday. We’ll talk through what happens today and suggest a practical next step."}</p></div>
    <Link href={focus ? `/book-a-call?focus=${focus}` : "/book-a-call"} className="consult-button">Request a free discovery call</Link></section>;
}

export function ServiceList({ heading: Heading = "h2" }: { heading?: "h2" | "h3" }) {
  return <div className="consult-services">{consultingServices.map(service =>
    <Link className="consult-service-row" href={`/services/${service.slug}`} key={service.slug}>
      <Heading>{service.name}</Heading><p>{service.short}</p><span>Explore service →</span>
    </Link>)}</div>;
}

export function ConsultingHome() {
  const founder = teamMembers[0];
  return <EditorFlow containerId="consulting.v1.home.flow" className="consult-page">
    <EditorSection editorId="consulting.v1.home.hero" className="consult-hero">
      <div className="consult-hero-copy">
        <p className="consult-label">Digital consultancy · Carlow, Ireland</p>
        <h1><EditorText editorId="consulting.v1.home.headline" tag="h1" value="CRM and business process consulting in Ireland" /></h1>
        <p className="consult-lead">What happens after sales wins a contract? Ingenium Consulting helps your teams agree who takes over, connect their systems and put the new process to work.</p>
        <div className="consult-actions"><Link href="/book-a-call?focus=digital-strategy" className="consult-button">Discuss your project</Link>
          <Link href="/resources" className="consult-link">Find where work gets stuck</Link></div>
        <p className="consult-note">Start with a free 15-minute call to discuss one process you want to improve.</p>
      </div>
      <figure className="consult-example consult-adviser">
        <Image src={founder.image} alt="Kyle Redmond" sizes="(max-width: 800px) 85vw, 400px" priority />
        <figcaption><strong>{founder.name} · Founder</strong>
          <p>Former Lead Solutions Consultant at MarCloud and Salesforce Consultant at Tether.</p>
          <Link className="consult-link" href="/about#team">Meet your consultant →</Link></figcaption>
      </figure>
    </EditorSection>
    <section className="consult-directory"><div className="consult-section-heading"><h2>Where does work get held up?</h2>
      <p>Start with the step that takes a second phone call or another spreadsheet. We can help from the first website enquiry through to delivery.</p></div>
      <ServiceList heading="h3" /></section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">Working together</p><h2>What would it cost to review one handover?</h2></div>
      <div><p>Say a customer changes a start date. Sales updates the CRM, but the delivery team still has the old schedule. We trace the change with both teams and test whether a clearer rule, a CRM update or an integration would solve it.</p>
        <p>Discovery starts at €2,500 for one workflow. Implementation is priced separately once we understand the changes required.</p>
        <div className="consult-actions"><Link className="consult-link" href="/contract-mobilisation">Explore a cleaning contract handover →</Link><Link className="consult-link" href="/packages">Engagements &amp; pricing →</Link></div>
      </div>
    </section>
    <section className="consult-section consult-founder">
      <figure className="consult-example">
        <Image src="/project-previews/farrell-cleaning-20261203-desktop.webp" width={1440} height={960} sizes="(max-width: 800px) 90vw, 460px" alt="Farrell Cleaning website built by Ingenium" />
        <figcaption><strong>Farrell Contract Cleaning</strong><p>This archived quote form shows how customers could select a service and a preferred contact method.</p>
          <Link className="consult-link" href="/case-studies/farrell-quote-form">See the original form →</Link></figcaption>
      </figure>
      <div><p className="consult-label">Client work · Enquiry design</p><h2>What does a cleaning team need to quote?</h2>
        <p className="consult-lead">A home clean and a commercial site visit call for different questions. We designed a three-step quote form for Farrell Contract Cleaning that let customers choose the service first.</p>
        <div className="consult-actions"><Link className="consult-link" href="/results">See our work →</Link></div></div>
    </section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">Industries</p><h2>Test a booking or a stock change.</h2></div>
      <div><p><Link className="consult-link" href="/industries/audiology">Hearing clinics · Would a new booking stop a recall?</Link></p>
      <p><Link className="consult-link" href="/industries/specialist-retail">Specialist retail · Could two customers buy the last item?</Link></p></div>
    </section>
    <section className="consult-section consult-split"><div><p className="consult-label">Free resources</p><h2>Start with your last five enquiries.</h2></div>
      <div><p>Check who’s waiting for a reply and who owns the next call. Use our worksheet and sample message to follow up on a quiet quote.</p>
      <div className="consult-actions"><Link className="consult-link" href="/quote-follow-up">Try the checklist</Link><Link className="consult-link" href="/resources">Browse all resources</Link></div></div>
    </section>
    <ConsultingCta />
  </EditorFlow>;
}

export function ConsultingServicePage({ slug }: { slug: string }) {
  const service = consultingServices.find(item => item.slug === slug)!;
  if (slug === "ongoing-consultancy") return <article className="consult-page">
    <header className="partnership-intro">
      <Link className="consult-link" href="/services">← All services</Link>
      <h1>{service.headline}</h1>
      <p className="consult-lead">{service.intro}</p>
    </header>
    <Partnerships />
    <ConsultingCta focus={slug} />
  </article>;
  return <article className="consult-page"><header className="consult-page-hero">
    <Link className="consult-link" href="/services">← All services</Link>
    <p className="consult-label">{service.name}</p><h1>{service.headline}</h1>
    <p className="consult-lead">{service.intro}</p>
    <div className="consult-actions"><Link className="consult-button" href={`/book-a-call?focus=${slug}`}>Request a free discovery call</Link>
    {slug === "websites" && <><Link className="consult-link" href="/results">See website projects</Link><Link className="consult-link" href="/industries/specialist-retail">Retail websites and EPOS →</Link><Link className="consult-link" href="/starter-website">Explore a one-page site</Link></>}</div></header>
    <section className="consult-split"><h2>{service.problemTitle}</h2><ul className="consult-statement-list">{service.problems.map(problem => <li key={problem}>{problem}</li>)}</ul></section>
    <section className="consult-section consult-split"><div><h2>{service.scopeTitle}</h2><p>{service.outcome}</p></div>
      <ul className="consult-deliverables">{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul></section>
    {slug !== "websites" && <section className="consult-section consult-split">
      <h2>What does discovery cost?</h2>
      <div><p>The first 15-minute call is free. Discovery starts at €2,500 for one workflow. You receive a process map, options and a written recommendation. Implementation and integrations are quoted separately.</p>
        <div className="consult-actions"><Link className="consult-link" href="/packages">Compare engagements and packages →</Link></div>
      </div></section>}
    {slug === "crm-implementation" && <section className="consult-section consult-split">
      <div><p className="consult-label">Client work · Carlow Hearing</p><h2>Who gets the reminder when a relative books?</h2></div>
      <div><p>See how we separated the booking contact from the client, brought check-in into the calendar and tested six SMS workflows.</p>
        <div className="consult-actions"><Link className="consult-link" href="/case-studies/carlow-hearing-crm">Explore the CRM project →</Link><Link className="consult-link" href="/industries/audiology">CRM for hearing clinics →</Link></div>
      </div>
    </section>}
    {(slug === "digital-strategy" || slug === "crm-implementation") && <section className="consult-section consult-split">
      <h2>Would the first shift hear about a new start time?</h2>
      <div><p>See how a cleaning contractor could trace a missed update from sales to the first shift. Try the check privately or look through an example decision.</p>
        <div className="consult-actions"><Link className="consult-link" href="/tools/contract-mobilisation-check">Check five starts →</Link>
        <Link className="consult-link" href="/contract-mobilisation/decision">Read the decision brief →</Link></div></div>
    </section>}
    <ConsultingCta focus={slug} /></article>;
}
