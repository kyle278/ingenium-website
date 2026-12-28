import Image from "next/image";
import Link from "next/link";
import { EditorFlow, EditorSection, EditorText } from "@/components/website-editor/Editable";
import { consultingServices } from "@/lib/consulting";
import { teamMembers } from "@/src/lib/team";

export function ConsultingCta() {
  return <section className="consult-close"><div><h2>Bring one example.</h2>
    <p>A quote that stalled, a report you can’t trust or a task you repeat every Friday. We’ll talk through what happens today and suggest a practical next step.</p></div>
    <Link href="/book-a-call" className="consult-button">Request a free discovery call</Link></section>;
}

export function ServiceList() {
  return <div className="consult-services">{consultingServices.map(service =>
    <Link className="consult-service-row" href={`/services/${service.slug}`} key={service.slug}>
      <h3>{service.name}</h3><p>{service.short}</p><span>Explore service →</span>
    </Link>)}</div>;
}

export function ConsultingHome() {
  const founder = teamMembers[0];
  return <EditorFlow containerId="consulting.v1.home.flow" className="consult-page">
    <EditorSection editorId="consulting.v1.home.hero" className="consult-hero">
      <div className="consult-hero-copy">
        <p className="consult-label">Digital consultancy · Carlow, Ireland</p>
        <h1><EditorText editorId="consulting.v1.home.headline" tag="h1" value="Give every enquiry a clear next step." /></h1>
        <p className="consult-lead">We build websites, organise your CRM and help your team follow up on quotes. We can start with the systems you already use.</p>
        <div className="consult-actions"><Link href="/book-a-call" className="consult-button">Request a free discovery call</Link>
          <Link href="/services/websites" className="consult-link">I need a website</Link></div>
        <p className="consult-note">Leave your number and we’ll agree a time for a free 15-minute call.</p>
      </div>
      <figure className="consult-example">
        <Image src="/project-previews/farrell-cleaning-20261203-desktop.webp" width={1440} height={960} sizes="(max-width: 800px) 90vw, 460px" priority alt="Farrell Cleaning website built by Ingenium" />
        <figcaption><strong>Farrell Contract Cleaning</strong><p>We built a quote form that asks which cleaning service the customer needs and how they’d like to be contacted.</p>
          <Link className="consult-link" href="/business-growth#package-example">See the quote form →</Link></figcaption>
      </figure>
    </EditorSection>
    <section className="consult-directory"><div className="consult-section-heading"><h2>Where does work get held up?</h2>
      <p>We map what happens from first contact to follow-up, then help you change the steps that cost your team time. That might mean a simpler form, better use of your CRM or ongoing advice on Salesforce and Pardot.</p></div>
      <ServiceList /></section>
    <section className="consult-section consult-founder">
      <div className="consult-portrait"><Image src={founder.image} alt="Kyle Redmond" sizes="(max-width: 800px) 85vw, 400px" /></div>
      <div><p className="consult-label">{founder.role}</p><h2>{founder.name}</h2><p className="consult-lead">{founder.summary}</p>
        <div className="consult-actions"><Link className="consult-link" href="/about#team">Meet the team</Link><Link className="consult-link" href="/results">See our work</Link></div></div>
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
  return <article className="consult-page"><header className="consult-page-hero">
    <Link className="consult-link" href="/services">← All services</Link>
    <p className="consult-label">{service.name}</p><h1>{service.headline}</h1>
    <p className="consult-lead">{service.intro}</p>
    <div className="consult-actions"><Link className="consult-button" href={`/book-a-call?focus=${slug}`}>Request a free discovery call</Link>
    {slug === "websites" && <><Link className="consult-link" href="/results">See website projects</Link><Link className="consult-link" href="/starter-website">Explore a one-page site</Link></>}</div></header>
    <section className="consult-split"><h2>When this helps</h2><ul className="consult-statement-list">{service.problems.map(problem => <li key={problem}>{problem}</li>)}</ul></section>
    <section className="consult-section consult-split"><div><h2>What we can work on</h2><p>{service.outcome}</p></div>
      <ul className="consult-deliverables">{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul></section>
    <ConsultingCta /></article>;
}
