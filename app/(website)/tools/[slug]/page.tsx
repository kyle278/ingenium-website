import { notFound } from "next/navigation";
import { tools } from "@/lib/business-tools";
import { pageSeo } from "@/lib/seo";
import { buildManagedMetadata } from "@/lib/portalIntegration/seo-runtime";
import Workspace from "../Workspace";
import RouteStructuredData from "../../components/RouteStructuredData";
import ToolGuide from "../ToolGuide";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return tools.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const config = pageSeo["/tools/" + slug];
  return config ? buildManagedMetadata(config) : {};
}
export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) notFound();
  return (
    <>
      <RouteStructuredData pathname={"/tools/" + slug} />
      <Workspace key={slug} slug={slug}>
        <ToolGuide tool={tool} />
      </Workspace>
    </>
  );
}
