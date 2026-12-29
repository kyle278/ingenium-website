import RouteStructuredData from "./components/RouteStructuredData";
import { ConsultingHome } from "@/components/consulting/ConsultingSite";
import { buildMetadata, pageSeo } from "@/lib/seo";
export const metadata = buildMetadata(pageSeo["/"]);
export default function HomePage() {
  return <><RouteStructuredData pathname="/" /><ConsultingHome /></>;
}
