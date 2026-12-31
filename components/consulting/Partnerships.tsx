import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Minus } from "lucide-react";
import styles from "./Partnerships.module.css";

const extraRate = "€140";
const standaloneRate = "€175";

const plans = [
  { id: "consulting", name: "Consulting", price: "€2,500", hours: 25, meeting: "Fortnightly", response: "1 business day",
    audience: "You want us to make the changes. We plan the work with you, build it in your systems and train your team.",
    example: "We build a follow-up workflow, test it with your team and create a dashboard showing which enquiries still need a reply." },
  { id: "advisory", name: "Advisory", price: "€1,500", hours: 12, meeting: "Monthly", response: "2 business days",
    audience: "Your team can implement changes. We help you decide what to fix first and make minor CRM adjustments.",
    example: "We identify enquiries that went unanswered, recommend who should follow up and adjust an existing CRM reminder." },
] as const;

const shared = [
  "CRM health checks and data quality reviews",
  "Automation checks and process reviews",
  "Management reporting and recommendations",
  "Software advice and troubleshooting",
  "Minor CRM configuration changes",
  "Quarterly technology roadmap",
];
const delivery = [
  "Ongoing CRM administration and development",
  "New automations and workflow implementation",
  "Custom reports and dashboards",
  "Data cleansing and optimisation",
  "Maintenance of existing integrations",
  "Staff training and onboarding",
  "Coordination with technology suppliers",
];

export default function Partnerships() {
  return <section className={styles.wrap} aria-label="Monthly partnerships" id="partnerships">
    <div className={styles.plans}>
      {plans.map((plan, i) => <article key={plan.id} className={styles.plan}>
        <div className={styles.kicker}>{i === 0 ? "Flagship · Hands-on delivery" : "Advice for your in-house team"}</div>
        <h2>{plan.name} Partnership</h2>
        <div className={styles.price}><strong>{plan.price}</strong> / month</div>
        <p>{plan.audience}</p>
        <ul>{[plan.hours + " hours per month", plan.meeting + " management meetings", "First response within " + plan.response].map(text =>
          <li key={text}><Check size={17} aria-hidden />{text}</li>)}</ul>
        <Link className={styles.cta} href={"/book-a-call?focus=" + plan.id + "-partnership"}>Discuss {plan.name} <ArrowUpRight size={18} aria-hidden /></Link>
      </article>)}
    </div>
    <a className={styles.jump} href="#compare-partnerships">Compare everything included <ArrowDown size={16} aria-hidden /></a>
    <div className={styles.compare} id="compare-partnerships">
      <h2>What’s included?</h2>
      <p>Consulting includes all Advisory services. We agree priorities each month and work within your hours.</p>
      <table aria-label="Compare monthly consulting and advisory services">
        <thead><tr><th scope="col">Monthly plan</th>{plans.map(plan=><th key={plan.id} scope="col">{plan.name}<span>{plan.price}</span></th>)}</tr></thead>
        <tbody>
          {(["hours", "meeting", "response"] as const).map((field, i)=><tr key={field}>
            <th scope="row">{["Hours per month","Management meetings","First response"][i]}</th>
            {plans.map(plan=><td key={plan.id}>{plan[field]}</td>)}
          </tr>)}
          <tr>
            <th scope="row">Additional hours</th>
            {plans.map(plan => <td key={plan.id}>{extraRate}/hour</td>)}
          </tr>
          {[...shared,...delivery].map((feature,i)=><tr key={feature}><th scope="row">{feature}</th>
            {plans.map((plan,j)=>{const included = !j || i < shared.length;
              const Icon = included ? Check : Minus;
              return <td key={plan.id}><Icon size={20} aria-hidden className={included ? styles.yes : styles.no}/><span className="sr-only">{included ? "Included" : "Outside scope"}</span></td>;
            })}
          </tr>)}
        </tbody>
      </table>
      <p style={{ marginTop: "1rem" }}>Both partnerships include a reduced rate of {extraRate} per extra hour, with your approval in advance. Standalone consultancy without a retainer costs {standaloneRate} per hour.</p>
    </div>
    <section className={styles.month}>
      <h2>What you receive each month</h2>
      <p>We review performance with you and share a systems report, a record of completed work, a prioritised list of improvements and a plan for next month.</p>
      <h3>For example, what if enquiries go unanswered?</h3>
      <div>{plans.map(plan=><p key={plan.id}><strong>{plan.name}</strong>{plan.example}</p>)}</div>
    </section>
    <details className={styles.terms}><summary>Hours, billing and exclusions</summary>
      <p>Start with three months, paid monthly in advance. After that, either party can end the partnership with 30 days’ notice.</p>
      <p>Meetings, preparation, administration, reporting, support and delivery all count towards your hours. Unused hours expire each month. We ask for your approval before working beyond your allowance at {extraRate} per hour.</p>
      <p>Support runs during business hours. Response times cover our first reply. We agree a resolution schedule once we understand the issue. Emergency cover outside business hours and unlimited revisions are excluded.</p>
      <p>We quote major implementations separately. Software subscriptions and third-party fees are additional.</p>
    </details>
  </section>;
}
