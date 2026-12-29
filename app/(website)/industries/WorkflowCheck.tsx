"use client";

import { captureAttribution } from "@/lib/enquiry-client";
import { useState } from "react";
import type { Industry } from "@/lib/industry-types";
import styles from "./check.module.css";

export default function WorkflowCheck({ checks }: Pick<Industry, "checks">) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const remaining = checks.length - Object.keys(answers).length;
  const actions = checks.filter((_, i) => answers[i] && answers[i] !== "Yes");
  return <div className={styles.check}>
    {checks.map(([question], i) => <fieldset key={question}>
      <legend>{question}</legend>
      {["Yes", "No", "Unsure"].map(value => <label key={value}>
        <input type="radio" name={"check-" + i} value={value}
          checked={answers[i] === value}
          onChange={() => {
            if (remaining === 1 && !answers[i]) captureAttribution(true);
            setAnswers(current => ({ ...current, [i]: value }));
          }} />
        {value}
      </label>)}
    </fieldset>)}
    <div role="status">
      {remaining > 0 ? <p>{checks.length - remaining} of {checks.length} answered. Complete the check to see your next steps.</p>
        : actions.length ? <><h3>What to check next</h3>
          <ol>{actions.map(([key, action]) => <li key={key}>{action}</li>)}</ol></>
        : <p>All {checks.length} checks passed on your answers. Ask a colleague to repeat the example and compare the results before changing anything.</p>}
    </div>
    <button className="consult-link" type="button" onClick={() => setAnswers({})}>Reset answers</button>
  </div>;
}
