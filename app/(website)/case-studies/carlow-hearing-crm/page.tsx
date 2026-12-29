import Link from "next/link";
import { CarlowStats, projectCall, projectPath } from "@/components/consulting/CarlowProject";
import CarlowJourney from "@/components/consulting/CarlowJourney";
import styles from "@/components/consulting/carlow.module.css";
import { buildMetadata, pageSeo } from "@/lib/seo";
import RouteStructuredData from "../../components/RouteStructuredData";

export const metadata=buildMetadata(pageSeo[projectPath]);

const workflows = [
  ["01 · Confirm a new appointment", "When staff create an appointment, the workflow checks that it is still scheduled or confirmed. It looks first for the booking contact chosen by reception, then for a single associated booking contact. If neither exists, it checks the client’s own numbers. A missing number on an explicitly selected contact or multiple possible contacts stops the send rather than guessing. Separate wording distinguishes a visit you booked for yourself from one you arranged for someone else."],
  ["02 · Remind the right person the day before", "Each morning the CRM checks the next calendar day in Irish local time. That keeps the reminder tied to the appointment date across clock changes. The workflow rechecks the appointment status and recipient. A cancelled booking should drop out, and a missed run does not trigger a backlog of late reminders."],
  ["03 · Send a New Year greeting", "The January schedule checks whether the client is active and contactable and has a current, dated SMS permission. A yearly check prevents a repeat greeting in the same year. This is separate from the operational messages attached to a booking."],
  ["04 · Invite a client back after a year", "The recall date comes from the most recent completed visit across services. A cancelled appointment does not start the clock. Twelve calendar months later, the CRM checks for a future scheduled or confirmed visit and verifies permission before preparing an invitation. The workflow targets the due date without sending a backlog of historical recalls."],
  ["05 · Follow up once, only if still relevant", "The one-month interval starts when the SMS provider accepts the recall. Before a follow-up, the CRM checks for an existing follow-up, a new completed visit or a future booking. Any of those stops the prompt. Provider acceptance records a processing event and does not establish that the person read or received the text."],
  ["06 · Review PRSI-related contact in January", "The clinic’s workflow uses a recorded eligibility flag and a dedicated last grant-use date. It checks the first January after four full years have elapsed, together with current SMS permission. A purchase date cannot substitute for a missing grant-use date. Sending a reminder leaves the grant date unchanged. The reminder prompts a review with the clinic and makes no decision about entitlement."],
];

const questions = [
  ["Can an audiology CRM replace our practice management software?", "Start by listing what each system owns. At Carlow Hearing our scope covered client administration, appointments, reception and messaging. If you also need clinical notes, audiograms, device programming or hearing aid stock control, check those requirements separately. Ask the supplier to demonstrate how a change of appointment reaches every system that uses it."],
  ["Can a relative receive a booking reminder without getting future recall texts?", "Yes, when the appointment has its own booking contact and later messages have independent rules. In this implementation, reception can select the relative for booking messages. Annual recall checks the client’s own record, permission and future visits. A relative’s number on one booking does not enrol them in the recall list."],
  ["How do we move an existing client list without creating duplicates?", "Start with a small test file. Include a shared phone number, a missing mobile and two people with similar names. Keep a reference to each source row, review uncertain matches with reception and compare the results with the original list. Before moving the diary, check how the system identifies an existing client."],
  ["Can we book a hearing aid fitting and a review in one slot?", "The Carlow Hearing booking screen lets staff combine services and check the total time and price. The message rules select one confirmation for the appointment. Ask to see what happens if one service has no default duration or if the longer slot overlaps a staff absence."],
  ["What happens if a client cancels or changes their appointment?", "The reminder checks the current booking status and the appointment date. A cancellation removes the visit from the scheduled reminder list. A client who cancels has not completed a visit, so that cancellation cannot reset the annual recall date."],
  ["How should a hearing clinic measure whether reminders work?", "Compare equivalent periods before and after the change. Track missed visits as a share of appointments due, record timely cancellations separately and count bookings made after a recall. Check a sample for duplicate messages and wrong recipients. An SMS accepted by a provider is only one step in that process."],
  ["What determines the cost of an audiology CRM implementation?", "Price the work in stages. Count the sources to migrate, staff calendars, service types and message rules. Then identify which records need manual review and who will test the exceptions. Ask for setup, training, ongoing licences and SMS charges separately so the first-year cost is clear."],
];

export default function Page() {
  return <article className={`consult-page ${styles.study}`}>
    <RouteStructuredData pathname={projectPath} />
    <header className="consult-hero">
      <div>
        <Link href="/results#carlow-hearing" className="consult-link">← Our work</Link>
        <p className="consult-label">Carlow Hearing · CRM implementation</p>
        <h1>Audiology CRM for Carlow Hearing</h1>
        <p className="consult-lead">Who gets the text when a daughter books a hearing assessment for her father? We configured Glyde for an independent hearing clinic in Carlow, Ireland, so reception could manage appointments, SMS reminders and annual recalls while keeping each person’s contact details separate.</p>
        <CarlowStats />
        <div className="consult-actions"><a className="consult-button" href="#workflows">Explore six workflows</a><a className="consult-link" href="#verification">How we tested them ↓</a></div>
      </div>
      <CarlowJourney />
    </header>
    <nav aria-label="Case study sections" className="consult-actions">
      <a className="consult-link" href="#migration">Moving from Excel</a>
      <a className="consult-link" href="#diary">Reception and scheduling</a>
      <a className="consult-link" href="#questions">Questions for clinics</a>
    </nav>
    <section className="consult-section consult-split" id="migration">
      <div><p className="consult-label">The starting point</p><h2>Moving a hearing clinic from Excel and Google Calendar</h2></div>
      <div>
        <p>Carlow Hearing kept its client list in Excel and upcoming visits in Google Calendar. Those sources answered different questions. A row in the spreadsheet could tell reception who a client was. A number in a calendar entry might belong to the relative who arranged the appointment.</p>
        <p>We ran a test import and gave the clinic a review sheet. Each query described the issue and linked back to the original row. Staff could check the source, record a correction and flag anything that needed a conversation. We also covered Irish mobile formatting during training. A number can have the correct format and still belong to the wrong person.</p>
        <p>We imported the client list into the CRM and reviewed the upcoming diary separately. That distinction mattered when we looked at the first three weeks of bookings.</p>
      </div>
    </section>
    <section className="consult-section consult-method">
      <div><p className="consult-label">Calendar migration</p><h2>Why we left 22 bookings out of the bulk import</h2>
      <p>Across 22 appointments we found three kinds of ambiguity. We advised reception to enter the nearest dates first, search for the client before creating a record and confirm the service and time as they went.</p></div>
      <ol>
        <li><h3>What does the shorthand mean?</h3><p>An abbreviated follow-up could mean a review of a hearing aid trial or a visit after a fitting. Picking the wrong service could change both the reserved time and the confirmation wording.</p></li>
        <li><h3>Whose number is on the booking?</h3><p>Some entries had no clear match in the imported list. Using a shared family mobile as the only identifier could attach a new appointment to the wrong record.</p></li>
        <li><h3>Will the appointment fit?</h3><p>Some diary entries allowed less time than the combined catalogue durations for two services. Applying both defaults automatically could overlap the next visit. Reception needed to verify the slot before confirming it.</p></li>
      </ol>
    </section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">The CRM design</p><h2>One appointment, two different roles</h2></div>
      <div>
        <p>The person making the call may be the best person to confirm an appointment with. That does not make them the right recipient for every future message. We gave reception a way to record the booking contact separately from the client.</p>
        <p>The appointment connects the people involved, the services booked, the assigned member of staff and the time reserved. A separate consent record holds each person’s communication choices. Staff can change a booking without rewriting the client’s contact history.</p>
        <p>We implemented the workflows in Ingenium Portal, now called Glyde. The example above illustrates how the rules work with fictional details.</p>
      </div>
    </section>
    <section className="consult-section consult-method" id="diary">
      <div><p className="consult-label">At reception</p><h2>How a visit moves through the diary</h2></div>
      <ol>
        <li><h3>Identify the people involved</h3><p>Choose the client and, where someone else is arranging the visit, add the booking contact. Keep each person’s details on their own record.</p></li>
        <li><h3>Build the appointment</h3><p>Choose the services and review the combined duration. The booking screen uses catalogue durations and prices, with an explicit duration needed where none is saved. Moving the start recalculates the end.</p></li>
        <li><h3>Check staff availability</h3><p>Assign a team member and check the slot against their working hours and blocked time. Authorised staff can block time in the calendar so an unavailable slot cannot be booked by mistake.</p></li>
        <li><h3>Mark arrival</h3><p>Reception can mark a confirmed appointment as arrived from the calendar. The appointment card changes status. The arrival notice can include booked services for the intended staff recipients.</p></li>
        <li><h3>Record completion</h3><p>Arrival and completion are separate events. The completed visit supplies the date for a future recall, so simply opening a booking or checking in does not reset that date.</p></li>
      </ol>
    </section>
    <section className="consult-section" id="workflows">
      <p className="consult-label">SMS automation</p>
      <h2>SMS reminders and patient recalls for a hearing clinic</h2>
      <p className="consult-lead">We configured six workflows for Carlow Hearing. Seven published SMS templates allowed different confirmation wording for the client and the person booking on their behalf.</p>
      <div className={styles.rules}>{workflows.map(([title,copy],index) =>
        <details key={title} open={index===0}><summary>{title}</summary><p>{copy}</p></details>
      )}</div>
    </section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">Contact preferences</p><h2>What happens when permission is unclear?</h2></div>
      <div>
        <p>Email and SMS have independent decisions and dates. Staff can distinguish an unrecorded decision from permission that was granted, declined or withdrawn. They can also record the source and a note.</p>
        <p>For greetings, recalls, follow-ups and PRSI reminders, the CRM looks for one unambiguous record for the client. A missing decision, withdrawal, conflicting records or a future decision date stops the message. Permission is checked again before dispatch.</p>
        <p>A booking contact can have a separate permission record. A relative’s choice cannot grant permission for the client. New contacts still need their own decisions recorded by the team.</p>
      </div>
    </section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">Service-specific messaging</p><h2>One confirmation for a mixed booking</h2></div>
      <div>
        <p>A later enhancement added template selection by booked service. For example, an appointment containing a fitting and a follow-up can use the fitting wording once, with the full appointment price where required.</p>
        <p>The selection uses the booked service itself. Reception does not have to rely on the spelling of a free-text appointment title to choose the right message.</p>
      </div>
    </section>
    <section className="consult-section consult-split" id="verification">
      <div><p className="consult-label">Verification · October 2026</p><h2>76 checks passed on the published workflows</h2>
        <p>We tested the rules with simulated records. The checks did not send live texts. They establish how the workflows behaved under test, without measuring delivery rates, attendance or time saved.</p></div>
      <ul className="consult-statement-list">
        <li><strong>21 appointment and message checks</strong><p>Which person is selected, which wording appears and what happens when the contact information is ambiguous?</p></li>
        <li><strong>35 business-rule checks</strong><p>When is a recall due, what changes after a booking and when should a follow-up stop?</p></li>
        <li><strong>20 permission checks</strong><p>Does the workflow stop when the required SMS permission is missing, invalid or withdrawn?</p></li>
      </ul>
    </section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">Staff handover</p><h2>Eight private guides with 50 screenshots</h2></div>
      <div><p>We published illustrated instructions for the clinic team covering tasks such as creating appointments, choosing a booking contact, recording communication choices and reviewing message templates.</p>
        <p>We checked the guides in the signed-in handover area, verified that all 50 screenshots loaded and confirmed that anonymous visitors could not access them. The illustrations on this page use fictional information and contain no patient records.</p>
        <div className="consult-actions"><Link className="consult-link" href="/services/crm-implementation">Explore CRM implementation →</Link><Link className="consult-link" href="/industries/audiology">Plan your clinic’s CRM →</Link></div>
      </div>
    </section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">A practical acceptance test</p><h2>Can your team interrupt a recall?</h2></div>
      <div>
        <p>Try this with a fictional client in a test diary. Mark a visit complete on 12 March. Set up an annual review invitation for 12 March the following year. Now add a confirmed visit for 20 March before the invitation runs. The client already has a booking, so the invitation should stop.</p>
        <p>Repeat the exercise with the booking made after the invitation goes out. This time the check belongs in the follow-up workflow. If the second text still goes out, the system is relying on an old list. The team needs a fresh check against the diary before each message.</p>
      </div>
    </section>
    <section className="consult-section" id="questions">
      <p className="consult-label">Buying and implementing a CRM</p>
      <h2>Questions for audiologists and practice managers</h2>
      <div className={styles.rules}>{questions.map(([question,answer],i)=>
        <details key={question} open={i===0}><summary>{question}</summary><p>{answer}</p></details>
      )}</div>
    </section>
    <section className="consult-close"><div><h2>Who should receive the next message?</h2><p>Bring one booking or follow-up rule to a free 15-minute call. Please leave out names and personal details.</p></div>
      <Link className="consult-button" href={projectCall}>Discuss your CRM</Link></section>
  </article>;
}
