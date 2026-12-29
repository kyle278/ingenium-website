import { acceptedReceipt } from "./enquiry-contract";
import { PORTAL_SITE_ID, PORTAL_TRACKING_ENDPOINT } from "./portalIntegration/public";

export const CONSENT_KEY = "ingenium-analytics-choice-v1";
const TOUCH_KEY = "ingenium-attribution-v1";
const VISITOR_KEY = "ingenium-portal-visitor-v1";
const SESSION_KEY = "ingenium-portal-session-v1";
const ALLOWED = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "cid"];
let trackingDelivery: Promise<unknown> = Promise.resolve();
// LAN previews run over HTTP, where some phones do not expose randomUUID.
function requestUuid() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6]=(bytes[6]&15)|64;
  bytes[8]=(bytes[8]&63)|128;
  return Array.from(bytes,(b,i)=>([4,6,8,10].includes(i)?"-":"")+b.toString(16).padStart(2,"0")).join("");
}
export function enquiryRequestId(form: string) {
  const key = `ingenium-pending-request:${form}`;
  try { const existing = sessionStorage.getItem(key); if (existing && /^[a-f0-9-]{36}$/i.test(existing)) return existing; } catch { /* Use an in-memory reference in the caller. */ }
  const id = requestUuid();
  try { sessionStorage.setItem(key, id); } catch { /* Storage unavailable. */ }
  return id;
}
export function clearEnquiryRequestId(form: string) { try { sessionStorage.removeItem(`ingenium-pending-request:${form}`); } catch { /* Storage unavailable. */ } }
export function analyticsAllowed() { try { return localStorage.getItem(CONSENT_KEY) === "accepted"; } catch { return false; } }
export function cleanPageUrl(raw: string) {
  try { const url = new URL(raw); return /^https?:$/.test(url.protocol) ? url.origin + url.pathname : ""; } catch { return ""; }
}
/** Identity is created only after analytics consent and shared by events and forms. */
export function portalIdentity() {
  if (!analyticsAllowed()) return {};
  try {
    let visitor = localStorage.getItem(VISITOR_KEY);
    if (!visitor || !/^[a-f0-9-]{36}$/i.test(visitor)) { visitor = requestUuid(); localStorage.setItem(VISITOR_KEY, visitor); }
    const stored = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
    const now = Date.now();
    const session = stored && now - stored.at < 30 * 60 * 1000 && /^[a-f0-9-]{36}$/i.test(stored.id) ? stored.id : requestUuid();
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id: session, at: now }));
    return { visitor_id: visitor, session_id: session };
  } catch { return {}; }
}
/** Sends only controlled properties and clean URLs, never form values or query strings. */
export function trackPortalEvent(event: string, properties: Record<string, string> = {}) {
  if (location.pathname.startsWith("/blog/preview/") || (process.env.NEXT_PUBLIC_INBOUND_PREVIEW === "1")) return;
  if (!analyticsAllowed()) return;
  const identity = portalIdentity();
  if (!identity.visitor_id || !identity.session_id) return;
  const tracking = enquiryTracking();
  const safeProperties: Record<string, string> = {};
  for (const key of [...ALLOWED, "cta_position", "lead_route", "enquiry_service", "blog_post_id", "blog_revision_id", "scroll_depth", "form_slug", "form_id", "contact_method"]) {
    const value = properties[key] ?? (tracking as Record<string, unknown>)[key];
    if (typeof value === "string" && /^[a-z0-9 _.-]{1,160}$/i.test(value)) safeProperties[key] = value;
  }
  const request = {
    method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
    body: JSON.stringify({ site_id: PORTAL_SITE_ID, ...identity, events: [{ event_type: event, client_event_id: requestUuid(), occurred_at: new Date().toISOString(), page_url: cleanPageUrl(location.href), page_path: location.pathname, referrer: referralOrigin(), properties: safeProperties }] }),
  };
  // V1 creates the session on its first event. Serialize delivery so first-page
  // and visible-form events cannot race that creation. Drop queued events if
  // consent was withdrawn (including withdrawal followed by a new identity).
  trackingDelivery = trackingDelivery.then(() => {
    if (!analyticsAllowed() || portalIdentity().visitor_id !== identity.visitor_id) return;
    return fetch(PORTAL_TRACKING_ENDPOINT, request);
  }).catch(() => { /* Analytics never blocks an enquiry. */ });
}
// Keep campaign tags distinct from inferred referrers. A search referrer alone
// cannot distinguish a paid click from an organic result.
function referralOrigin() {
  const clean = cleanPageUrl(document.referrer);
  return clean ? new URL(clean).origin + "/" : "";
}
function referral(url: URL) {
  try {
    const ref = new URL(document.referrer);
    if (ref.origin === url.origin || !/^https?:$/.test(ref.protocol)) return "";
    const host = ref.hostname.replace(/^www\./, "");
    if (["google.ie", "google.co.uk", "google.com", "bing.com", "duckduckgo.com"].includes(host)) return "Search referral";
    if (["linkedin.com", "lnkd.in"].includes(host)) return "LinkedIn referral";
    return "External referral";
  } catch { return ""; }
}

export function captureAttribution(completed = false) {
  if (!analyticsAllowed()) return;
  try {
    const url = new URL(location.href);
    if (url.pathname.startsWith("/internal/") || url.pathname.startsWith("/blog/preview/") || url.searchParams.has("__ingenium_editor")) return;
    const identity = portalIdentity();
    if (!identity.session_id) return;
    const values: Record<string, string> = {};
    for (const key of ALLOWED) {
      const v = url.searchParams.get(key);
      if (v && /^[a-z0-9 _.-]{1,160}$/i.test(v)) values[key] = v;
    }
    const stored = JSON.parse(sessionStorage.getItem(TOUCH_KEY) || "null");
    const previous = stored?.session === identity.session_id && stored.visitor === identity.visitor_id ? stored : null;
    const tagged = Object.keys(values).length > 0;
    const touch = { ...values, landing_url: cleanPageUrl(url.href), channel: tagged ? "" : referral(url) };
    const pages = new Set<string>(previous?.pages ?? []);
    const checks = new Set<string>(previous?.checks ?? []);
    if (/^\/(?:industries|case-studies|tools|services)\/[a-z0-9-]{1,100}$|^\/(?:results|packages|quote-follow-up|follow-up-calculator|ecommerce|contract-mobilisation)$/.test(url.pathname)) {
      pages.delete(url.pathname);
      pages.add(url.pathname);
    }
    if (completed && /^\/industries\/(audiology|specialist-retail)$/.test(url.pathname)) checks.add(url.pathname);
    const context = {
      session: identity.session_id, visitor: identity.visitor_id,
      first: previous?.first || touch, latest: tagged ? touch : previous?.latest || touch,
      pages: [...pages].slice(-10), checks: [...checks].slice(-2),
    };
    sessionStorage.setItem(TOUCH_KEY, JSON.stringify(context));
    return context;
  } catch { return; }
}
export function enquiryTracking() {
  const base = { submission_url: cleanPageUrl(location.href), source_url: cleanPageUrl(location.href) };
  const context = captureAttribution();
  if (!context) return base;
  return { ...context.latest, ...base, visitor_id: context.visitor, session_id: context.session,
    source_url: context.latest.landing_url, first_touch: context.first, latest_touch: context.latest,
    journey: { pages: context.pages, checks: context.checks } };
}
export function clearAttribution() {
  try { sessionStorage.removeItem(TOUCH_KEY); sessionStorage.removeItem(SESSION_KEY); localStorage.removeItem(VISITOR_KEY); } catch { /* No storage available. */ }
}
export async function sendEnquiry(payload: unknown) {
  const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(25000) });
  const body = await response.json().catch(() => null);
  if (!response.ok || !acceptedReceipt(body)) throw new Error(body?.error || "We could not confirm receipt. Please email hello@ingeniumconsulting.net before sending again.");
  const preview = body as {preview?:boolean;item?:{id:string}};
  return {...body,preview:preview.preview===true};
}
export function recordAcceptedLead(id: string, service: string) {
  if (!analyticsAllowed()) return;
  // This prevents duplicate browser dispatches, not GA4/server-wide deduplication.
  try { const key = `ingenium-receipt:${id}`; if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "sent"); } catch { return; }
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "ingenium_lead_received", enquiry_service: service });
  trackPortalEvent("ingenium_lead_received", { enquiry_service: service });
}
