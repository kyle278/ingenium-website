import Link from "next/link";
import { buildMetadata, pageSeo } from "@/lib/seo";

export const metadata = buildMetadata(pageSeo["/contract-mobilisation/decision"]);
export default function Page() {
  return <article className="consult-page">
    <header className="consult-page-hero">
      <Link className="consult-link" href="/contract-mobilisation">← Contract mobilisation</Link>
      <p className="consult-label">Sample decision brief · Fictional cleaning contractor</p>
      <h1>Should we connect the CRM to the rota?</h1>
      <p className="consult-lead">A client brings Monday’s start forward by two hours. Sales updates the CRM and operations updates the rota. Neither team checks whether the building will be open.</p>
      <div className="consult-actions"><Link className="consult-button" href="/tools/contract-mobilisation-check">Check your own starts</Link>
        <a className="consult-link" href="#proposal">Jump to the sample proposal ↓</a></div>
    </header>
    <section className="consult-split">
      <div><h2>Five starts, three returns</h2><p>The figures in this example are illustrative. They describe no actual client.</p></div>
      <div><p>Operations accepted two starts first time. On two others, sales considered the job ready but operations lacked entry arrangements. On the fifth, both teams knew there was no owner. Staff spent 55, 40 and 25 minutes chasing the three returns.</p>
        <p>That’s two staff hours across five starts. At an illustrative €35 per hour, the observed effort would cost €70. This sample alone cannot justify a €2,500 review or a software purchase.</p>
        <p><strong>Decision</strong> — test a release rule first. The area manager owns the check. A time change reopens the job until the supervisor confirms access.</p></div>
    </section>
    <section className="consult-section consult-split">
      <h2>What would change the decision?</h2>
      <ol className="consult-statement-list">
        <li><strong>Ownership is unclear.</strong> Name a supervisor and deputy. Record who can return a job and why.</li>
        <li><strong>The owner misses updates.</strong> Test an alert in the existing CRM. Confirm a change invalidates the previous approval.</li>
        <li><strong>The systems disagree.</strong> If repeated failures justify the cost, scope a link to scheduling. Test a failed sync and the recovery process before rollout.</li>
      </ol>
    </section>
    <section className="consult-section consult-split" id="meeting">
      <h2>Next meeting checklist</h2>
      <ul className="consult-deliverables">
        <li>Compare the records each team relied on. Which version was current?</li>
        <li>Agree who can release a site and where they record confirmation.</li>
        <li>Move a dummy start to 6am. Who sees the change and who can stop the job?</li>
        <li>Compare returns and chase minutes on the next five starts. Check for changes in site complexity.</li>
      </ul>
    </section>
    <section id="proposal" className="consult-section consult-split">
      <div><p className="consult-label">Illustrative proposal · One workflow</p><h2>Review a recurring handover problem</h2><p className="consult-lead">Discovery from €2,500</p></div>
      <div><p><strong>When it fits.</strong> The rule has been tested and multiple sites still experience costly failures. A sponsor needs evidence before committing to a system change.</p>
        <p><strong>Your input.</strong> A sales lead, an area manager and representative examples with sensitive information removed.</p>
        <p><strong>What you receive.</strong> A map from signed contract to first shift, a named owner for exceptions and a written comparison of process, configuration and integration options.</p>
        <p><strong>Acceptance.</strong> Walk through a changed start together. Confirm the owner, required evidence, fallback and decision to proceed, revise or stop.</p>
        <p><strong>Boundaries.</strong> We agree dates, fees and payment stages in writing before work begins. Software, configuration, integration and migration are separately priced.</p>
        <div className="consult-actions"><Link className="consult-link" href="/services/digital-strategy">Discovery service →</Link>
          <Link className="consult-link" href="/packages">Compare fees →</Link></div></div>
    </section>
    <section className="consult-close"><div><h2>Which option fits your team?</h2><p>Talk through one example with Kyle on a free 15-minute call.</p></div>
      <Link className="consult-button" href="/book-a-call?tool=contract-mobilisation-check">Discuss a handover</Link></section>
  </article>;
}
