"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { seriesNotice } from "@/lib/inbound";
import { clearEnquiryRequestId, enquiryRequestId, enquiryTracking, recordAcceptedLead, sendEnquiry } from "@/lib/enquiry-client";
import { NOTICE_VERSION, PRIVACY_NOTICE, validateEnquiry } from "@/lib/enquiry-contract";

const formKey = "first-shift-guide";
export default function FollowUp() {
  const [status, setStatus] = useState<"ready"|"pending"|"sent">("ready");
  const [preview,setPreview] = useState(false);
  const [error,setError] = useState("");
  const busy = useRef(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const data = new FormData(event.currentTarget);
    const get = (name:string) => String(data.get(name) || "").trim();
    const fields = {
      first_name:get("first_name"), last_name:get("last_name"),
      name:get("first_name")+" "+get("last_name"), email:get("email"),
      service:"not-sure", budget_range:"", website_fax:get("website_fax"),
      intent:"first-shift-guide",
      message:"First Shift Check. Please email the meeting guide. No callback requested."+(data.has("lessons")?" Two additional lessons requested.":" Guide only."),
      privacy_consent:String(data.has("privacy")), marketing_consent:String(data.has("lessons")), marketing_consent_text:seriesNotice,
      consent_version:NOTICE_VERSION, consent_text_snapshot:PRIVACY_NOTICE,
    };
    const payload = {request_id:enquiryRequestId(formKey),form_slug:"contact",fields,tracking:enquiryTracking()};
    const invalid = validateEnquiry(payload);
    if (invalid) {setError(invalid);return;}
    busy.current=true;
    setStatus("pending");
    setError("");
    try {
      const receipt=await sendEnquiry(payload);
      setPreview(receipt.preview);
      clearEnquiryRequestId(formKey);
      setStatus("sent");
      recordAcceptedLead(receipt.submission_id,formKey);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Please email hello@ingeniumconsulting.net to check your request.");
      setStatus("ready");
    } finally {busy.current=false;}
  }
  if (status==="sent" && preview) return <div role="status"><h3>Preview complete</h3><p>No email was sent.</p></div>;
  if (status==="sent") return <div role="status"><h3>Request received</h3><p>Our team will email the guide. You can also <Link className="consult-link" href="/contract-mobilisation/decision">read it now</Link>.</p></div>;
  return <form id="email-guide" style={{scrollMarginTop:"7rem"}} className="shift-follow" onSubmit={submit}>
    {process.env.NEXT_PUBLIC_INBOUND_PREVIEW==="1" && <p className="consult-label">Local test · Use fictional details. No email will be sent.</p>}
    <h3>Would you like the guide by email?</h3>
    <p>Request one email from our team with the sample decision brief and meeting checklist. Your answers stay private. No sales call. The extra lessons below are optional.</p>
    <label>First name<input name="first_name" autoComplete="given-name" maxLength={80} required /></label>
    <label>Last name<input name="last_name" autoComplete="family-name" maxLength={80} required /></label>
    <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
    <input hidden name="website_fax" autoComplete="off" />
    <label className="shift-privacy"><input type="checkbox" name="privacy" required /><span>{PRIVACY_NOTICE} <Link className="consult-link" href="/privacy">Privacy Policy</Link></span></label>
    <label className="shift-privacy"><input type="checkbox" name="lessons" /><span>{seriesNotice}</span></label>
    {error && <p role="alert">{error}</p>}
    <button className="consult-button" disabled={status==="pending"}>{status==="pending" ? "Requesting…" : "Request the guide"}</button>
  </form>;
}
