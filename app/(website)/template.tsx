import { requestPath } from "@/lib/portalIntegration/seo-runtime";
import RouteStructuredData from "./components/RouteStructuredData";

export default async function WebsiteTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = await requestPath();
  // Tools render their own schema because a shared template persists between tool slugs.
  if (path === "/tools" || path.startsWith("/tools/")) return children;
  return (
    <>
      <RouteStructuredData pathname={path} />
      {children}
    </>
  );
}
