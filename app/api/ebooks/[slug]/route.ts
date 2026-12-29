import { readFile } from "node:fs/promises";
import path from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { gatedGuides, downloadNotice, emailChoice } from "@/lib/ebooks";
import { acceptedReceipt, sanitizeTracking } from "@/lib/enquiry-contract";
import { PORTAL_FORM_SUBMIT_ENDPOINT, PORTAL_SITE_ID } from "@/lib/portalIntegration/public";

export const runtime = "nodejs";
const attempts = new Map<string,{count:number;expires:number}>();
function failure(status:number) {
  return NextResponse.json({error:"Unable to process this download. Please return to the guide and try again."},
    {status,headers:{"Cache-Control":"no-store"}});
}

export async function POST(request:Request,{params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params;
  const guide = gatedGuides.find(item => item.slug === slug);
  if (!guide) return failure(404);
  const origin = new URL(request.url).origin;
  if (request.headers.get("origin") !== origin) return failure(403);
  if (!/^(multipart\/form-data|application\/x-www-form-urlencoded)\b/i.test(request.headers.get("content-type") || "")) return failure(415);
  if (Number(request.headers.get("content-length")) > 16000) return failure(413);

  const now = Date.now();
  for (const [k,v] of attempts) if (v.expires < now) attempts.delete(k);
  const key = createHash("sha256").update(request.headers.get("x-forwarded-for")?.split(",")[0] || "unknown").digest("hex");
  const rate = attempts.get(key) || {count:0,expires:now+600000};
  if (rate.count >= 12 || attempts.size >= 5000) return failure(429);
  rate.count++;
  attempts.set(key,rate);

  const data = await request.formData().catch(() => null);
  if (!data || data.get("website_fax")) return failure(422);
  const text = (field:string) => {
    const value = data.get(field);
    return typeof value === "string" ? value.trim() : "";
  };
  const first = text("first_name"), company = text("company"), email = text("email");
  if (!first || first.length>80 || !company || company.length>160 || /[\r\n]/.test(first+company) ||
    email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return failure(422);
  let tracking;
  try { tracking = sanitizeTracking(JSON.parse(text("tracking") || "{}")); }
  catch { return failure(422); }
  tracking.submission_url = origin+"/ebooks/"+slug;
  const fields = {
    first_name:first, name:first, email, company, ebook_title:guide.title, ebook_slug:slug,
    // An unchecked optional opt-in leaves the reader’s existing subscription unchanged.
    ...(text("marketing_consent")==="true" ? {marketing_consent:"true"} : {}),
    marketing_opt_in:text("marketing_consent")==="true" ? "selected" : "not_selected",
    marketing_consent_text:emailChoice, consent_captured_at:new Date().toISOString(),
    consent_version:"ebook-v1", consent_text_snapshot:downloadNotice
  };

  try {
    const file = await readFile(path.join(process.cwd(),"private","ebooks",guide.slug+".pdf"));
    const requestId = randomUUID();
    const payload = JSON.stringify({site_id:PORTAL_SITE_ID,form_slug:"ebook-"+slug,fields,tracking,
      metadata:{website_request_id:requestId,ebook_slug:slug,consent_captured_at:fields.consent_captured_at}});
    const response = await fetch(PORTAL_FORM_SUBMIT_ENDPOINT,{
      method:"POST", headers:{"Content-Type":"application/json",Origin:origin},
      body:payload, signal:AbortSignal.timeout(16000)
    });
    const receipt = await response.json().catch(() => null);
    // This specific Studio exception rolls back the entire insert. Never retry
    // an ambiguous receipt or a form rejected for validation or permissions.
    if (response.status === 500 && receipt?.error === "Idempotency key reused with different event") {
      const base = process.env.PORTAL_SUPABASE_URL?.trim().replace(/\/$/,"");
      const key = process.env.PORTAL_SUPABASE_SERVICE_ROLE_KEY?.trim();
      if (!base || !key) return failure(503);
      const stored = await fetch(base+"/storage/v1/object/ingenium-ebook-requests/"+slug+"/"+requestId+".json",{
        method:"POST", headers:{"Content-Type":"application/json",apikey:key,Authorization:"Bearer "+key},
        body:payload,signal:AbortSignal.timeout(7000),redirect:"error"
      });
      if (!stored.ok) {
        console.error("Ebook queue unavailable", stored.status);
        return failure(503);
      }
      console.warn("Ebook request pending Portal sync",slug,requestId);
    } else if (!response.ok || !acceptedReceipt(receipt)) {
      console.error("Ebook submission not confirmed",response.status);
      return failure(503);
    }
    return new Response(new Uint8Array(file),{headers:{
      "Content-Type":"application/pdf", "Content-Disposition":'attachment; filename="'+slug+'.pdf"',
      "Cache-Control":"private, no-store", "X-Robots-Tag":"noindex"
    }});
  } catch { return failure(503); }
}
