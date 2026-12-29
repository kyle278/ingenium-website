"use client";

import { useState } from "react";
import { CalendarDays, Check, MessageSquare, UserRound } from "lucide-react";
import styles from "./carlow.module.css";

const decisions = [
  {
    label: "Booking", icon: CalendarDays, heading: "A relative books the visit",
    rows: [["Visit", "Hearing assessment"], ["Time", "Tuesday · 10:00–10:45"], ["Booked by", "Family member"]],
    result: "Confirmation for the booking contact",
    reason: "Reception selected a booking contact with a usable number. The workflow uses the wording for the person who arranged the visit.",
  },
  {
    label: "Arrival", icon: UserRound, heading: "The client checks in",
    rows: [["Appointment", "Confirmed"], ["Reception action", "Mark arrived"], ["Calendar status", "Arrived"]],
    result: "The diary shows the arrival",
    reason: "Reception updates the scheduled visit. The team can see that the client has arrived, while the visit still needs to be marked complete afterwards.",
  },
  {
    label: "Recall", icon: MessageSquare, heading: "A year after attendance",
    rows: [["Last completed visit", "12 months ago today"], ["Next appointment", "None booked"], ["Client SMS permission", "Granted and dated"]],
    result: "Eligible for a recall",
    reason: "The example client meets the contact and timing checks. A reminder needs the client’s own permission, even if a relative arranged the original booking.",
  },
  {
    label: "Rebooking", icon: Check, heading: "A new appointment is in the diary",
    rows: [["Recall accepted", "One month ago"], ["Next appointment", "Confirmed"], ["Follow-up", "Suppressed"]],
    result: "No further prompt to book",
    reason: "The follow-up checks the diary again. A future booking means the original invitation has already served its purpose.",
  },
];

export default function CarlowJourney() {
  const [index, setIndex] = useState(0);
  const step = decisions[index];
  return <section className={styles.demo} aria-label="Illustrative appointment journey">
    <div className={styles.caption}><span>Fictional example</span><span>{index+1} / 4</span></div>
    <div className={styles.choices} role="group" aria-label="Choose a stage">
      {decisions.map(({label,icon:Icon},i) => <button key={label} type="button" aria-pressed={i===index} onClick={()=>setIndex(i)}>
        <Icon size={18} aria-hidden="true"/>{label}
      </button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <h2>{step.heading}</h2>
      <dl>{step.rows.map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      <div className={styles.decision}><strong>{step.result}</strong><p>{step.reason}</p></div>
    </div>
  </section>;
}
