import { PanelsTopLeft } from "lucide-react";
import styles from "./project-sample-badge.module.css";

import { getProjectBadge } from "@/lib/project-status";
export { getProjectBadge };

export default function ProjectSampleBadge({ url, slug }: { url: string; slug: string }) {
  const label = getProjectBadge(url, slug);
  if (!label) return null;
  return <span className={styles.badge}><PanelsTopLeft size={14} aria-hidden="true" />{label}</span>;
}
