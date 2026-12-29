import { PUBLIC_DISCOVERY_PATHS } from "@/lib/seo";
import { qualify, portalFields, localDay, openItem, seriesNotice } from "@/lib/inbound";
import { createHash } from "node:crypto";
import { packageEnquirySnapshot } from "@/lib/business-packages";
import { NextResponse } from "next/server";
import { acceptedReceipt, sanitizeTracking, validateEnquiry } from "@/lib/enquiry-contract";
import { PORTAL_FORM_SUBMIT_ENDPOINT, PORTAL_SITE_ID } from "@/lib/portalIntegration/public";
import { LEAD_LABELS, STARTER_FORM_SLUG, routeStarterLead, validateStarterFields } from "@/lib/starter-website";

export const runtime = "nodejs";

const publicPages = new Set(PUBLIC_DISCOVERY_PATHS);
function selectedPaths(values:unknown, limit:number) {
  if (!Array.isArray(values)) return [];
  return [...new Set<string>(values.filter(value=>typeof value==="string" && publicPages.has(value)))].slice(-limit);
}
function touch(input:unknown, origin:string, identified:boolean):Record<string,string> {
  const clean = sanitizeTracking(input);
  if (!identified) return clean;
  const channel = (input as {channel?:unknown} | null)?.channel;
  if (typeof channel==="string" && ["Search referral","LinkedIn referral","External referral"].includes(channel)) clean.channel=channel;
  if (clean.landing_url) {
    const url=new URL(clean.landing_url);
    if (url.origin===origin && publicPages.has(url.pathname)) clean.page=url.pathname;
  }
  return clean;
}
// Bounded same-process replay protection only. Durable cross-instance idempotency
// still requires the Portal database contract and is a documented release gate.
const requests = new Map<string, { hash: string; expires: number; result: Promise<{ status: number; body: Record<string, unknown> }> }>();
const attempts = new Map<string, { count: number; expires: number }>();
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin || origin !== new URL(req.url).origin) return NextResponse.json({ error: "Please send this request from the website." }, { status: 403 });
  if (!req.headers.get("content-type")?.includes("application/json")) return NextResponse.json({ error: "Invalid request format." }, { status: 415 });
  if (Number(req.headers.get("content-length")) > 64000) return NextResponse.json({ error: "Your request is too long." }, { status: 413 });
  const raw = await req.text();
  if (Buffer.byteLength(raw) > 64000) return NextResponse.json({ error: "Your request is too long." }, { status: 413 });
  let body;
  try { body = JSON.parse(raw); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const validation = validateEnquiry(body);
  if (validation) return NextResponse.json({ error: validation }, { status: 422 });
  if (body.fields.website_fax) return NextResponse.json({ error: "We could not accept this request. Please contact us by email." }, { status: 422 });
  if (body.form_slug === STARTER_FORM_SLUG) {
    const starterError = validateStarterFields(body.fields);
    if (starterError) return NextResponse.json({ error: starterError }, { status: 422 });
    // Routing is recomputed here so the stored label never depends on the browser.
    const route = routeStarterLead(body.fields);
    body.fields.lead_route = route;
    body.fields.lead_label = LEAD_LABELS[route];
  }
  const now = Date.now();
  for (const [key, entry] of requests) if (entry.expires < now) requests.delete(key);
  for (const [key, entry] of attempts) if (entry.expires < now) attempts.delete(key);
  const fingerprintFields = Object.fromEntries(Object.entries(body.fields).filter(([key]) => key !== "consent_captured_at").sort(([a], [b]) => a.localeCompare(b)));
  const hash = createHash("sha256").update(JSON.stringify({ slug: body.form_slug, fields: fingerprintFields })).digest("hex");
  const prior = requests.get(body.request_id);
  if (prior) {
    if (prior.hash !== hash) return NextResponse.json({ error: "This enquiry is already being processed. Please email us if you need to change it." }, { status: 409 });
    const result = await prior.result; return NextResponse.json(result.body, { status: result.status });
  }
  const ip = createHash("sha256").update(req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown").digest("hex");
  const rate = attempts.get(ip) || { count: 0, expires: now + 600000 };
  if (rate.count >= 8 || requests.size >= 2000 || attempts.size >= 5000) return NextResponse.json({ error: "Please wait a few minutes or contact us by email." }, { status: 429 });
  rate.count++; attempts.set(ip, rate);
  const result = (async () => {
    try {
      const tracking = sanitizeTracking(body.tracking);
      const packageQuote = body.fields.intent === "first-shift-guide" && body.form_slug==="contact" ? null : packageEnquirySnapshot(
        body.form_slug === STARTER_FORM_SLUG ? "starter-website" : body.fields.package_id,
        body.form_slug === STARTER_FORM_SLUG ? "website" : body.fields.service,
        now,
      );
      const submittedFields = { ...body.fields };
      for (const key of Object.keys(submittedFields)) {
        if (key.startsWith("inbound_")) delete submittedFields[key];
      }
      const identified = !!(tracking.session_id && tracking.visitor_id);
      const first = touch(body.tracking?.first_touch, origin, identified);
      const latest = {...tracking, ...touch(body.tracking?.latest_touch, origin, identified)};
      const summary = identified ? body.tracking?.journey : undefined;
      const journey = {
        pages: selectedPaths(summary?.pages,10),
        checks: selectedPaths(summary?.checks,2).filter(path=>["/industries/audiology","/industries/specialist-retail"].includes(path)),
      };
      if (submittedFields.intent !== "free-call" || !["audiology","specialist-retail"].includes(submittedFields.industry_focus)) delete submittedFields.industry_focus;
      if (body.form_slug === "contact" && submittedFields.intent === "first-shift-guide") {
        if (submittedFields.marketing_consent === "true" && submittedFields.marketing_consent_text !== seriesNotice) {
          return {status:422,body:{error:"Please refresh and confirm your email choice."}};
        }
        delete submittedFields.package_id;
      }
      const plan = body.form_slug === "contact" ? qualify(submittedFields, first, latest, now, journey) : null;
      if (plan) Object.assign(submittedFields, portalFields(plan));
      // A time-limited lesson request never grants general newsletter permission.
      if (plan?.route === "guide") {
        submittedFields.inbound_lesson_consent = String(plan.series);
        submittedFields.inbound_lesson_notice = seriesNotice;
        submittedFields.marketing_consent = "false";
        delete submittedFields.marketing_consent_text;
      }
      if (process.env.NEXT_PUBLIC_INBOUND_PREVIEW === "1") {
        return {status:201,body:{ok:true,submission_id:"preview-"+body.request_id,
          preview:true, item:plan ? openItem(plan,body.request_id,localDay(now)) : null}};
      }
      // Strip monetary claims supplied by clients. Only the server's package snapshot is authoritative.
      for (const key of ["package_setup_eur", "package_monthly_eur", "starter_promotion_eligible", "package_requested_at"]) delete submittedFields[key];
      if (packageQuote) Object.assign(submittedFields, {
        package_id: packageQuote.package_id, package_interest: packageQuote.package_name,
        package_setup_eur: String(packageQuote.setup_eur), package_monthly_eur: String(packageQuote.monthly_eur),
        starter_promotion_eligible: String(packageQuote.starter_promotion_eligible),
        package_requested_at: packageQuote.requested_at,
      });
      const response = await fetch(PORTAL_FORM_SUBMIT_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Origin: origin }, body: JSON.stringify({ site_id: PORTAL_SITE_ID, form_slug: body.form_slug, fields: submittedFields, tracking, metadata: { website_request_id: body.request_id, ...(identified ? { journey } : {}), ...(packageQuote ? { package_quote: packageQuote } : {}), consent_captured_at: new Date().toISOString(), first_touch: sanitizeTracking(body.tracking?.first_touch), latest_touch: sanitizeTracking(body.tracking?.latest_touch) } }), signal: AbortSignal.timeout(20000) });
      const receipt = await response.json().catch(() => null);
      if (!response.ok || !acceptedReceipt(receipt)) return { status: 502, body: { error: "We could not confirm receipt. Please email hello@ingeniumconsulting.net before sending again." } };
      return { status: 201, body: { ok: true, submission_id: receipt.submission_id, ...(body.fields.lead_route ? { lead_route: body.fields.lead_route } : {}) } };
    } catch { return { status: 503, body: { error: "We could not confirm receipt. It may have reached us. Please email hello@ingeniumconsulting.net before sending again." } }; }
  })();
  requests.set(body.request_id, { hash, expires: now + 3600000, result });
  const resolved = await result; return NextResponse.json(resolved.body, { status: resolved.status });
}
