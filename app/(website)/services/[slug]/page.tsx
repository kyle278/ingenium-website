import RouteStructuredData from "../../components/RouteStructuredData";
import { notFound } from "next/navigation";
import { ConsultingServicePage } from "@/components/consulting/ConsultingSite";
import { consultingServices } from "@/lib/consulting";
import { buildMetadata, pageSeo } from "@/lib/seo";
export function generateStaticParams() { return consultingServices.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const config = pageSeo[`/services/${slug}`]; return config ? buildMetadata(config) : {}; }
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!consultingServices.some(service => service.slug === slug)) notFound();
  return <>
    <RouteStructuredData pathname={"/services/" + slug} />
    <ConsultingServicePage slug={slug} />
  </>;
}
