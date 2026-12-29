import Link from "next/link";
import { buildMetadata, pageSeo } from "@/lib/seo";
import RouteStructuredData from "../../components/RouteStructuredData";
import Exercise from "./Exercise";

export const metadata=buildMetadata(pageSeo["/contract-mobilisation/workshop"]);
export default function Page() {
  return <article className="consult-page">
    <RouteStructuredData pathname="/contract-mobilisation/workshop" />
    <header className="consult-page-hero">
      <Link className="consult-link" href="/contract-mobilisation">← Contract mobilisation</Link>
      <p className="consult-label">20-minute workshop · Fictional site start</p>
      <h1>Would you release Monday’s shift?</h1>
      <p className="consult-lead">Put sales and operations on opposite sides of the table. Read each update aloud and agree a decision before moving on. Use the example as written so nobody needs to share client information.</p>
    </header>
    <Exercise />
    <section className="consult-section consult-split"><h2>Try it with your team</h2><div>
      <p>Pick five recent site starts. Record first-time acceptance, time spent chasing information and the person who could have prevented each return.</p>
      <div className="consult-actions"><Link href="/tools/contract-mobilisation-check" className="consult-button">Check five starts</Link><Link href="/contract-mobilisation/decision" className="consult-link">See the decision brief →</Link></div>
    </div></section>
    <section className="consult-close"><div><h2>Host this session with Kyle</h2><p>For cleaning suppliers, industry groups and operations teams. Bring a proposed date and the roles you expect in the room.</p></div>
      <Link href="/book-a-call?focus=workshop" className="consult-button">Discuss a workshop</Link></section>
  </article>;
}
