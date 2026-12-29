import { tools } from "@/lib/business-tools";
import { requestPath } from "@/lib/portalIntegration/seo-runtime";
import CurrentRouteSchema from "./components/CurrentRouteSchema";
import RouteStructuredData from "./components/RouteStructuredData";

export default async function WebsiteTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = await requestPath();
  // Only the catalogue's dynamic tool pages supply their own graph. Standalone
  // tools such as First Shift Check still need the shared schema.
  if (
    path === "/" || path === "/services" || path.startsWith("/services/") ||
    ["/ai-agents", "/automations", "/ecommerce", "/resources"].includes(path) ||
    path === "/tools" || tools.some(tool => path === "/tools/" + tool.slug) ||
    path === "/industries" || path.startsWith("/industries/") ||
    path === "/contract-mobilisation/workshop" ||
    path === "/results" || path === "/case-studies" ||
    (path.startsWith("/case-studies/") && !path.startsWith("/case-studies/sample/"))
  ) return children;
  return (
    <>
      <CurrentRouteSchema path={path}><RouteStructuredData pathname={path} /></CurrentRouteSchema>
      {children}
    </>
  );
}
