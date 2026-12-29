import styles from "./carlow.module.css";

export const projectPath = "/case-studies/carlow-hearing-crm";
export const projectCall = "/book-a-call?focus=carlow-hearing-crm";

export function CarlowStats() {
  return <dl className={styles.stats}>
    <div><dt>Workflows</dt><dd>6</dd></div>
    <div><dt>SMS templates</dt><dd>7</dd></div>
    <div><dt>Workflow checks</dt><dd>76</dd></div>
    <div><dt>Staff guides</dt><dd>8</dd></div>
  </dl>;
}
