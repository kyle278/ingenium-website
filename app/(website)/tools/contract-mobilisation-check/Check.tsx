"use client";

import { useState } from "react";
import { actions, blank, example, gaps, summarise, type Entry } from "@/lib/first-shift";
import { trackPortalEvent } from "@/lib/enquiry-client";

export default function Check() {
  const [entries, setEntries] = useState(blank);
  const [demo, setDemo] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [started, setStarted] = useState(false);
  const rows = demo ? example : entries;
  const result = summarise(rows);
  function update(index: number, field: keyof Entry, value: string) {
    if (!started) {
      trackPortalEvent("first_shift_started");
      setStarted(true);
    }
    setConfirm(false);
    setEntries(previous => previous.map((entry,i) => i === index ? {...entry, [field]:value} : entry));
  }
  function toggle() {
    if (!demo) trackPortalEvent("first_shift_example");
    setDemo(!demo);
    setConfirm(false);
  }
  return <section className="shift-sheet" aria-label="Five site worksheet">
    <div className="consult-actions">
      <button className="consult-button" type="button" onClick={toggle}>{demo ? "Return to my check" : "See a worked example"}</button>
      {!demo && started && !confirm && <button className="consult-link" onClick={() => setConfirm(true)}>Clear answers</button>}
      {confirm && <><button className="consult-link" onClick={() => {setEntries(blank());setConfirm(false);setStarted(false);}}>Yes, clear all five</button>
        <button className="consult-link" onClick={() => setConfirm(false)}>Cancel</button></>}
    </div>
    <p className="shift-instructions">Choose the first missing item in this order — scope, start time, owner, access. Mark a return if operations went back for details. Add everyone’s combined minutes spent chasing, including zero. Leave unknown times blank.</p>
    <p className="consult-note">Answers stay in this tab and clear when you leave or reload. Print before leaving. Leave out client and site names.</p>
    <h2>{demo ? "Fictional example · Five site starts" : "Your five starts"}</h2>
    {demo && <p>Your own entries are preserved while you view this example.</p>}
    {rows.map((entry,i) => <fieldset key={i}>
      <legend>Site {i+1}</legend>
      {(["sales","operations"] as const).map(field => <label key={field}>{field === "sales" ? "Sales" : "Operations"}
        <select disabled={demo} value={entry[field]} onChange={event => update(i,field,event.target.value)}>
          <option value="">Choose…</option>
          {Object.entries(gaps).map(([key,title]) => <option value={key} key={key}>{title}</option>)}
        </select>
      </label>)}
      <label>Sent back?
        <select disabled={demo} value={entry.returned} onChange={event => update(i,"returned",event.target.value)}>
          <option value="">Choose…</option><option value="yes">Yes</option><option value="no">No</option><option value="unknown">Unknown</option>
        </select>
      </label>
      <label>Chase minutes
        <input disabled={demo} inputMode="numeric" maxLength={6} value={entry.minutes} aria-invalid={!/^\d*$/.test(entry.minutes)} onChange={event => update(i,"minutes",event.target.value)} />
        {!/^\d*$/.test(entry.minutes) && <small role="alert">Use whole minutes, zero or more.</small>}
      </label>
    </fieldset>)}
    <table className="shift-print">
      <thead><tr><th>Site</th><th>Sales</th><th>Operations</th><th>Sent back?</th><th>Minutes</th></tr></thead>
      <tbody>{rows.map((entry,i) => <tr key={i}>
        <td>{i+1}</td><td>{entry.sales ? gaps[entry.sales] : "—"}</td><td>{entry.operations ? gaps[entry.operations] : "—"}</td>
        <td>{entry.returned || "—"}</td><td>{/^\d+$/.test(entry.minutes) ? entry.minutes : "—"}</td>
      </tr>)}</tbody>
    </table>
    <div className="shift-results" aria-live="polite">
      <p className="consult-label">{demo ? "Fictional example" : "Your results"} · Ingenium Consulting</p>
      <dl>
        <div><dt>Teams disagreed</dt><dd>{result.compared ? result.differences+" of "+result.compared : "—"}</dd></div>
        <div><dt>Accepted first time</dt><dd>{result.outcomes ? result.accepted+" of "+result.outcomes : "—"}</dd></div>
        <div><dt>Chase minutes</dt><dd>{result.timed ? result.minutes : "—"}</dd></div>
      </dl>
      <p className="consult-note">Only known answers count. Times entered for {result.timed} of 5 starts. {result.invalid && "Invalid times excluded."}</p>
      <h3>What to test next</h3>
      {result.priorities.length ? result.priorities.map(({key,count}) => <p key={key}><strong>{gaps[key]} flagged by operations on {count} {count === 1 ? "start" : "starts"}. </strong>{actions[key]}</p>) : <p>Check unknowns and any returned jobs against the original records before deciding what to change.</p>}
      <p>Agree who can release the job and where confirmation is recorded. Repeat on the next five starts and compare acceptance and staff time.</p>
    </div>
    <div className="consult-actions"><button className="consult-button" disabled={result.invalid} onClick={() => {
      trackPortalEvent("first_shift_print", {cta_position:demo ? "example" : "worksheet"});
      window.print();
    }}>Print or save PDF</button>{demo && <button className="consult-link" onClick={toggle}>Return to my check</button>}</div>
  </section>;
}
