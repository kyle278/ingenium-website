"use client";

import { useState } from "react";

const message = "Hi [name], just checking you received the quote I sent on [day] for [job]. Is there anything you’d like me to talk through? If you’ve decided to leave it for now, that’s grand too. Thanks, [your name]";

export default function QuoteMessage() {
  const [status, setStatus] = useState("");

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Copied. Replace the details in brackets before sending.");
    } catch {
      setStatus("Select the message above and copy it manually.");
    }
  }

  return (
    <section className="core-section" aria-labelledby="quiet-quote">
      <h2 id="quiet-quote">Sent a quote and heard nothing back?</h2>
      <p>Check when you agreed to get back in touch. If that day has come, reply in the original thread so the customer can find the quote easily.</p>
      <blockquote className="core-record-example">{message}</blockquote>
      <div className="quote-review-actions">
        <button type="button" className="rebuild-button-secondary" onClick={copyMessage}>Copy message</button>
        <p className="core-small" role="status">{status || "Fill in the details in brackets before you send it."}</p>
      </div>
    </section>
  );
}
