// The same rules run on the trusted form route and in the local pipeline rehearsal.
export const seriesNotice = "Email me two further First Shift lessons about handovers and CRM decisions over the next 12 days. I can unsubscribe at any time.";
export const sources = ["LinkedIn", "Search", "Industry partner", "Referral", "Existing client", "Other"];
export const horizons = ["Within 30 days", "Within 90 days", "Later", "Exploring"];
export const routes = ["consulting","discovery","workshop","guide","package","general"] as const;
export type Route = typeof routes[number];
type Fields = Record<string,string>;
export type Plan = {
  route: Route; score: number; source: string; reported: string; latest: string; campaign: string;
  industry: string; firstCampaign: string; landing: string; latestLanding: string;
  pages: string[]; checks: string[];
  priority: string; reasons: string[]; topic: string; task: string; due: string; series: boolean;
};
export const day = 86400000;
export function localDay(ms:number) {
  return new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Dublin",year:"numeric",month:"2-digit",day:"2-digit"}).format(ms);
}
export function plusDays(date:string,n:number) {
  return new Date(Date.parse(date+"T12:00Z")+day*n).toISOString().slice(0,10);
}
export function businessDay(date:string,n:number) {
  while(n>0 || [0,6].includes(new Date(date).getUTCDay())) {
    date=plusDays(date,1);
    if(![0,6].includes(new Date(date).getUTCDay())) n--;
  }
  return date;
}

export function qualify(f:Fields,first:Fields,latest:Fields,now:number,
  journey:{pages:string[];checks:string[]}={pages:[],checks:[]}):Plan {
  const guide=f.intent==="first-shift-guide";
  const call=f.intent==="free-call";
  const workshop=call && f.discussion_type==="workshop";
  const consulting=call && ["consulting","crm"].includes(f.discussion_type);
  const reported=sources.includes(f.heard_from)?f.heard_from:"";
  let score=0;
  const reasons:string[]=[];
  function add(points:number,reason:string){score+=points;reasons.push("+"+points+" "+reason);}
  if(call) add(20,"Callback requested");
  if(consulting) add(20,"Consulting topic");
  if(call && f.company?.trim()) add(10,"Company provided");
  if(call && f.notes?.trim().length>=20) add(10,"Project description");
  if(call && horizons.slice(0,2).includes(f.decision_window)) add(15,"Decision within 90 days");
  if(call && ["5000-10000","10000-plus"].includes(f.budget_range)) add(25,"Budget of €5,000 or more");
  else if(call && f.budget_range==="2000-5000") add(10,"Indicative budget of €2,000–€5,000");
  const route:Route=guide?"guide":f.package_id?"package":workshop?"workshop":consulting?(score>=65?"consulting":"discovery"):"general";
  const task={
    guide:"Send the requested decision brief",workshop:"Confirm host, audience and date",
    package:"Review package fit",consulting:"Confirm sponsor, scope and decision date",
    discovery:"Clarify the workflow and project fit", general:"Review and respond to the enquiry"
  }[route];
  const industry=call && !f.package_id && ["audiology","specialist-retail"].includes(f.industry_focus) ? f.industry_focus : "";
  const source=first.utm_source || first.channel || (first.landing_url ? "Unattributed" : latest.utm_source) || "Unattributed";
  const lastSource=latest.utm_source || latest.channel || (latest.landing_url ? "Unattributed" : source);
  return {route,score,source,reported,latest:lastSource,campaign:latest.utm_campaign||"",
    firstCampaign:first.utm_campaign||"",industry,landing:first.page||"",latestLanding:latest.page||"",
    pages:journey.pages,checks:journey.checks,
    topic:industry==="audiology"?"Audiology CRM and recalls":industry==="specialist-retail"?"Specialist retail EPOS and ecommerce":route==="package"?"Standard package":guide?"First Shift Check":workshop?"Workshop":f.discussion_type==="crm"?"CRM implementation":consulting?"Consulting":"General enquiry",
    priority:route==="consulting"?"Priority":guide?"Resource":"Standard",reasons,task,
    due:businessDay(localDay(now),route==="consulting" || guide ? 0 : 1),
    series:guide && !!f.email?.trim() && f.marketing_consent==="true" && f.marketing_consent_text===seriesNotice && f.privacy_consent==="true"};
}

export function portalFields(plan:Plan) {
  return {
    inbound_version:"consulting-v1", inbound_route:plan.route, inbound_score:String(plan.score),
    inbound_priority:plan.priority, inbound_reasons:plan.reasons.join(" · "), inbound_task:plan.task,
    inbound_due:plan.due, inbound_source:plan.source, inbound_latest:plan.latest,
    inbound_reported:plan.reported, inbound_campaign:plan.campaign, inbound_topic:plan.topic,
    inbound_industry:plan.industry, inbound_first_campaign:plan.firstCampaign,
    inbound_landing:plan.landing, inbound_latest_landing:plan.latestLanding,
    inbound_pages:plan.pages.join(" | "), inbound_completed_checks:plan.checks.join(" | "),
    inbound_opportunity:plan.route==="consulting"?"review":"none",
    inbound_sequence:plan.series?"first-shift-2":plan.route==="guide"?"guide-only":"none"
  };
}
export const letters = [
  {offset:0,subject:"Your First Shift meeting guide",body:"Bring sales and operations together. Move a dummy shift from 8am to 6am and ask who checks entry, who contacts the supervisor and who can stop the job. The decision brief includes the meeting checklist.",path:"/contract-mobilisation/decision#meeting"},
  {offset:4,subject:"When both teams agree and the job still comes back",body:"Both teams can agree a site has no owner. Give the receiving team a way to return a job with one reason, a named owner and a deadline. Test the rule on your next five starts.",path:"/contract-mobilisation/decision"},
  {offset:12,subject:"Would your current CRM pass the deputy test?",body:"Change a confirmed visit in a dummy record. Can the deputy see the new time, who confirmed it and who needs to call? If the update never arrives, trace that handover before replacing software.",path:"/services/crm-implementation"}
] as const;
export type MailState = { optedIn:boolean; withdrawn:boolean; replied:boolean; booked:boolean; bounced:boolean };
export function canDeliver(index:number, state:MailState) {
  return index>=0 && index<letters.length && !state.bounced && !state.withdrawn && !state.replied && !state.booked && (index===0 || state.optedIn);
}
export type Stage = "review"|"opportunity"|"qualified"|"proposal"|"won"|"closed";
export type Item = Plan & {id:string; received:string; stage:Stage; value:number; completed:number; stopped:boolean};
export function openItem(plan:Plan,id:string,received:string):Item {
  return {...plan,id,received,stage:plan.route==="consulting"?"opportunity":"review",value:0,completed:0,stopped:false};
}
export function advance(row:Item,today:string,value:number):Item {
  if(row.stage==="won" || row.stage==="closed") return row;
  if(row.route==="guide"){
    if(row.due>today || !canDeliver(row.completed,{optedIn:row.series,withdrawn:row.stopped,replied:false,booked:false,bounced:false})) return row;
    const completed=row.completed+1;
    const next=row.series ? letters[completed] : undefined;
    return {...row,completed,stage:next?"review":"closed",task:next?.subject||"Fulfilled",due:next?plusDays(today,next.offset-letters[completed-1].offset):today};
  }
  if(!["consulting","discovery"].includes(row.route)) return {...row,stage:"closed",task:"Handled"};
  if(row.stage==="review") return {...row,stage:"opportunity",task:"Confirm sponsor, scope and decision date",due:businessDay(today,1)};
  if(row.stage==="opportunity") return {...row,stage:"qualified",task:"Prepare written scope and fees",due:businessDay(today,2)};
  if(!Number.isFinite(value)||value<=0) return row;
  if(row.stage==="qualified") return {...row,stage:"proposal",task:"Review proposal with sponsor",due:businessDay(today,3),value};
  return {...row,stage:"won",task:"Signed",value};
}

export const dimensions = {
  source: "First source", latest: "Latest source", reported: "Reported source",
  firstCampaign: "First campaign", campaign: "Latest campaign", industry: "Requested industry",
  landing: "First landing page", pages: "Pages viewed", checks: "Checks completed",
} as const;
export type Dimension = keyof typeof dimensions;
export function attributionReport(rows:Item[], dimension:Dimension) {
  const groups = new Map<string,{name:string;requests:number;qualified:number;won:number;signed:number}>();
  for (const row of rows) {
    const value = row[dimension];
    const keys = Array.isArray(value) ? [...new Set(value)] : [value || "Unspecified"];
    for (const name of keys) {
      const group = groups.get(name) ?? {name,requests:0,qualified:0,won:0,signed:0};
      group.requests++;
      if (["qualified","proposal","won"].includes(row.stage)) group.qualified++;
      if (row.stage==="won") { group.won++; group.signed+=row.value; }
      groups.set(name,group);
    }
  }
  return [...groups.values()].sort((a,b)=>b.signed-a.signed || b.requests-a.requests || a.name.localeCompare(b.name));
}
