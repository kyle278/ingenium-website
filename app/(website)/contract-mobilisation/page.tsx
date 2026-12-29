import Link from "next/link";
import { buildMetadata, pageSeo } from "@/lib/seo";

export const metadata = buildMetadata(pageSeo["/contract-mobilisation"]);
export default function Page() {
  return <article className="consult-page">
    <header className="consult-hero">
      <div>
        <p className="consult-label">Contract mobilisation · Irish cleaning teams</p>
        <h1>Who opens the site at 6am?</h1>
        <p className="consult-lead">Sales agreed an early start. Reception opens at eight. Can the supervisor find the new access arrangements before the first shift?</p>
        <div className="consult-actions">
          <Link className="consult-button" href="/tools/contract-mobilisation-check">Check five site starts</Link>
          <Link className="consult-link" href="/contract-mobilisation/decision">See the worked example →</Link>
        </div>
        <p className="consult-note">Free to use. No sign-up or CRM access required.</p>
      </div>
      <aside className="consult-hero-diagram">
        <p className="consult-label">Illustration · A Friday handover</p>
        <ol className="consult-statement-list">
          <li><strong>14:00 · Sales</strong><p>The client moves Monday’s shift from 8am to 6am. Sales updates the contract.</p></li>
          <li><strong>15:30 · Operations</strong><p>The rota changes. The supervisor still has the old entry instructions.</p></li>
          <li><strong>16:00 · Area manager</strong><p>Keep the start pending until the site contact confirms access and the supervisor acknowledges it.</p></li>
        </ol>
      </aside>
    </header>
    <section className="consult-split">
      <div><p className="consult-label">First Shift Check</p><h2>Do both teams mean the same thing by “ready”?</h2></div>
      <div><p>Ask sales and operations about the same five starts. Compare what each team knew about scope, timing, ownership and access at handover.</p>
        <p>Count the jobs returned for missing information and the minutes spent chasing it. Print a summary for your next operations meeting.</p>
        <div className="consult-actions"><Link href="/tools/contract-mobilisation-check" className="consult-link">Try the check privately →</Link><Link className="consult-link" href="/contract-mobilisation/workshop">Run a 20-minute workshop →</Link></div>
      </div>
    </section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">Working with Ingenium</p><h2>Where does the update stop?</h2></div>
      <div><p>Start by changing the time on a dummy job. If the area manager sees it and can confirm access, agree a release rule and test it on your next five starts.</p>
        <p>If changes keep getting lost across sites, Kyle can review the handover with your team. Discovery starts at €2,500 for one workflow. Implementation is quoted separately.</p>
        <div className="consult-actions"><Link className="consult-link" href="/services/digital-strategy">Explore discovery →</Link>
        <Link className="consult-link" href="/contract-mobilisation/decision#proposal">See a sample proposal →</Link></div></div>
    </section>
    <section className="consult-close"><div><h2>Have a contract starting soon?</h2><p>Bring one anonymous example to a free 15-minute call. No client records needed.</p></div>
      <Link className="consult-button" href="/book-a-call?tool=contract-mobilisation-check">Discuss a handover</Link></section>
  </article>;
}
