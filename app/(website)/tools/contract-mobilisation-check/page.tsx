import Link from "next/link";
import { buildMetadata, pageSeo } from "@/lib/seo";
import Check from "./Check";
import FollowUp from "./FollowUp";
import "./check.css";

export const metadata = buildMetadata(pageSeo["/tools/contract-mobilisation-check"]);
export default function Page() {
  return <article className="consult-page shift-check">
    <header>
      <Link className="consult-link" href="/contract-mobilisation">← Contract mobilisation</Link>
      <h1>First Shift Check</h1>
      <p className="consult-lead">Pick five consecutive site starts. Ask sales and operations separately what was missing at handover. Compare the same sites in the same order.</p>
    </header>
    <Check />
    <section className="consult-section consult-split">
      <div><p className="consult-label">Next steps</p><h2>Does the same problem keep coming back?</h2>
      <p>Bring one anonymous example to a free 15-minute discovery call. We’ll discuss whether a simple change is enough. A paid review of one workflow starts at €2,500.</p>
      <div className="consult-actions">
        <Link className="consult-button" href="/book-a-call?tool=contract-mobilisation-check">Discuss a handover</Link>
        <Link className="consult-link" href="/contract-mobilisation/decision">Read a sample decision brief →</Link>
      </div></div>
      <FollowUp />
    </section>
  </article>;
}
