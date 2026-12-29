import type { Industry } from "./industry-types";

export const audiology: Industry = {
  slug: "audiology",
  name: "Audiology",
  title: "Audiology CRM Implementation in Ireland | Ingenium",
  description: "Check how your hearing clinic handles family bookings, SMS reminders and patient recalls. See what to review before changing your practice software.",
  headline: "Audiology CRM implementation for hearing clinics",
  intro: "A patient rings to book a review. Does reception still have to find them on a spreadsheet and stop the next text? We help Irish hearing clinics connect the diary to the work that follows each appointment.",
  cta: "Discuss your clinic’s CRM",
  problemTitle: "Where do bookings and recalls go wrong?",
  problems: [
    ["Her son booked the visit. Who gets the reminder?", "Record the booking contact against that appointment. If several contacts are listed and reception hasn’t chosen one, pause the text until staff confirm who should receive it."],
    ["We moved the appointment. Will the old reminder still go out?", "Check the current date and booking status just before sending. Test a late change with a fictional appointment."],
    ["We cross off everyone who’s already booked.", "Compare the recall list with the live diary before each invitation and follow-up. Give staff a way to see why a name dropped off."],
  ],
  methodTitle: "How we set up your clinic’s CRM",
  steps: [
    ["Map one booking", "We trace a fictional appointment with reception and the practice manager, marking every place someone copies a date, changes a status or checks a contact."],
    ["Decide what to keep", "You get a written recommendation comparing a change to the desk routine, adjustments to your current software and any new system work."],
    ["Test changes before launch", "If you commission implementation, we configure the agreed rules and run through cancellations, shared numbers and repeat bookings with staff in a test diary."],
    ["Hand over to reception", "We give staff a short guide to the new routine, including who checks a paused message and how to resolve it."],
  ],
  proofTitle: "How Carlow Hearing handles a family booking",
  proof: "At Carlow Hearing, reception can choose a relative for appointment texts. The annual recall checks the patient’s own record, SMS permission and future bookings separately. We ran 76 checks on six workflows using simulated records and supplied eight staff guides.",
  price: "The first 15-minute call is free. Paid discovery starts at €2,500 for one workflow and includes a process map, options and a written recommendation. We quote implementation separately.",
  questions: [
    ["Can we keep our practice management software?", "Often the first step is to check what your supplier already supports. We assess how the diary shares changes and whether reception can correct a mistake in one place. Any connection depends on the supplier’s access and technical options."],
    ["What if we mainly need help answering calls?", "If bookings and recalls work once someone picks up the phone, extra reception cover may be the better investment. A systems review makes sense when staff repeatedly have to reconcile records after a call."],
    ["How would we move from a spreadsheet and a shared calendar?", "Agree which source to trust for future bookings. Trial a small import, flag possible duplicates and compare appointment counts by day and audiologist before agreeing a switchover."],
    ["Does the project cover audiograms or hearing aid fitting?", "Our work here covers reception, appointment administration and messaging. Clinical records, fitting software and device stock need their own assessment. We confirm those boundaries before quoting."],
    ["How can we tell if the change is worth paying for?", "For one week, count how many records staff check by hand, how long that takes and how many messages need correcting. Compare the same measures after a trial, allowing for differences in booking volume."],
    ["What costs continue after implementation?", "Ask for software subscriptions, SMS charges and ongoing support as separate items. If we recommend our preferred platform, Glyde, its subscription is separate from the consulting fee."],
  ],
  checkTitle: "Try a diary check with a fictional booking",
  checks: [
    ["Can you choose a booking contact without changing the patient’s mobile number?", "Keep the appointment contact separate and ask reception to review any ambiguous number."],
    ["If you move tomorrow’s visit to next week, does the old reminder stop?", "Find out when the reminder list is created and check the diary again before sending."],
    ["Can reception tell a completed visit from a cancellation in the recall list?", "Agree which status starts the recall period. Check that cancelled visits leave the last completed date intact."],
    ["If the patient books after an invitation, does the follow-up stop?", "Check for a new booking immediately before the follow-up, including visits arranged by phone."],
  ],
  callTitle: "Which step still needs a second list?",
  callCopy: "Tell us what reception has to check after a booking changes. Use a made-up example and leave out patient details, screenshots and records.",
};
