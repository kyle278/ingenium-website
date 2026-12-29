import Image from "next/image";
import type { CSSProperties } from "react";
import type { CurrentProject } from "@/lib/current-projects";
import styles from "./project-preview.module.css";

export default function ProjectPreview({ project, compact = false, gallery = false }: { project: CurrentProject; compact?: boolean; gallery?: boolean }) {
  return <div className={`${styles.stage} ${compact ? styles.compact : ""}`} style={{ "--project-accent": project.accent } as CSSProperties}>
    <div className={styles.desktop}>
      <div className={styles.toolbar} aria-hidden="true"><i /><i /><i /><span>{new URL(project.url).hostname.replace(/^www\./, "")}</span></div>
      <Image src={project.image} alt={`${project.name} website on desktop`} width={1200} height={833} sizes={compact ? "(max-width: 600px) 65vw, 330px" : gallery ? "(max-width: 680px) 80vw, (max-width: 1050px) 40vw, 340px" : "(max-width: 700px) 85vw, (max-width: 1000px) 44vw, 490px"} />
    </div>
    <div className={styles.phone}>
      <Image src={project.mobileImage} alt={`${project.name} website on mobile`} width={390} height={844} sizes={compact ? "90px" : gallery ? "(max-width: 680px) 21vw, (max-width: 1050px) 12vw, 100px" : "(max-width: 700px) 24vw, 140px"} />
    </div>
  </div>;
}
