import { buildMetadata, pageSeo } from "@/lib/seo";
import { ConsultingCta } from "@/components/consulting/ConsultingSite";
import Link from "next/link";
export const metadata = buildMetadata(pageSeo["/resources"]);
export default function Page() {
  return <article className="consult-page"><header className="consult-page-hero"><p className="consult-label">Ingenium Consulting</p>
    <h1>What’s getting in the way?</h1><p className="consult-lead">Pick a problem to find a practical starting point, or browse the full collection.</p></header>
    <nav className="resource-index" aria-label="Resource collections">
    <Link href="/blog">Blog &amp; guides</Link><Link href="/tools">Free tools</Link><Link href="/ebooks">Ebooks &amp; checklists</Link><Link href="/case-studies">Case studies</Link><Link href="/results">Our work</Link></nav>
    <div className="resource-groups">{[
      ["My quotes go cold", ["Review your last five enquiries", "/quote-follow-up"], ["Download the quote follow-up guide", "/ebooks/my-quotes-go-cold.pdf"], ["Check your sales funnel", "/tools/sales-funnel-calculator"]],
      ["Slow replies", ["How quickly should I reply to a quote request?", "/blog/how-quickly-should-i-reply-to-a-quote-request"], ["Estimate the cost of delayed replies", "/follow-up-calculator"], ["See a quote form in use", "/business-growth#package-example"]],
      ["Too much manual admin", ["Map a business process", "/tools/business-process-mapping-generator"], ["Estimate data entry costs", "/tools/manual-data-entry-cost-calculator"], ["Download the automation audit", "/ebooks/automation-audit.pdf"]],
      ["Unclear marketing ROI", ["Calculate marketing ROI", "/tools/marketing-roi-calculator"], ["Check your attribution", "/tools/marketing-attribution-assessment"], ["Build a campaign tracking link", "/tools/utm-link-builder"]],
    ].map(([label, ...items]) => <section key={String(label)}><h2>{label}</h2>{items.map(([name, url]) => <Link key={url} href={url}>{name} →</Link>)}</section>)}</div>
    <ConsultingCta /></article>;
}
