"use client";

import { useState } from "react";
import styles from "./stock-example.module.css";

type Channel = "Website" | "Till";
type Stage = "available" | "held" | "sold";

export default function StockExample() {
  const [stage, setStage] = useState<Stage>("available");
  const [channel, setChannel] = useState<Channel>("Website");
  const [message, setMessage] = useState("One tub left. Choose where the first customer starts paying.");
  const other = channel === "Website" ? "Till" : "Website";
  function hold(at: Channel) {
    setStage("held");
    setChannel(at);
    setMessage(at + " checkout has reserved the last tub. Try selling it through the other channel.");
  }
  function release() {
    setStage("available");
    setMessage("Cancellation confirmed. The hold is released and either channel can sell the tub again.");
  }
  function settle() {
    setStage("sold");
    setMessage(channel + " payment confirmed. The sale takes one tub out of stock. Try repeating the confirmation.");
  }
  return <section className="consult-section consult-split" id="stock-demo">
    <div><p className="consult-label">Interactive example · Fictional stock</p>
      <h2>Who gets the last tub?</h2>
      <p>One customer has a tub of chocolate protein at the counter. Another has the same flavour and size in an online basket. Both can see the item. Only one checkout can reserve it.</p>
      <p>Try both outcomes below. The example runs in this page without contacting Nitro or SumUp.</p>
    </div>
    <div className={styles.demo}>
      <h3>Chocolate protein · 1 kg</h3>
      <dl>
        <div><dt>On hand</dt><dd>{stage === "sold" ? 0 : 1}</dd></div>
        <div><dt>Reserved</dt><dd>{stage === "held" ? 1 : 0}</dd></div>
        <div><dt>Available</dt><dd>{stage === "available" ? 1 : 0}</dd></div>
      </dl>
      <p role="status">{message}</p>
      <div className="consult-actions">
        {stage === "available" && <>
          <button type="button" className="consult-button" onClick={()=>hold("Website")}>Start online checkout</button>
          <button type="button" className="consult-link" onClick={()=>hold("Till")}>Start at the till</button>
        </>}
        {stage === "held" && <>
          <button type="button" className="consult-button" onClick={()=>setMessage(other + " sale blocked. The first checkout still holds the tub. Stock on hand stays at one until payment is confirmed.")}>{other === "Till" ? "Try the till" : "Try online checkout"}</button>
          <button type="button" className="consult-link" onClick={settle}>Confirm payment</button>
          <button type="button" className="consult-link" onClick={release}>Confirm cancellation</button>
        </>}
        {stage === "sold" && <button type="button" className="consult-button" onClick={()=>setMessage("Already recorded. A second confirmation for the same sale leaves stock at zero.")}>Repeat confirmation</button>}
        {stage !== "available" && <button type="button" className="consult-link" onClick={()=>{setStage("available");setMessage("One tub left. Try the other channel first.");}}>Reset example</button>}
      </div>
    </div>
  </section>;
}
