import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import crypto from 'node:crypto';
import { sanitizeTracking } from '../lib/enquiry-contract.ts';
function storage() { const values = new Map(); return { getItem: k => values.get(k) ?? null, setItem: (k,v) => values.set(k,v), removeItem: k => values.delete(k), values }; }
function browser(referrer='https://example.test/private/path?token=secret') {
 const localStorage=storage(),sessionStorage=storage(),calls=[],window={};
 const location={href:'https://www.ingeniumconsulting.net/starter-website?utm_source=facebook&utm_campaign=launch&email=private@example.test',pathname:'/starter-website'};
 const mod={exports:{}};
 const code=ts.transpileModule(fs.readFileSync('lib/enquiry-client.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 vm.runInNewContext(code,{process:{env:{}},module:mod,exports:mod.exports,localStorage,sessionStorage,window,location,document:{referrer},crypto,URL,Date,AbortSignal,fetch:async (...args)=>{calls.push(args);return {ok:true};},require(name){if(name==='./enquiry-contract')return {acceptedReceipt:()=>true};if(name==='./portalIntegration/public')return {PORTAL_SITE_ID:'site',PORTAL_TRACKING_ENDPOINT:'https://portal.test/events'};throw Error(name);}});
 return {...mod.exports,localStorage,sessionStorage,calls,window,location};
}
test('pending and rejected analytics create no identities or events and do not send campaign data',()=>{
 for(const choice of [null,'rejected']) {const b=browser();if(choice)b.localStorage.setItem(b.CONSENT_KEY,choice);b.trackPortalEvent('starter_form_open');b.recordAcceptedLead('receipt','starter-website');assert.equal(b.calls.length,0);assert.equal(b.sessionStorage.values.size,0);assert.deepEqual(Object.keys(b.enquiryTracking()).sort(),['source_url','submission_url']);}
});
test('consented campaign events and form attribution share canonical IDs and strip private query data',async()=>{
 const b=browser();b.localStorage.setItem(b.CONSENT_KEY,'accepted');b.trackPortalEvent('starter_cta_click',{cta_position:'hero',email:'private@example.test'});
 await new Promise(resolve=>setImmediate(resolve));
 const event=JSON.parse(b.calls[0][1].body);assert.equal(event.site_id,'site');assert.equal(event.events[0].event_type,'starter_cta_click');assert.equal(event.events[0].properties.utm_source,'facebook');assert.equal(event.events[0].properties.email,undefined);assert.equal(event.events[0].page_url,'https://www.ingeniumconsulting.net/starter-website');assert.equal(event.events[0].referrer,'https://example.test/');
 b.location.href='https://www.ingeniumconsulting.net/contact';b.location.pathname='/contact';const tracking=b.enquiryTracking();assert.equal(tracking.utm_campaign,'launch');assert.equal(tracking.visitor_id,event.visitor_id);assert.equal(tracking.session_id,event.session_id);assert.equal(sanitizeTracking(tracking).visitor_id,event.visitor_id);
});
test('withdrawal clears attribution and identities and prevents further events; accepted receipt deduplicates',async()=>{
 const b=browser();b.localStorage.setItem(b.CONSENT_KEY,'accepted');b.recordAcceptedLead('receipt','starter-website');b.recordAcceptedLead('receipt','starter-website');await new Promise(resolve=>setImmediate(resolve));assert.equal(b.calls.length,1);b.localStorage.setItem(b.CONSENT_KEY,'rejected');b.clearAttribution();b.trackPortalEvent('starter_form_open');assert.equal(b.calls.length,1);assert.equal(b.localStorage.getItem('ingenium-portal-visitor-v1'),null);assert.equal(b.sessionStorage.getItem('ingenium-portal-session-v1'),null);assert.equal(b.enquiryTracking().utm_campaign,undefined);
});
test('withdrawal drops events still waiting in the delivery queue',async()=>{const b=browser();b.localStorage.setItem(b.CONSENT_KEY,'accepted');b.trackPortalEvent('page_view');b.localStorage.setItem(b.CONSENT_KEY,'rejected');b.clearAttribution();await new Promise(resolve=>setImmediate(resolve));assert.equal(b.calls.length,0);});

test('a consented visit preserves the first referrer, latest campaign and completed check without its answers',()=>{
 const b=browser('https://www.google.ie/search?q=private');
 b.localStorage.setItem(b.CONSENT_KEY,'accepted');
 const visit=path=>{b.location.href='https://www.ingeniumconsulting.net'+path;b.location.pathname=new URL(b.location.href).pathname;};
 visit('/industries/audiology?note=private');
 b.captureAttribution(true);b.captureAttribution(true);
 visit('/case-studies/carlow-hearing-crm?utm_source=partner&utm_campaign=clinic');
 b.captureAttribution();
 visit('/book-a-call?focus=audiology');
 const summary=JSON.parse(JSON.stringify(b.enquiryTracking()));
 assert.equal(summary.first_touch.channel,'Search referral');
 assert.equal(summary.latest_touch.utm_campaign,'clinic');
 assert.deepEqual(summary.journey,{pages:['/industries/audiology','/case-studies/carlow-hearing-crm'],checks:['/industries/audiology']});
 assert.ok(!JSON.stringify(summary).includes('private'));
 b.sessionStorage.removeItem('ingenium-portal-session-v1');
 assert.equal(b.enquiryTracking().journey.pages.length,0);
 b.clearAttribution();
 assert.equal(b.sessionStorage.getItem('ingenium-attribution-v1'),null);
});
test('unconsented completion stores nothing and private routes are excluded',()=>{
 const b=browser();
 b.location.href='https://www.ingeniumconsulting.net/industries/audiology';
 b.captureAttribution(true);
 assert.equal(b.sessionStorage.values.size,0);
 b.localStorage.setItem(b.CONSENT_KEY,'accepted');
 b.location.href='https://www.ingeniumconsulting.net/internal/private';
 assert.equal(b.enquiryTracking().journey,undefined);
});
