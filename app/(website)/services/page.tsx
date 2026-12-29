import RouteStructuredData from "../components/RouteStructuredData";
import Link from "next/link";
import { ServiceList, ConsultingCta } from "@/components/consulting/ConsultingSite";
import { buildMetadata, pageSeo } from "@/lib/seo";
export const metadata = buildMetadata(pageSeo["/services"]);
export default function Services() {
  return <><RouteStructuredData pathname="/services" />
    <article className="consult-page"><header className="consult-page-hero">
    <p className="consult-label">Ingenium Consulting · Carlow, Ireland</p><h1>Digital consultancy services for Irish businesses</h1>
    <p className="consult-lead">What would you like to improve? Choose the part of the job that needs attention, from getting a useful website enquiry to handing a confirmed order over to delivery.</p></header>
    <ServiceList /><div className="consult-actions"><Link className="consult-link" href="/packages">Engagements &amp; pricing</Link><Link className="consult-link" href="/how-it-works">How we work</Link></div>
    <ConsultingCta /></article></>;
}
