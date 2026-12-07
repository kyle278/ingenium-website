# Ingenium website Marketing v2 preference connection

## Server configuration

Add these values in the website host's encrypted server environment settings, or
an ignored `.env.local` for development. None may use a `NEXT_PUBLIC_` prefix.
The repository ignores `.env*`. Do not put the issued key in this file, browser
code, screenshots, command history, request logging or error reporting.

```dotenv
INGENIUM_PORTAL_ORIGIN=https://portal.ingeniumconsulting.net
INGENIUM_PREFERENCES_WEBSITE_ORIGIN=https://www.ingeniumconsulting.net
INGENIUM_PREFERENCES_CENTRE_ID=<published-client-centre-uuid>
INGENIUM_PREFERENCES_SERVER_KEY=<issued-43-character-website-server-key>
INGENIUM_PREFERENCES_VERIFICATION_CHALLENGE=<issued-verification-challenge>
INGENIUM_PREFERENCES_ORGANISATION_NAME=Ingenium Digital Consulting
```

Use the sending organisation's exact public name. The centre, server key and
challenge must all come from that organisation's binding, not another client.
`INGENIUM_PORTAL_ORIGIN` follows the existing Blog/editor naming convention.
The website's canonical host is **www.ingeniumconsulting.net**, including `www`.
Both origins must be HTTPS origins with no trailing slash, credentials or path.

Only the challenge is required for verification GETs. Without a configured
challenge the health routes return 503 rather than claiming readiness. The health
paths do not contact Portal and work before Portal activation:

- `https://www.ingeniumconsulting.net/unsubscribe?ingenium_health=1`
- `https://www.ingeniumconsulting.net/email-preferences?ingenium_health=1`

Both must return HTTP 200, `text/plain`, and exactly the challenge, without HTML.

## Portal and DNS setup

1. In the correct client's Marketing v2 account, publish the preference centre.
2. Under **Website and branded domain**, choose **Custom pages on the website**.
   Enter origin `https://www.ingeniumconsulting.net`, preferences path
   `/email-preferences`, and unsubscribe path `/unsubscribe`. Register the settings.
3. Store the issued website server key securely and set the centre UUID and
   challenge above. Deploy the website routes and their environment settings.
4. Add this DNS record at the authoritative DNS provider:

   | Type | Full record name | Value |
   | --- | --- | --- |
   | TXT | `_ingenium-preferences.www.ingeniumconsulting.net` | `<issued-verification-challenge>` |

   For a zone named `ingeniumconsulting.net`, a provider that appends the zone
   expects the host field `_ingenium-preferences.www`. Use the exact issued
   challenge as the TXT content. Do not put the server key in DNS. This is a TXT
   record; no preference CNAME or change to the website's A/AAAA/CNAME is needed.
5. Run **Verify and activate** in Portal after DNS propagation and both deployed
   health responses match. Activation is not proof of a saved consent change.
6. In the current email template editor, use **Manage preferences · [centre name]**
   to associate the template with this published centre. Keep Portal-generated
   personalised preferences/unsubscribe links in the footer. Do not replace them
   with bare website URLs or construct recipient codes in the website.

## Implementation and privacy

The two Next.js route handlers return complete server-rendered HTML outside the
normal React/editor/tracking layout. This keeps personalised documents free of
analytics, third-party scripts and hydration. Presentation uses the site's logo,
local Manrope face, blue/teal-era brand tokens, native labelled controls, visible
focus, mobile spacing and reduced-motion handling. No JavaScript or login is
required. Public routes bypass the SEO/editor proxy to keep codes out of those
services and allow pre-activation verification.

All Portal calls are server-side POSTs to
`{INGENIUM_PORTAL_ORIGIN}/preferences/{INGENIUM_PREFERENCES_CENTRE_ID}/adapter`,
with Bearer authentication, no caching, a 10-second timeout, and no redirect
following. The response contract matches the neighbouring Marketing v2 source:
exchange returns `{session, kind}`; read returns `{kind, state}`; state has
`revision`, `maskedEmail`, `channel`, `block` and `lists`; writes require HTTP 200
and exactly `saved: true`. Raw upstream errors are never displayed or logged.

The 90-second code is exchanged immediately, followed by a 303 to a URL without
the code or other query data. Exchange failure also removes the code and clears
any previous recipient session. The session, kind, expiry and CSRF token are
AES-256-GCM encrypted in a host-only `Secure; HttpOnly; SameSite=Lax; Path=/`
cookie, with a fixed 15-minute lifetime that reads do not extend. Its key is
derived from the server key, centre and origins; rotating the server key or
changing the binding invalidates cookies. Use HTTPS for full local/browser
session testing. These routes never log codes, keys or sessions; configure host,
CDN and error-reporting tooling to redact query strings and Cookie/Authorization
headers for these paths too.

Responses use `private, no-store`, no-referrer, noindex and a restrictive CSP.
POSTs require a session-bound hidden CSRF token and reject foreign/missing
Origins and explicitly cross-site Fetch Metadata. Browsers can send the literal
Origin `null` for native forms under no-referrer; that case is accepted only with
the valid session-bound token. An absent Origin is not accepted.
Only `save` and `withdraw` are accepted. Withdraw sessions cannot save or read
manage state. Both manage-session withdrawal forms include the current revision;
save includes that revision and every selected list ID, including `[]`. No
re-enrolment is offered, so `enable` is never sent. SMS consent is independent.
Opening or scanning a GET link can exchange/read but cannot alter consent.

On HTTP 409, current Portal state is read again and rendered for review with its
new revision; the previous attempted selections are not silently re-applied.
Rejected/unavailable operations are retryable and never produce success. If a
write response is lost, the page says it could not confirm the change rather
than claiming that nothing could have changed remotely.

## Local verification

Verified on 7 December 2026:

- All **102 repository tests passed**, including **14 focused preference tests**.
- Scoped ESLint and TypeScript checks passed.
- The full production build passed and listed both routes as dynamic server
  routes. It emitted the previously documented optional Portal projects-feed
  HTTP 404 warnings; those did not fail the build.
- The actual Next.js routes returned the exact local challenge and HTTP 200 on
  both health paths before a centre/key was configured; both bare pages rendered.
- A signed-out Edge/Chromium browser with JavaScript disabled passed checks at
  1440px and 390px. The preference handler was run against a simulated Portal for
  list save/reload and opt-out; secure cookie use, keyboard checkbox selection,
  visible focus, no GET consent mutation, no overflow and no page errors passed.
  The fixture seeded the encrypted exchange cookie because browser interception
  does not re-intercept redirects; exchange/303 behaviour is covered by the
  focused tests. This was not a live Portal/CRM test.
- Desktop/mobile screenshots are in `.codex-preview/preferences/`. The browser
  pass caught and fixed native no-referrer forms sending `Origin: null`, with a
  dedicated regression test retaining CSRF and cross-site checks.

Run `node --test tests/preferences.test.mjs`, then `npm test` and the normal
TypeScript/ESLint/build checks. The focused tests mock the Portal boundary; they
do not establish live CRM consent or delivery eligibility. They cover health
before activation, code exchange/clean redirect, cookie properties and expiry,
restricted session kind, safe masked rendering, save including an empty set,
manage/withdraw opt-out, CSRF, revision conflicts, rejected receipts, outages,
expired links, malformed state, private headers and secret exclusion.

## Deployed acceptance and blockers

The pages were subsequently deployed on 7 December 2026 as
`dpl_GEtDb3dkpgQdJysaSQRntFDP1XWp`, application commit `9f570a9`, on top of the
exact current production source `6894bc5`. Both public pages now return HTTP 200
on `www.ingeniumconsulting.net`. Live Edge/Chromium checks at 1440px and 390px
passed: correct brand assets/styles, private/no-referrer headers, no scripts,
no overflow and no page errors. Homepage, Results and About also returned 200.
All 108 tests in the production checkout passed, as did scoped ESLint and the
Vercel build/TypeScript checks. The production environment has no preference
centre ID, issued key or challenge. Both health URLs therefore honestly return
HTTP 503 with `Verification is not configured`. Portal activation and live
recipient acceptance remain outstanding; this deployment does not claim them.

Read-only production checks on 7 December 2026 returned **HTTP 404** for both
public health URLs **before this deployment**. A public TXT lookup for
`_ingenium-preferences.www.ingeniumconsulting.net` returned `ENOTFOUND`. The new
routes and verification record are therefore not verified on production. No
live recipient consent was changed or tested.

Live activation and consent acceptance require the published client centre UUID,
issued website server key, verification challenge, DNS access/record and a
designated authorised test recipient. These values and recipient have not been
provided in this chat or configured in the local environment. The presence and
deployment of Marketing v2 on the real Portal must also be confirmed. Do not use
an ordinary customer or guess a test recipient.

The original checkout has extensive unrelated uncommitted changes and project
instructions identify a separate current production source. Release only this
scoped change on top of current production; do not deploy this checkout wholesale.
Files to carry: both public route handlers, `preferences.ts`, `preferences.css`,
the public-route bypass in `proxy.ts`, focused tests and this document.

After configuration and a scoped deployment, record separately:

1. Both real HTTPS health responses, DNS TXT resolution and activated binding.
2. A fresh Portal-generated email link opened in a signed-out browser reaches
   the exact website domain and becomes a clean URL.
3. A list change saves, and reopening preferences shows the persisted choice.
4. Merely opening unsubscribe leaves the linked CRM email consent unchanged.
5. Pressing unsubscribe receives Portal confirmation; the correct linked CRM
   consent record reads **Opted out**, the segment shows email opt-out, and a
   subsequent send review excludes the recipient.

A local pass or a health-only pass must never be reported as completion of these
live acceptance steps.
