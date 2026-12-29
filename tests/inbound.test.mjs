import {test} from 'node:test';
import assert from 'node:assert/strict';
import {advance,canDeliver,localDay,openItem,qualify,seriesNotice} from '../lib/inbound.ts';
const now=Date.parse('2026-07-03T14:00Z');
const today=localDay(now);
const call={intent:'free-call',discussion_type:'crm',company:'Test',decision_window:'Within 90 days'};
const guide={intent:'first-shift-guide',email:'guide@example.test',marketing_consent:'true',marketing_consent_text:seriesNotice,privacy_consent:'true'};
const plan=f=>qualify(f,{utm_source:'partner'},{utm_source:'search'},now);
test('65 opens an unqualified opportunity with separate attribution and a same-day task',()=>{
 const p=plan({...call,heard_from:'Referral'});
 assert.deepEqual([p.score,p.source,p.latest,p.reported,p.due],[65,'partner','search','Referral',today]);
 const row=openItem(p,'1',today);
 assert.equal(row.stage,'opportunity');
 const qualified=advance(row,today,0);
 assert.equal(qualified.due,'2026-07-07');
 assert.equal(advance(qualified,today,-1),qualified);
 const won=advance(advance(qualified,today,2500),today,3000);
 assert.equal(won.stage,'won');
 assert.equal(advance(won,today,5000).value,3000);
});
test('other routes and early discovery never create opportunities automatically',()=>{
 for(const [fields,route] of [[{company:''},'discovery'],[{package_id:'crm'},'package'],[{discussion_type:'workshop'},'workshop'],[{discussion_type:'general'},'general']]){
 const p=plan({...call,...fields});
 assert.equal(p.route,route);
 assert.equal(p.due,'2026-07-06');
 assert.equal(openItem(p,'2',today).stage,'review');
 }
 assert.equal(localDay(Date.parse('2026-07-03T23:10Z')),'2026-07-04');
});
test('guide only closes after one delivery and specific opt-in allows two timed lessons',()=>{
 for(const change of [{marketing_consent:'false'},{marketing_consent_text:'newsletter'},{email:''},{privacy_consent:'false'}]){
 assert.equal(advance(openItem(plan({...guide,...change}),'3',today),today,0).stage,'closed');
 }
 const first=advance(openItem(plan(guide),'4',today),today,0);
 assert.equal(first.due,'2026-07-07');
 assert.equal(advance(first,today,0),first);
 const second=advance(first,first.due,0);
 assert.equal(second.due,'2026-07-15');
 assert.equal(advance(second,second.due,0).stage,'closed');
 for(const flag of ['withdrawn','replied','booked','bounced']) assert.equal(canDeliver(1,{optedIn:true,[flag]:true}),false);
});
