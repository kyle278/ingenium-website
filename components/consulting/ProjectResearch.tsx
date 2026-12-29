import { projectBriefs } from "@/lib/project-briefs";
import styles from "./carlow.module.css";

export default function ProjectResearch({ slug }: { slug: string }) {
  const {sections, audience, questions} = projectBriefs[slug];
  return <>
    {sections.map(([label, heading, ...paragraphs]) =>
      <section className="consult-section consult-split" key={heading}>
        <div><p className="consult-label">{label}</p><h2>{heading}</h2></div>
        <div>{paragraphs.map(p => <p key={p}>{p}</p>)}</div>
      </section>
    )}
    <section className="consult-section" id="questions">
      <p className="consult-label">Questions for {audience}</p>
      <h2>{questions[0][0]}</h2>
      <p className="consult-lead">{questions[0][1]}</p>
      <div className={styles.rules}>{questions.slice(1).map(([q,a]) =>
        <details key={q}><summary>{q}</summary><p>{a}</p></details>
      )}</div>
    </section>
  </>;
}
