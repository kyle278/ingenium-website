import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import ts from 'typescript';

const origin = 'https://www.ingeniumconsulting.net';
const id = '11111111-1111-4111-8111-111111111111';
const second = '22222222-2222-4222-8222-222222222222';
const code = 'c'.repeat(43), token = 's'.repeat(43), key = 'k'.repeat(43);
const initial = { revision: 'revision-1', maskedEmail: 't***@example.test', channel: 'unsubscribed', block: null, lists: [
  { id, name: 'News', description: 'Our latest news', subscribed: true },
  { id: second, name: 'Events', description: 'Meet us', subscribed: false },
] };
const compiled = ts.transpileModule(fs.readFileSync(new URL('../lib/portalIntegration/preferences.ts', import.meta.url), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
function load(overrides = {}, envOverrides = {}) {
  const calls = [], module = { exports: {} };
  let now = Date.now();
  const env = { INGENIUM_PORTAL_ORIGIN: 'https://portal.example.test', INGENIUM_PREFERENCES_CENTRE_ID: id, INGENIUM_PREFERENCES_SERVER_KEY: key, INGENIUM_PREFERENCES_VERIFICATION_CHALLENGE: 'verification-only', ...envOverrides };
  vm.runInNewContext(compiled, { module, exports: module.exports, process: { env }, Buffer, URL, URLSearchParams, Request, Response, AbortSignal,
    Date: class extends Date { static now() { return now; } },
    require(name) { if (name === 'server-only') return {}; if (name === 'node:crypto') return crypto; throw Error(name); },
    fetch: async (url, options) => {
      const body = JSON.parse(options.body); calls.push({ url, options, body });
      if (overrides[body.action]) return overrides[body.action](body);
      if (body.action === 'exchange') return Response.json({ session: token, kind: 'manage' });
      if (body.action === 'read') return Response.json({ kind: 'manage', state: initial });
      return Response.json({ saved: true });
    },
  });
  return { handle: module.exports.handlePreferences, calls, env, expire() { now += 901000; } };
}
function request(path = '/email-preferences', options = {}) { return new Request(origin + path, options); }
async function exchange(api, path = '/email-preferences') {
  const res = await api.handle(request(path + '?code=' + code));
  assert.equal(res.status, 303); assert.equal(res.headers.get('location'), path);
  return res.headers.get('set-cookie').split(';')[0];
}
async function formFor(api, cookie, path = '/email-preferences') {
  const res = await api.handle(request(path, { headers: { Cookie: cookie } }));
  const html = await res.text();
  return { html, csrf: html.match(/name="csrf" value="([^"]+)"/)?.[1], revision: html.match(/name="revision" value="([^"]+)"/)?.[1] };
}
function submit(api, cookie, fields, path = '/email-preferences', headers = {}) {
  return api.handle(request(path, { method: 'POST', headers: { Origin: origin, Cookie: cookie, 'Content-Type': 'application/x-www-form-urlencoded', ...headers }, body: new URLSearchParams(fields) }));
}

test('both health endpoints return only plain challenge before configuration/activation', async () => {
  const api = load({}, { INGENIUM_PREFERENCES_CENTRE_ID: '', INGENIUM_PREFERENCES_SERVER_KEY: '' });
  for (const path of ['/unsubscribe', '/email-preferences']) {
    const res = await api.handle(request(path + '?ingenium_health=1'));
    assert.equal(res.status, 200); assert.equal(await res.text(), 'verification-only');
    assert.match(res.headers.get('content-type'), /text\/plain/); assert.match(res.headers.get('cache-control'), /no-store/);
  }
  assert.equal(api.calls.length, 0);
});
test('missing challenge fails explicitly; bare pages explain personalised email link without sign-in', async () => {
  const api = load({}, { INGENIUM_PREFERENCES_VERIFICATION_CHALLENGE: '' });
  assert.equal((await api.handle(request('/unsubscribe?ingenium_health=1'))).status, 503);
  for (const path of ['/unsubscribe', '/email-preferences']) assert.match(await (await api.handle(request(path))).text(), /Open your personalised email link/);
  assert.equal(api.calls.length, 0);
});
test('exchange uses fixed adapter with bearer auth; cookie is private, encrypted and limited to 15 minutes', async () => {
  const api = load(); const res = await api.handle(request('/email-preferences?code=' + code + '&utm_source=private'));
  assert.equal(res.status, 303); assert.equal(res.headers.get('location'), '/email-preferences');
  const cookie = res.headers.get('set-cookie');
  for (const flag of ['Secure', 'HttpOnly', 'SameSite=Lax', 'Max-Age=900', 'Path=/']) assert.ok(cookie.includes(flag));
  assert.ok(!cookie.includes(token)); assert.ok(!cookie.includes(code));
  assert.deepEqual(api.calls[0].body, { action: 'exchange', code });
  assert.equal(api.calls[0].url, `https://portal.example.test/preferences/${id}/adapter`);
  assert.equal(api.calls[0].options.headers.Authorization, 'Bearer ' + key);
  assert.equal(api.calls[0].options.cache, 'no-store'); assert.equal(api.calls[0].options.redirect, 'error');
  assert.equal(res.headers.get('referrer-policy'), 'no-referrer');
});
test('opening manage/unsubscribe routes only reads and renders portal lists, permission and masked identity safely', async () => {
  const api = load({ read: () => Response.json({ kind: 'manage', state: { ...initial, lists: [{ ...initial.lists[0], name: '<script>bad()</script>', description: 'A "quoted" description' }] } }) });
  const cookie = await exchange(api); const { html } = await formFor(api, cookie);
  assert.match(html, /Opted out/); assert.match(html, /t\*\*\*@example.test/); assert.match(html, /&lt;script&gt;/);
  assert.ok(!html.includes('<script>')); assert.ok(!html.includes(token)); assert.ok(!html.includes(key));
  assert.match(html, /name="selected"[^>]+checked/); assert.match(html, /Save preferences/); assert.match(html, /Unsubscribe from all marketing email/);
  assert.ok(!html.includes('name="enable"')); assert.ok(!html.includes('ingenium-tracker'));
  await formFor(api, cookie, '/unsubscribe');
  assert.deepEqual(api.calls.map(c => c.body.action), ['exchange', 'read', 'read']);
});
test('withdraw-only exchange honours kind, redirects to unsubscribe and cannot save or enable', async () => {
  const api = load({ exchange: () => Response.json({ session: token, kind: 'withdraw' }), read: () => Response.json({ kind: 'withdraw' }) });
  const res = await api.handle(request('/email-preferences?code=' + code));
  assert.equal(res.headers.get('location'), '/unsubscribe');
  const cookie = res.headers.get('set-cookie').split(';')[0];
  const { csrf, html } = await formFor(api, cookie, '/unsubscribe');
  assert.ok(!html.includes('Save preferences')); assert.equal(api.calls.filter(c => c.body.action === 'withdraw').length, 0);
  assert.equal((await api.handle(request('/email-preferences', { headers: { Cookie: cookie } }))).headers.get('location'), '/unsubscribe');
  for (const action of ['save', 'enable']) assert.equal((await submit(api, cookie, { action, csrf }, '/unsubscribe')).status, 400);
  const confirmed = await submit(api, cookie, { action: 'withdraw', csrf }, '/unsubscribe');
  assert.match(await confirmed.text(), /You’ve opted out/);
  assert.deepEqual(api.calls.at(-1).body, { action: 'withdraw', session: token });
});
test('saves full selected set including empty array using current revision, never enable', async () => {
  for (const selected of [[], [id, second]]) {
    const api = load(); const cookie = await exchange(api); const { csrf, revision } = await formFor(api, cookie);
    const fields = [['action', 'save'], ['csrf', csrf], ['revision', revision], ...selected.map(v => ['selected', v])];
    const res = await submit(api, cookie, fields);
    assert.equal(res.status, 200); assert.match(await res.text(), /Your preferences have been saved/);
    assert.deepEqual(api.calls.at(-1).body, { action: 'save', session: token, revision: initial.revision, selected });
  }
});
test('manage session global opt-out includes latest rendered revision on either path', async () => {
  for (const path of ['/unsubscribe', '/email-preferences']) {
    const api = load(); const cookie = await exchange(api, path); const { csrf, revision } = await formFor(api, cookie, path);
    const res = await submit(api, cookie, { action: 'withdraw', csrf, revision }, path);
    assert.equal(res.status, 200); assert.match(await res.text(), /You’ve opted out of marketing emails from Ingenium Digital Consulting/);
    assert.deepEqual(api.calls.at(-1).body, { action: 'withdraw', session: token, revision: initial.revision });
  }
});
test('CSRF checks reject missing/foreign origin, wrong token, cross-site metadata and missing revisions without mutation', async () => {
  const api = load(); const cookie = await exchange(api); const { csrf, revision } = await formFor(api, cookie);
  for (const [fields, headers] of [
    [{ action: 'save', csrf, revision }, { Origin: '' }], [{ action: 'withdraw', csrf, revision }, { Origin: 'https://evil.test' }],
    [{ action: 'save', csrf: 'wrong', revision }, {}], [{ action: 'save', csrf, revision }, { 'Sec-Fetch-Site': 'cross-site' }],
    [{ action: 'save', csrf: 'wrong', revision }, { Origin: 'null' }],
    [{ action: 'save', csrf }, {}], [{ action: 'withdraw', csrf }, {}], [{ action: 'enable', csrf, revision }, {}],
  ]) assert.ok([400, 403].includes((await submit(api, cookie, fields, '/email-preferences', headers)).status));
  assert.deepEqual(api.calls.map(c => c.body.action), ['exchange', 'read']);
});
test('native no-referrer form with null Origin still requires valid session CSRF', async () => {
  const api = load(); const cookie = await exchange(api); const { csrf, revision } = await formFor(api, cookie);
  const res = await submit(api, cookie, { action: 'save', csrf, revision }, '/email-preferences', { Origin: 'null' });
  assert.equal(res.status, 200); assert.equal(api.calls.at(-1).body.action, 'save');
  const rejected = await submit(api, cookie, { action: 'save', csrf, revision }, '/email-preferences', { Origin: 'null', 'Sec-Fetch-Site': 'cross-site' });
  assert.equal(rejected.status, 403);
});
test('stale revision reloads latest portal choices and revision for review without success', async () => {
  let reads = 0;
  const api = load({ save: () => Response.json({ error: 'conflict' }, { status: 409 }), read: () => Response.json({ kind: 'manage', state: { ...initial, revision: ++reads === 1 ? 'before' : 'latest', lists: [{ ...initial.lists[0], subscribed: false }] } }) });
  const cookie = await exchange(api); const { csrf, revision } = await formFor(api, cookie);
  const res = await submit(api, cookie, { action: 'save', csrf, revision, selected: id });
  const html = await res.text(); assert.equal(res.status, 409); assert.match(html, /Review your current preferences/);
  assert.match(html, /value="latest"/); assert.ok(!html.includes(' checked')); assert.ok(!html.includes('have been saved'));
});
test('non-200, malformed, missing saved and false receipts cannot report save or opt-out success', async () => {
  for (const action of ['save', 'withdraw']) for (const fail of [
    () => Response.json({ saved: true }, { status: 202 }), () => Response.json({ saved: false }), () => Response.json({}),
    () => new Response('invalid json'), () => Response.json({ saved: true }, { status: 500 }), () => { throw Error('private upstream details'); },
  ]) {
    const api = load({ [action]: fail }); const cookie = await exchange(api); const { csrf, revision } = await formFor(api, cookie);
    const res = await submit(api, cookie, { action, csrf, revision }); const html = await res.text();
    assert.equal(res.status, 503); assert.match(html, /Try again/); assert.ok(!html.includes('have been saved')); assert.ok(!html.includes('You’ve opted out')); assert.ok(!html.includes('private upstream details'));
  }
});
test('expired, tampered, rotated or cross-centre cookies cannot reach portal operations', async () => {
  const api = load(); const cookie = await exchange(api); api.expire();
  assert.match(await (await api.handle(request('/email-preferences', { headers: { Cookie: cookie } }))).text(), /reopen your email link/);
  assert.equal((await submit(api, cookie, { action: 'withdraw' })).status, 410);
  for (const changed of [cookie.slice(0, -8) + 'abcdefgh', cookie]) {
    const isolated = load({}, { INGENIUM_PREFERENCES_CENTRE_ID: second });
    assert.match(await (await isolated.handle(request('/email-preferences', { headers: { Cookie: changed } }))).text(), /reopen your email link/);
    assert.equal(isolated.calls.length, 0);
  }
  assert.equal(api.calls.length, 1);
});
test('expired/rejected exchange strips code and removes old session; upstream expiry explains recovery', async () => {
  for (const status of [410, 403, 503]) {
    const api = load({ exchange: () => Response.json({ error: 'no' }, { status }) });
    const res = await api.handle(request('/email-preferences?code=' + code));
    assert.equal(res.status, 303); assert.ok(!res.headers.get('location').includes(code)); assert.match(res.headers.get('set-cookie'), /Max-Age=0/);
    const next = await api.handle(request(res.headers.get('location')));
    assert.match(await next.text(), status === 410 ? /reopen your email link/ : /couldn’t open your preferences/);
  }
  const api = load({ read: () => Response.json({ error: 'expired' }, { status: 410 }) });
  const cookie = await exchange(api); const res = await api.handle(request('/email-preferences', { headers: { Cookie: cookie } }));
  assert.equal(res.status, 410); assert.match(await res.text(), /reopen your email link/);
});
test('malformed state is retryable; all personalised documents have private security headers and no scripts', async () => {
  const api = load({ read: () => Response.json({ kind: 'manage', state: { revision: 'x' } }) });
  const cookie = await exchange(api); const res = await api.handle(request('/email-preferences', { headers: { Cookie: cookie } }));
  assert.equal(res.status, 503); assert.match(res.headers.get('cache-control'), /private, no-store/);
  assert.equal(res.headers.get('referrer-policy'), 'no-referrer'); assert.match(res.headers.get('content-security-policy'), /default-src 'none'/);
  assert.match(res.headers.get('x-robots-tag'), /noindex/); assert.ok(!(await res.text()).includes('<script'));
});
