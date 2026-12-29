"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { downloadNotice, emailChoice } from "@/lib/ebooks";
import { enquiryTracking } from "@/lib/enquiry-client";
import styles from "./guide.module.css";

export default function DownloadForm({slug}:{slug:string}) {
  const [file,setFile] = useState("");
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  const retry = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (!file) return;
    retry.current?.focus();
    return () => URL.revokeObjectURL(file);
  },[file]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("tracking", JSON.stringify(enquiryTracking()));
    setBusy(true);
    setError("");
    try {
      const result = await fetch(form.action,{method:"POST",body:data,signal:AbortSignal.timeout(30000)});
      if (!result.ok || !result.headers.get("content-type")?.includes("application/pdf")) {
        setError(result.status === 422 ? "Check your name, work email and company name." :
          result.status === 429 ? "Please wait a few minutes before trying again." :
          "We couldn’t confirm your request. Please contact hello@ingeniumconsulting.net.");
        return;
      }
      const url = URL.createObjectURL(await result.blob());
      setFile(url);
      const link = document.createElement("a");
      link.download = slug+".pdf";
      link.href = url;
      document.body.append(link);
      link.click();
      link.remove();
    } catch {
      setError("The download was interrupted. Check your connection and try again.");
    } finally { setBusy(false); }
  }

  if (file) return <div className={styles.form} role="status">
    <h2>Your PDF is ready</h2>
    <p>If the download didn’t start, use the link below.</p>
    <a ref={retry} className="consult-button" href={file} download={slug+".pdf"}>Download PDF again ↓</a>
  </div>;

  return <form className={styles.form} action={"/api/ebooks/"+slug} method="post" onSubmit={submit}>
    <h2>Get your free PDF</h2>
    <label>First name<input name="first_name" required autoComplete="given-name" maxLength={80} /></label>
    <label>Work email<input name="email" type="email" required autoComplete="email" maxLength={254} /></label>
    <label>Company name<input name="company" required autoComplete="organization" maxLength={160} /></label>
    <input name="website_fax" hidden tabIndex={-1} autoComplete="off" />
    <label className={styles.choice}><input type="checkbox" name="marketing_consent" value="true" />
      <span>{emailChoice} (Optional)</span></label>
    <button className="consult-button" type="submit" disabled={busy}>{busy ? "Preparing your PDF…" : "Download free PDF ↓"}</button>
    {error && <div role="alert">{error}</div>}
    <small>{downloadNotice} <a href="/privacy" target="_blank" rel="noopener">Privacy notice</a></small>
  </form>;
}
