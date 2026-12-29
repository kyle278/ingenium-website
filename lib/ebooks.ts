export const guides = [
  {
    slug: "my-quotes-go-cold", title: "My quotes go cold",
    summary: "Decide when and how to follow up on a sent quote."
  },
  {
    slug: "lead-scoring-framework", title: "Lead scoring framework",
    summary: "Separate the jobs you can deliver from the enquiries that are ready to buy.",
    points: ["Set limits for job size, location, budget and timing.", "Grade fit separately from signs of buying intent.", "Decide who gets a call today and who needs one more question."],
    preview: "A sample fit test with job size, location and budget rules."
  },
  {
    slug: "automation-audit", title: "Automation audit",
    summary: "Follow one stalled enquiry through your systems and find the first missed step.",
    points: ["Check the inbox, customer record and diary for gaps.", "Decide whether clearer ownership would solve the problem.", "Test how your process handles duplicate requests and early replies."],
    preview: "Audit checkpoints for arrival, assignment and first response."
  },
  {
    slug: "three-follow-up-campaigns", title: "Three follow-up campaigns",
    summary: "Plan email and text follow-ups for quotes, enquiries and repeat orders."
  },
  {
    slug: "automation-roi-workbook", title: "Automation ROI workbook",
    summary: "Estimate how many extra jobs you need to cover the cost of automating follow-up.",
    points: ["Separate time saved from spending you can actually avoid.", "Calculate first-year return using your own costs and margins.", "Check whether a slower year would still cover the investment."],
    preview: "An example calculation compares hours saved, time value and cash savings."
  },
  {
    slug: "implementation-checklist", title: "Implementation checklist",
    summary: "Find the missing checks before your team switches on a new CRM or workflow.",
    points: ["Assign responsibility for data, access and training.", "Test failed sends, duplicate records and early replies.", "Agree when to launch, pause or restore the previous process."],
    preview: "A launch checklist with fields for scope, data checks and evidence."
  },
  {
    slug: "pardot-decision-guide", title: "Pardot decision guide",
    summary: "Decide whether to keep Account Engagement, extend it with Marketing Cloud Next or switch platforms.",
    points: ["Choose a real campaign to test each option.", "Compare setup, migration and running costs over 24 months.", "Identify what a supplier needs to prove before renewal."],
    preview: "The first decision route considers when to keep Account Engagement."
  }
];

export const gatedGuides = guides.filter(guide => guide.points);
export const downloadNotice = "Ingenium records your details and the guide you request to provide and manage your download.";
export const emailChoice = "Email me occasional Ingenium guides and consulting updates. I can unsubscribe at any time.";
