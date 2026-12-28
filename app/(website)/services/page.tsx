import Link from "next/link";
import { ServiceList, ConsultingCta } from "@/components/consulting/ConsultingSite";
import { buildMetadata, pageSeo } from "@/lib/seo";
export const metadata = buildMetadata(pageSeo["/services"]);
export default function Services() {
  return <article className="consult-page"><header className="consult-page-hero">
    <p className="consult-label">Digital consultancy</p><h1>What would you like to improve?</h1>
    <p className="consult-lead">Start with a customer journey or a task that takes too long. We’ll help you decide what to keep, what to change and whether you need any new software.</p></header>
    <ServiceList /><div className="consult-actions"><Link className="consult-link" href="/packages">Compare existing packages and pricing</Link><Link className="consult-link" href="/how-it-works">How we work</Link></div>
    <ConsultingCta /></article>;
}
