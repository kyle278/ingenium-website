import test from 'node:test';
import * as inbound from '../lib/inbound.ts';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import crypto from 'node:crypto';
import * as packages from '../lib/business-packages.ts';
const __dirname = import.meta.dirname;
function compile(file) { return ts.transpileModule(fs.readFileSync(path.join(__dirname, '..', file),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText; }
const contractModule = {exports:{}};
vm.runInNewContext(compile('lib/enquiry-contract.ts'),{exports:contractModule.exports,module:contractModule,URL});
const contract=contractModule.exports;
const starterModule = {exports:{}};
vm.runInNewContext(compile('lib/starter-website.ts'),{exports:starterModule.exports,module:starterModule,process});
const starter=starterModule.exports;
const origin='https://website.example.test';
function payload(id='11111111-1111-4111-8111-111111111111') {return {request_id:id,form_slug:'contact',fields:{name:'Test Person',first_name:'Test',last_name:'Person',email:'test@example.test',service:'connected',message:'A useful project description.',budget_range:'2000-5000',privacy_consent:'true',marketing_consent:'false',consent_version:contract.NOTICE_VERSION,consent_text_snapshot:contract.PRIVACY_NOTICE},tracking:{submission_url:origin+'/contact?token=private',utm_source:'linkedin',first_touch:{landing_url:origin+'/?email=private@example.test',utm_source:'linkedin'}}};}
function request(body=payload(), options={}) {return new Request(origin+'/api/enquiry',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...options.headers},body:typeof body==='string'?body:JSON.stringify(body)});}
function load(fetchImplementation=async()=>Response.json({ok:true,submission_id:'accepted-id'},{status:201}), clock=Date, preview=false) {
 const calls=[];const compiledModule={exports:{}};
 vm.runInNewContext(compile('app/api/enquiry/route.ts'),{module:compiledModule,exports:compiledModule.exports,process:{env:{NEXT_PUBLIC_INBOUND_PREVIEW:preview?"1":"0"}},URL,Buffer,AbortSignal,Date:clock,fetch:async(...args)=>{calls.push(args);return fetchImplementation(...args)},require(name){
  if(name==='@/lib/seo')return {PUBLIC_DISCOVERY_PATHS:['/','/industries/audiology','/case-studies/carlow-hearing-crm','/services/crm-implementation']};
  if(name==='@/lib/inbound')return inbound;
  if(name==='node:crypto')return crypto;
  if(name==='next/server')return {NextResponse:{json:(body,options)=>Response.json(body,options)}};
  if(name==='@/lib/enquiry-contract')return contract;
  if(name==='@/lib/business-packages')return packages;
  if(name==='@/lib/starter-website')return starter;
  if(name==='@/lib/portalIntegration/public')return {PORTAL_FORM_SUBMIT_ENDPOINT:'https://portal.invalid.test/forms',PORTAL_SITE_ID:'test-site'};
  throw Error('Unexpected module '+name);
 }});
 return {...compiledModule.exports,calls};
}
test('foreign/missing origin is rejected with no upstream call',async()=>{const api=load();assert.equal((await api.POST(request(payload(),{headers:{Origin:'https://other.test'}}))).status,403);assert.equal((await api.POST(request(payload(),{headers:{Origin:''}}))).status,403);assert.equal(api.calls.length,0)});
test('invalid payload and missing privacy return 422 without upstream call',async()=>{const api=load();let body=payload();body.fields.email='invalid';assert.equal((await api.POST(request(body))).status,422);body=payload();body.fields.privacy_consent='false';assert.equal((await api.POST(request(body))).status,422);assert.equal(api.calls.length,0)});
test('malformed JSON and unsupported content type fail before upstream',async()=>{const api=load();assert.equal((await api.POST(request('{'))).status,400);assert.equal((await api.POST(request(payload(),{headers:{'Content-Type':'text/plain'}}))).status,415);assert.equal(api.calls.length,0)});
test('legitimate receipt returns only accepted ID; sanitised source and request ID reach fixed Portal site',async()=>{const api=load();const response=await api.POST(request());assert.equal(response.status,201);assert.deepEqual(await response.json(),{ok:true,submission_id:'accepted-id'});const [url,options]=api.calls[0];assert.equal(url,'https://portal.invalid.test/forms');const body=JSON.parse(options.body);assert.equal(body.site_id,'test-site');assert.equal(body.metadata.website_request_id,payload().request_id);assert.equal(body.tracking.submission_url,origin+'/contact');assert.equal(body.metadata.first_touch.landing_url,origin+'/');assert.equal(body.fields.marketing_consent,'false')});

test('callback requires phone at the API and forwards separate names without inventing email', async () => {
 const api=load(); const body=payload();
 Object.assign(body.fields,{intent:'free-call',first_name:'Mary Jane',last_name:'Ó Néill Walsh',name:'Mary Jane Ó Néill Walsh',email:'',phone:''});
 assert.equal((await api.POST(request(body))).status,422); assert.equal(api.calls.length,0);
 body.fields.phone='+353 85 123 4567';
 assert.equal((await api.POST(request(body))).status,201);
 const sent=JSON.parse(api.calls[0][1].body).fields;
 assert.equal(sent.first_name,'Mary Jane'); assert.equal(sent.last_name,'Ó Néill Walsh');
 assert.equal(sent.phone,'+353 85 123 4567'); assert.equal(sent.email,'');
});
test('HTTP 202 honeypot rejection cannot become successful receipt',async()=>{const api=load(async()=>Response.json({ok:true,accepted:false},{status:202}));const response=await api.POST(request());assert.equal(response.status,502);assert.equal((await response.json()).submission_id,undefined)});
test('upstream HTTP failure, malformed receipt and network failure are not success',async()=>{for(const fn of [async()=>Response.json({error:'failed'},{status:500}),async()=>Response.json({ok:true}),async()=>{throw Error('offline')}]){const api=load(fn);const response=await api.POST(request());assert.ok([502,503].includes(response.status));assert.equal((await response.json()).submission_id,undefined)}});
test('concurrent replay uses one upstream operation; later replay keeps original receipt',async()=>{let release;const held=new Promise(resolve=>{release=resolve});const api=load(async()=>{await held;return Response.json({ok:true,submission_id:'same-id'},{status:201})});const first=api.POST(request());const second=api.POST(request());await new Promise(resolve=>setImmediate(resolve));assert.equal(api.calls.length,1);release();const [a,b]=await Promise.all([first,second]);assert.deepEqual(await a.json(),await b.json());const replay=await api.POST(request());assert.equal((await replay.json()).submission_id,'same-id');assert.equal(api.calls.length,1)});
test('same reference with changed submitted content conflicts without new upstream write',async()=>{const api=load();await api.POST(request());const edited=payload();edited.fields.message='An entirely different project.';const response=await api.POST(request(edited));assert.equal(response.status,409);assert.equal(api.calls.length,1)});
test('honeypot and oversize body rejected before upstream write',async()=>{const api=load();const bot=payload();bot.fields.website_fax='trap';assert.equal((await api.POST(request(bot))).status,422);assert.equal((await api.POST(request('x'.repeat(64001)))).status,413);assert.equal(api.calls.length,0)});
test('actual private brief field contract is accepted without contact service/budget fields',async()=>{const api=load();const body={request_id:payload().request_id,form_slug:'website-project-brief',fields:{name:'Test Person',first_name:'Test',last_name:'Person',first_name:'Test',last_name:'Person',email:'test@example.test',phone:'',company:'Test Ltd',website_url:'',business_summary:'A small local service business.',target_audience:'Local customers',current_website_status:'No website yet',primary_goal:'Generate enquiries',required_pages:'Home, services, contact',requested_features:'Contact form, gallery',feature_count:'2',pages_summary:'Home, services, contact',project_type:'website_build',timeline:'Within 3 months',brand_assets_status:'Ready',copy_support_needed:'Yes',inspiration_sites:'',extra_notes:'',privacy_consent:'true',marketing_consent:'false',accuracy_confirmation:'true',consent_version:'2026-05-07',consent_text_snapshot:'Existing private brief notice',consent_captured_at:'2026-09-26T12:00:00Z'}};assert.equal((await api.POST(request(body))).status,201);body.fields.consent_captured_at='2026-09-26T12:01:00Z';assert.equal((await api.POST(request(body))).status,201);assert.equal(api.calls.length,1);const invalid={...body,request_id:'22222222-2222-4222-8222-222222222222',fields:{...body.fields,accuracy_confirmation:'false'}};assert.equal((await api.POST(request(invalid))).status,422)});
test('starter lead route and tracker label are computed on the server and returned',async()=>{const api=load();const body={request_id:payload().request_id,form_slug:'starter-website',fields:{privacy_consent:'true',consent_version:contract.NOTICE_VERSION,consent_text_snapshot:contract.PRIVACY_NOTICE,name:'Mary Walsh',first_name:'Mary',last_name:'Walsh',email:'mary@walsh.ie',phone:'',team_size:'More than 25',business_type:'Retail',main_need:"I don't have a website yet",details:'',marketing_consent:'false',fill_ms:'9000',lead_route:'good-fit'}};const response=await api.POST(request(body));assert.equal(response.status,201);assert.equal((await response.json()).lead_route,'bigger-needs');const sent=JSON.parse(api.calls[0][1].body);assert.equal(sent.fields.lead_route,'bigger-needs');assert.equal(sent.fields.lead_label,'Main package')});
test('starter submissions under 3 seconds are rejected before upstream',async()=>{const api=load();const body={request_id:payload().request_id,form_slug:'starter-website',fields:{privacy_consent:'true',consent_version:contract.NOTICE_VERSION,consent_text_snapshot:contract.PRIVACY_NOTICE,name:'Mary Walsh',first_name:'Mary',last_name:'Walsh',email:'mary@walsh.ie',marketing_consent:'false',fill_ms:'800'}};assert.equal((await api.POST(request(body))).status,422);assert.equal(api.calls.length,0)});


test('server ignores forged promotion prices and records eligibility using receipt time', async () => {
 const deadline=Date.parse(packages.STARTER_PROMOTION.endsAt);
 for (const [at,expected,eligible] of [[deadline-1,495,true],[deadline,795,false]]) {
  const Clock=class extends Date { static now(){return at;} };
  const api=load(undefined,Clock);
  const body=payload();
  Object.assign(body.fields,{service:'website',package_id:'starter-website',package_setup_eur:'1',package_monthly_eur:'0',starter_promotion_eligible:'true',package_requested_at:'2020-01-01'});
  assert.equal((await api.POST(request(body))).status,201);
  const sent=JSON.parse(api.calls[0][1].body);
  assert.equal(sent.fields.package_setup_eur,String(expected));
  assert.equal(sent.fields.package_monthly_eur,'50');
  assert.equal(sent.fields.starter_promotion_eligible,String(eligible));
  assert.equal(sent.metadata.package_quote.requested_at,new Date(at).toISOString());
  assert.equal(sent.metadata.package_quote.vat_charged,false);
 }
});

test('a mismatched package cannot smuggle monetary or promotion claims upstream', async () => {
 const api=load();
 const body=payload();
 Object.assign(body.fields,{service:'crm',package_id:'starter-website',package_setup_eur:'1',starter_promotion_eligible:'true'});
 assert.equal((await api.POST(request(body))).status,201);
 const sent=JSON.parse(api.calls[0][1].body);
 assert.equal(sent.metadata.package_quote,undefined);
 assert.equal(sent.fields.package_setup_eur,undefined);
 assert.equal(sent.fields.starter_promotion_eligible,undefined);
});

test('consulting callback forwards the discussion, investment and source without a package quote', async () => {
  const api = load();
  const body = payload();
  Object.assign(body.fields, {
    intent: 'free-call', service: 'not-sure', phone: '+353 85 123 4567',
    message: 'Free 15-minute call request. Discuss: Discovery & process improvement.',
    budget_range: '10000-plus'
  });
  const result = await api.POST(request(body));
  assert.equal(result.status, 201);
  const sent = JSON.parse(api.calls[0][1].body);
  assert.equal(sent.fields.message, body.fields.message);
  assert.equal(sent.fields.budget_range, '10000-plus');
  assert.equal(sent.metadata.first_touch.utm_source, 'linkedin');
  assert.equal(sent.metadata.package_quote, undefined);
  assert.equal((await result.json()).submission_id, 'accepted-id');
});

test('a one-time guide request needs email and privacy but no phone or marketing subscription', async () => {
  const api = load();
  const body = payload();
  Object.assign(body.fields, {
    service: 'not-sure', budget_range: '',
    message: 'First Shift Check. Please email me the contract mobilisation decision brief and meeting checklist once. No callback requested.'
  });
  assert.equal((await api.POST(request(body))).status, 201);
  const sent = JSON.parse(api.calls[0][1].body);
  assert.equal(sent.form_slug, 'contact');
  assert.equal(sent.fields.marketing_consent, 'false');
  assert.equal(sent.fields.message, body.fields.message);
  assert.equal(sent.fields.phone, undefined);
  assert.equal(sent.metadata.package_quote, undefined);
});

test('preview returns a repeatable receipt without contact details or a portal call',async()=>{
 const api=load(undefined,Date,true), body=payload();
 const a=await (await api.POST(request(body))).json();
 assert.equal(a.preview,true);
 assert.equal(a.item.source,'linkedin');
 assert.doesNotMatch(JSON.stringify(a),/Test Person|example.test|useful project/);
 assert.deepEqual(await (await api.POST(request(body))).json(),a);
 assert.equal(api.calls.length,0);
});
test('guide permission is separate from newsletter permission and cannot override routing',async()=>{
 const api=load(), body=payload();
 Object.assign(body.fields,{intent:'first-shift-guide',marketing_consent:'true',marketing_consent_text:inbound.seriesNotice,inbound_score:'100',inbound_route:'consulting'});
 assert.equal((await api.POST(request(body))).status,201);
 const f=JSON.parse(api.calls[0][1].body).fields;
 assert.equal(f.inbound_score,'0');
 assert.equal(f.inbound_route,'guide');
 assert.equal(f.inbound_sequence,'first-shift-2');
 assert.equal(f.marketing_consent,'false');
 assert.equal(f.inbound_lesson_consent,'true');
});

test('the CRM receives bounded public paths and the chosen industry, excluding answers and forged inbound fields',async()=>{
 const api=load(), input=payload();
 Object.assign(input.fields,{intent:'free-call',phone:'+35315123456',discussion_type:'crm',industry_focus:'audiology',inbound_score:'100',inbound_pages:'forged'});
 Object.assign(input.tracking,{visitor_id:crypto.randomUUID(),session_id:crypto.randomUUID(),
   first_touch:{channel:'Search referral',landing_url:origin+'/industries/audiology?x=secret'},
   latest_touch:{utm_source:'linkedin',utm_campaign:'clinic',landing_url:origin+'/case-studies/carlow-hearing-crm'},
   journey:{pages:['/industries/audiology','/industries/audiology','/internal/private','/services/crm-implementation?hidden=secret'],checks:['/industries/audiology','/services/crm-implementation'],answers:['secret']}});
 const result=await api.POST(request(input));
 assert.equal(result.status,201);
 const sent=JSON.parse(api.calls[0][1].body);
 assert.equal(sent.fields.inbound_industry,'audiology');
 assert.equal(sent.fields.inbound_source,'Search referral');
 assert.equal(sent.fields.inbound_latest,'linkedin');
 assert.equal(sent.fields.inbound_pages,'/industries/audiology');
 assert.equal(sent.fields.inbound_completed_checks,'/industries/audiology');
 assert.notEqual(sent.fields.inbound_score,'100');
 assert.ok(!JSON.stringify(sent).includes('secret'));
});
