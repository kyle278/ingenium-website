import { pageSeo } from "@/lib/seo";
import { buildManagedMetadata } from "@/lib/portalIntegration/seo-runtime";
import Workspace from "./Workspace";
import RouteStructuredData from "../components/RouteStructuredData";
export const generateMetadata = () => buildManagedMetadata(pageSeo["/tools"]);
export default async function Directory({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  return (
    <>
      <RouteStructuredData pathname="/tools" />
      <Workspace key={category} category={category} />
    </>
  );
}
