"use client";

import { useState } from "react";
import { trackPortalEvent } from "@/lib/enquiry-client";

const rounds = [
  ["0–4 minutes", "The client signs", "Monday at 8am. The client will meet the supervisor at reception. Staffing, equipment and scope are confirmed.", "Which record proves the job is ready? Who can send it back?", "Name the receiving owner. Record which start time and access arrangement the supervisor accepted."],
  ["4–9 minutes", "Friday at 2pm", "The customer moves the shift to 6am. Sales updates the CRM. Reception opens at 8am.", "Would each team release the job? Write your answers separately.", "Reopen the access check. Give the area manager a deadline to confirm entry and a deputy to handle exceptions."],
  ["9–14 minutes", "A second entrance", "The supervisor confirms staff can use a side entrance. The equipment supplier still has a 7.30am delivery to the locked loading bay.", "Can work start without the delivery? Who can agree an alternative?", "Separate staff access from equipment readiness. Confirm delivery timing and the minimum equipment for the agreed work before release."],
  ["14–20 minutes", "Agree one rule", "The supplier can deliver on Friday. The customer confirms secure storage and the supervisor accepts the plan.", "What would invalidate this approval? Who will review the next five starts?", "Write down the trigger, receiving owner, evidence and fallback. Compare returns and chase minutes on the next five starts."],
];
export default function Exercise() {
  const [index,setIndex] = useState(0);
  const [shown,setShown] = useState(false);
  const [time,title,story,question,answer] = rounds[index];
  function move(next:number) {
    setIndex(next);
    setShown(false);
  }
  return <section className="consult-hero-diagram" aria-label="Facilitator exercise">
    <div aria-live="polite">
      <p className="consult-label">Round {index+1} of {rounds.length} · {time}</p>
      <div className="consult-split">
        <div><h2>{title}</h2><p>{story}</p></div>
        <div><h3>{question}</h3>{shown && <p id="facilitator-note">{answer}</p>}</div>
      </div>
    </div>
    <div className="consult-actions">
      <button className="consult-button" aria-expanded={shown} onClick={()=>{
        if(!shown) trackPortalEvent("workshop_reveal",{cta_position:"round_"+(index+1)});
        setShown(!shown);
      }}>{shown ? "Hide facilitator note" : "Reveal facilitator note"}</button>
      {index>0 && <button className="consult-link" onClick={()=>move(index-1)}>Previous round</button>}
      <button className="consult-link" onClick={()=>move((index+1)%rounds.length)}>{index===rounds.length-1 ? "Restart exercise" : "Next round →"}</button>
    </div>
  </section>;
}
