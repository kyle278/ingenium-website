import { buildMetadata, pageSeo } from "@/lib/seo";
import { ConsultingCta } from "@/components/consulting/ConsultingSite";
export const metadata = buildMetadata(pageSeo["/attribution"]);
export default function Page() {
  return <article className="consult-page"><header className="consult-page-hero"><p className="consult-label">Ingenium Consulting</p>
    <h1>How to credit our work</h1><p className="consult-lead">When you quote, summarise or share a guide, worksheet or tool result, please credit Ingenium Consulting and link directly to the specific source URL you used.</p></header>
    <section className="consult-split"><h2>Example credit</h2><div><p>Ingenium Consulting, “How quickly should I reply to a quote request?”</p>
    <a className="consult-link" href="/blog/how-quickly-should-i-reply-to-a-quote-request">https://www.ingeniumconsulting.net/blog/how-quickly-should-i-reply-to-a-quote-request</a>
    <p>For a calculation, include the assumptions you entered and describe the result as an estimate. Please keep illustrative examples separate from client results.</p></div></section>
    <ConsultingCta /></article>;
}
