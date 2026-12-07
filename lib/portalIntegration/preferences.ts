import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

// Dedicated route handlers keep these documents outside the analytics/editor shell.
const COOKIE = "__Host-ingenium-preferences";
const TTL = 15 * 60;
const PATHS = ["/unsubscribe", "/email-preferences"];
const securityHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
};
type Session = { token: string; kind: "manage" | "withdraw"; csrf: string; expires: number };
type State = { revision: string; maskedEmail: string; channel: string; block: string | null; lists: { id: string; name: string; description: string; subscribed: boolean }[] };
type Config = { origin: string; portal: string; centre: string; key: string; organisation: string };
class PortalError extends Error {
  constructor(public status: number) { super("Preference operation failed"); }
}
const esc = (value: string) => value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const opaque = (value: unknown): value is string => typeof value === "string" && /^[\w-]{43}$/.test(value);
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;

function config(): Config {
  const portal = process.env.INGENIUM_PORTAL_ORIGIN?.trim() || "https://portal.ingeniumconsulting.net";
  const origin = process.env.INGENIUM_PREFERENCES_WEBSITE_ORIGIN?.trim() || "https://www.ingeniumconsulting.net";
  const centre = process.env.INGENIUM_PREFERENCES_CENTRE_ID?.trim() || "";
  const key = process.env.INGENIUM_PREFERENCES_SERVER_KEY?.trim() || "";
  for (const raw of [portal, origin]) {
    const url = new URL(raw);
    if (url.protocol !== "https:" || url.origin !== raw || url.username || url.password) throw new PortalError(503);
  }
  if (!uuid.test(centre) || !opaque(key)) throw new PortalError(503);
  return { portal, origin, centre, key, organisation: process.env.INGENIUM_PREFERENCES_ORGANISATION_NAME?.trim() || "Ingenium Digital Consulting" };
}

function cookieKey(c: Config) {
  return createHash("sha256").update(`ingenium-preferences-v1:${c.origin}:${c.portal}:${c.centre}:${c.key}`).digest();
}
function seal(session: Session, c: Config) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", cookieKey(c), iv);
  const payload = Buffer.concat([cipher.update(JSON.stringify(session), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), payload]).toString("base64url");
}
function readSession(req: Request, c: Config): Session | null {
  try {
    const raw = req.headers.get("cookie")?.split(";").map(v => v.trim()).find(v => v.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
    if (!raw || raw.length > 2000) return null;
    const data = Buffer.from(raw, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", cookieKey(c), data.subarray(0, 12));
    decipher.setAuthTag(data.subarray(12, 28));
    const s = JSON.parse(Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]).toString("utf8"));
    return opaque(s.token) && opaque(s.csrf) && ["manage", "withdraw"].includes(s.kind) && Number.isFinite(s.expires) && s.expires > Date.now() ? s : null;
  } catch { return null; }
}
function cookie(value: string, age = TTL) {
  return `${COOKIE}=${value}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${age}`;
}
async function operation(c: Config, body: Record<string, unknown>) {
  try {
    const response = await fetch(`${c.portal}/preferences/${c.centre}/adapter`, {
      method: "POST", headers: { Authorization: `Bearer ${c.key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body), cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000),
    });
    if (response.status !== 200) throw new PortalError(response.status);
    const data = await response.json();
    if (!data || typeof data !== "object") throw new PortalError(502);
    return data;
  } catch (error) {
    if (error instanceof PortalError) throw error;
    // Never log upstream errors, bodies, credentials, codes or session tokens.
    throw new PortalError(503);
  }
}
function parseState(data: unknown): State {
  const s = data as State;
  if (!s || typeof s.revision !== "string" || !s.revision || typeof s.maskedEmail !== "string" ||
      typeof s.channel !== "string" || !(s.block === null || typeof s.block === "string") || !Array.isArray(s.lists) || s.lists.length > 100 ||
      !s.lists.every(l => l && uuid.test(l.id) && typeof l.name === "string" && typeof l.description === "string" && typeof l.subscribed === "boolean")) throw new PortalError(502);
  return s;
}
function page(path: string, organisation: string, body: string, status = 200) {
  const title = path === "/unsubscribe" ? "Unsubscribe" : "Email preferences";
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="no-referrer"><title>${title} | ${esc(organisation)}</title><link rel="icon" href="/brand/icon-32.png"><link rel="stylesheet" href="/preferences.css"></head><body><header><a href="/" aria-label="Ingenium home"><img src="/brand/ingenium-logo.png" alt="Ingenium" width="168" height="56"></a></header><main id="main"><p class="sender">${esc(organisation)}</p><h1>${title}</h1>${body}</main><footer><a href="/privacy">Privacy policy</a><p>Your choices apply to marketing email from ${esc(organisation)}. SMS preferences are separate.</p></footer></body></html>`, {
    status, headers: { ...securityHeaders, "Content-Type": "text/html; charset=utf-8" },
  });
}
function recovery(path: string, organisation: string, expired: boolean, status = 200) {
  return page(path, organisation, `<h2>${expired ? "Please reopen your email link" : "Open your personalised email link"}</h2><p>${expired ? "This link or session has expired. Reopen the original email and follow its preferences or unsubscribe link again." : "To protect your details, open the personalised preferences or unsubscribe link in an email from us. You don’t need to sign in or enter your email address."}</p><p>No changes have been confirmed.</p>`, status);
}
const retry = (path: string) => `<p><a class="retry" href="${path}">Try again</a></p>`;
function fields(s: Session, state?: State) {
  return `<input type="hidden" name="csrf" value="${esc(s.csrf)}">${state ? `<input type="hidden" name="revision" value="${esc(state.revision)}">` : ""}`;
}
function withdrawForm(path: string, org: string, s: Session, state?: State) {
  return `<form action="${path}" method="post">${fields(s, state)}<button name="action" value="withdraw">Unsubscribe from all marketing email from ${esc(org)}</button></form>`;
}
async function render(c: Config, s: Session, path: string, notice = "", status = 200) {
  const data = await operation(c, { action: "read", session: s.token });
  if (data.kind !== s.kind) throw new PortalError(502);
  if (s.kind === "withdraw") return page("/unsubscribe", c.organisation, `${notice}<p>You can stop all marketing emails from us below. Opening this page does not change your choices.</p>${withdrawForm("/unsubscribe", c.organisation, s)}`, status);
  const state = parseState(data.state);
  if (path === "/unsubscribe") return page(path, c.organisation, `${notice}<p>You can stop all marketing emails from us below. Opening this page does not change your choices.</p>${withdrawForm(path, c.organisation, s, state)}`, status);
  const permission = state.channel === "unsubscribed" ? "Opted out" : state.channel === "subscribed" ? "Subscribed" : state.channel.replaceAll("_", " ");
  return page(path, c.organisation, `${notice}<p class="intro">Choose the emails you’d like to receive.</p><div class="permission"><p>Managing <strong>${esc(state.maskedEmail)}</strong></p><p>Email permission: <strong>${esc(permission)}</strong></p>${state.block ? "<p>Marketing delivery is paused.</p>" : ""}</div><form action="${path}" method="post">${fields(s, state)}<fieldset><legend>Email lists</legend>${state.lists.length ? state.lists.map(l => `<label class="list"><input type="checkbox" name="selected" value="${esc(l.id)}"${l.subscribed ? " checked" : ""}><span><strong>${esc(l.name)}</strong><small>${esc(l.description)}</small></span></label>`).join("") : "<p>There are no email lists to choose from right now.</p>"}</fieldset><p class="hint">Saving list choices does not opt you back into marketing email.</p><button name="action" value="save">Save preferences</button></form><section class="withdraw"><h2>Stop marketing email</h2><p>Unsubscribe from every marketing email list from ${esc(c.organisation)}.</p>${withdrawForm(path, c.organisation, s, state)}</section>`, status);
}

export async function handlePreferences(req: Request) {
  const url = new URL(req.url);
  const path = url.pathname;
  if (!PATHS.includes(path)) return new Response(null, { status: 404 });
  // Verification deliberately works without a centre, key or active Portal binding.
  if (req.method === "GET" && url.searchParams.get("ingenium_health") === "1") {
    const challenge = process.env.INGENIUM_PREFERENCES_VERIFICATION_CHALLENGE?.trim();
    return new Response(challenge || "Verification is not configured", { status: challenge ? 200 : 503, headers: { ...securityHeaders, "Content-Type": "text/plain; charset=utf-8" } });
  }
  const org = process.env.INGENIUM_PREFERENCES_ORGANISATION_NAME?.trim() || "Ingenium Digital Consulting";
  let c: Config;
  try { c = config(); } catch {
    if (req.method === "GET" && url.searchParams.has("code")) return new Response(null, { status: 303, headers: { ...securityHeaders, Location: `${path}?notice=unavailable`, "Set-Cookie": cookie("", 0) } });
    if (req.method === "GET" && !url.searchParams.has("notice") && !req.headers.get("cookie")?.includes(COOKIE)) return recovery(path, org, false);
    return page(path, org, `<h2>Preferences are temporarily unavailable</h2><p>We couldn’t confirm any changes. Please try again later using the link in your original email.</p>${retry(path)}`, 503);
  }
  if (req.method === "GET" && url.searchParams.has("code")) {
    let destination = path;
    let sessionCookie = cookie("", 0);
    try {
      const code = url.searchParams.get("code");
      if (!opaque(code)) throw new PortalError(410);
      const result = await operation(c, { action: "exchange", code });
      if (!opaque(result.session) || !["withdraw", "manage"].includes(result.kind)) throw new PortalError(502);
      const s: Session = { token: result.session, kind: result.kind, csrf: randomBytes(32).toString("base64url"), expires: Date.now() + TTL * 1000 };
      sessionCookie = cookie(seal(s, c));
      if (s.kind === "withdraw") destination = "/unsubscribe";
    } catch (error) { destination += `?notice=${error instanceof PortalError && error.status === 410 ? "expired" : "unavailable"}`; }
    return new Response(null, { status: 303, headers: { ...securityHeaders, Location: destination, "Set-Cookie": sessionCookie } });
  }
  const s = readSession(req, c);
  if (!s) {
    if (url.searchParams.get("notice") === "unavailable") return page(path, org, `<h2>We couldn’t open your preferences</h2><p>Please try again by reopening the link in your original email. No changes have been confirmed.</p>${retry(path)}`, 503);
    return recovery(path, org, req.headers.get("cookie")?.includes(COOKIE) === true || url.searchParams.get("notice") === "expired", req.method === "POST" ? 410 : 200);
  }
  if (req.method === "GET" && s.kind === "withdraw" && path !== "/unsubscribe") return new Response(null, { status: 303, headers: { ...securityHeaders, Location: "/unsubscribe" } });
  try {
    if (req.method === "POST") {
      // no-referrer can make a native form's Origin literally "null". These
      // requests still require the unguessable token in the encrypted session;
      // absent/foreign origins and explicitly cross-site requests are rejected.
      const requestOrigin = req.headers.get("origin");
      if ((requestOrigin !== c.origin && requestOrigin !== "null") || req.headers.get("sec-fetch-site") === "cross-site") return page(path, org, `<h2>Please reload this page</h2><p>We couldn’t verify this submission. No changes were sent.</p>${retry(path)}`, 403);
      if (!(req.headers.get("content-type") || "").startsWith("application/x-www-form-urlencoded")) throw new PortalError(400);
      const body = await req.text();
      if (body.length > 16384) throw new PortalError(400);
      const form = new URLSearchParams(body);
      if (form.get("csrf") !== s.csrf) return page(path, org, `<h2>Please reload this page</h2><p>We couldn’t verify this submission. No changes were sent.</p>${retry(path)}`, 403);
      const action = form.get("action");
      if (!["save", "withdraw"].includes(action || "") || (s.kind === "withdraw" && action !== "withdraw") || (path === "/unsubscribe" && action !== "withdraw")) throw new PortalError(400);
      const revision = form.get("revision");
      const selected = form.getAll("selected");
      if (s.kind === "manage" && (!revision || revision.length > 2048 || selected.length > 100 || !selected.every(id => uuid.test(id)))) throw new PortalError(400);
      const result = await operation(c, { action, session: s.token, ...(s.kind === "manage" ? { revision } : {}), ...(action === "save" ? { selected: [...new Set(selected)] } : {}) });
      if (result.saved !== true) throw new PortalError(502);
      if (action === "withdraw") return page(path, org, `<div role="status"><h2>You’ve opted out of marketing emails from ${esc(org)}</h2><p>Your email opt-out has been saved.</p></div>`);
      // Only a confirmed Portal receipt can produce this success message.
      return page(path, org, `<div role="status"><h2>Your preferences have been saved</h2><p>Your email permission has not been changed.</p></div><p><a class="retry" href="/email-preferences">Review current preferences</a></p>`);
    }
    return await render(c, s, path);
  } catch (error) {
    const status = error instanceof PortalError ? error.status : 503;
    if (status === 410) return recovery(path, org, true, 410);
    if (status === 409) {
      try { return await render(c, s, path, '<div role="alert" class="notice"><h2>Review your current preferences</h2><p>We couldn’t save that change. Your current preferences have been reloaded below. Please review them and try again.</p></div>', 409); } catch { /* Fall through to an honest retryable failure. */ }
    }
    return page(path, org, `<div role="alert"><h2>We couldn’t confirm your changes</h2><p>${status === 403 ? "The preference connection was rejected. Please try again later using the link in your original email." : "Please reload your current preferences and try again. No successful change has been confirmed."}</p></div>${retry(s.kind === "withdraw" ? "/unsubscribe" : path)}`, status === 400 ? 400 : 503);
  }
}
