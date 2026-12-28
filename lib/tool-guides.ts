type Guide = {
  title: string;
  description: string;
  question: string;
  answer: string;
  example: string;
  followUp: string;
  advice: string;
  related: [string, string];
};

export const guides: Record<string, Guide> = {
  "revenue-leakage-calculator": {
    title: "Revenue Leakage Calculator for Missed Enquiries",
    description:
      "Estimate annual sales at risk from missed enquiries. Enter your enquiry volume, close rate and deal value to model how much revenue you could recover.",
    question: "How much revenue could missed enquiries cost you?",
    answer:
      "Start with enquiries that received no meaningful follow-up. Count each potential sale once, even if the same person emailed and called. Use a close rate from similar enquiries your team did handle.",
    example:
      "If 20 of 100 monthly enquiries go unanswered and one in four comparable enquiries closes, five potential sales are at risk each month. At €5,000 per sale that is €300,000 a year. Following up on half of those missed leads gives the recovery estimate below.",
    followUp: "Does this include unpaid invoices or discounts?",
    advice:
      "No. This calculation covers missed sales opportunities before a deal closes. Reconcile invoices, discounts and payment discrepancies separately to avoid counting the same loss twice.",
    related: ["lead-response-cost-calculator", "crm-health-assessment"],
  },
  "crm-health-assessment": {
    title: "Free CRM Health Check & Sales Pipeline Assessment",
    description:
      "Check CRM data quality, pipeline visibility, lead routing, team adoption and reporting. Get a score out of 100 and three actions based on your answers.",
    question: "How do you check the health of a CRM?",
    answer:
      "Pick a sample of recent enquiries and trace them from first contact to outcome. Check whether each record has an owner, a current stage and a dated next action. Use those records when answering the five questions.",
    example:
      "A team that usually keeps complete records and reports reliably can still miss leads. In this example, lead routing scores 25 while data quality scores 75. Start by checking the queue for enquiries without an owner.",
    followUp: "Does the assessment need access to my CRM?",
    advice:
      "No connection or export is needed. The score reflects how often your team follows each practice. To check the result, ask sales and operations to score the same sample independently and discuss where their answers differ.",
    related: [
      "revenue-leakage-calculator",
      "marketing-automation-maturity-assessment",
    ],
  },
  "website-conversion-calculator": {
    title: "Website Conversion Rate Calculator for Leads & Sales",
    description:
      "Compare current and target website conversion rates. Estimate extra enquiries, customers and monthly revenue from your existing website traffic.",
    question: "How do you convert website visitors into a sales forecast?",
    answer:
      "Use unique visitors and genuine enquiries from the same month. Exclude spam, internal tests and duplicate submissions. Apply the proportion of enquiries that become customers before multiplying by deal value.",
    example:
      "At 10,000 monthly visitors, moving from 1.5% to 2.5% means 250 enquiries instead of 150. If 20% of the additional 100 leads buy, that adds 20 expected sales at €2,000 each.",
    followUp: "Is a rise from 1.5% to 2.5% a 1% improvement?",
    advice:
      "It is one percentage point, or about 67% relative growth. Enter the full target rate of 2.5%. Check lead quality as well, since more submissions may come with a lower close rate.",
    related: ["sales-funnel-calculator", "marketing-attribution-assessment"],
  },
  "automation-roi-calculator": {
    title: "Automation ROI Calculator for Staff Time & Costs",
    description:
      "Estimate hours saved, annual staff time value and first-year automation ROI. Include setup fees and monthly running costs to compare your scenarios.",
    question: "How do you calculate the return on process automation?",
    answer:
      "Measure the time people actively spend on the task, including checking and correcting errors. Exclude unattended waiting time. Compare the value of the hours you could recover with the cost of building and running the automation.",
    example:
      "Ten people spending five hours a week for 48 weeks use 2,400 hours. Saving half recovers 1,200 hours at €30 per hour. If setup costs €6,000 and support costs €1,000 a month, the first-year cost is €18,000 and the time-value ROI is 100%.",
    followUp: "When does saved time turn into cash savings?",
    advice:
      "Only count spending you can actually avoid, such as paid overtime or contractor hours. If salaried staff use the time for other work, report the gain as capacity. A zero-cost scenario has no defined ROI percentage.",
    related: [
      "manual-data-entry-cost-calculator",
      "operational-efficiency-calculator",
    ],
  },
  "marketing-roi-calculator": {
    title: "Marketing ROI Calculator Using Gross Profit",
    description:
      "Calculate marketing ROI after direct costs. Compare campaign spend, gross profit, revenue per euro spent and the contribution left after marketing.",
    question: "How is marketing ROI different from return on ad spend?",
    answer:
      "Return on ad spend compares attributed revenue with ad spend. Marketing ROI here uses gross profit and the full marketing cost. The revenue multiple only matches ad spend return if advertising is the only cost entered.",
    example:
      "A campaign with €50,000 in revenue and a 60% gross margin generates €30,000 in gross profit. After €10,000 of marketing costs, €20,000 remains. Revenue is five times spend, but the return based on contribution is twice spend.",
    followUp: "What if several channels claim the same sale?",
    advice:
      "Choose one attribution rule and reconcile orders against your sales records. If two campaigns both claim the full order, allocate credit before combining the results. Use the same date range for revenue and spend.",
    related: [
      "marketing-attribution-assessment",
      "customer-acquisition-cost-calculator",
    ],
  },
  "operational-efficiency-calculator": {
    title: "Operational Efficiency Calculator for Team Capacity",
    description:
      "See where weekly staff hours go. Compare core work, administration and rework, then estimate how much capacity you can move back to productive work.",
    question: "What share of team time goes to core work?",
    answer:
      "Start with available team hours after leave. Separate customer or production work from routine administration and from correcting mistakes. Keep necessary administration visible so it does not get mistaken for avoidable waste.",
    example:
      "A team spends 280 of 400 weekly hours on core work, 80 on admin and 40 on rework. Halving rework frees 20 hours. Moving all 20 into core work raises its share from 70% to 75%.",
    followUp: "Why might the core work share stay the same?",
    advice:
      "Preventing rework frees time, but the schedule may stop you using it immediately. With zero redeployment, available capacity rises while core hours stay unchanged. Test a partial redeployment before committing to extra output.",
    related: [
      "manual-data-entry-cost-calculator",
      "digital-maturity-assessment",
    ],
  },
  "sales-funnel-calculator": {
    title: "Sales Funnel Calculator for Lead & Meeting Targets",
    description:
      "Work backwards from a monthly revenue goal to deals, qualified meetings and enquiries. Compare required lead volume with your current sales pipeline.",
    question: "How many leads do you need to hit a revenue target?",
    answer:
      "Start with the deals required at your average selling price. Work back through the share of meetings that close and the share of enquiries that lead to a meeting. Round up at each step so fractional deals do not leave a shortfall.",
    example:
      "A €100,000 target at €5,000 per deal needs 20 wins. A 25% close rate means 80 qualified meetings. If 40% of enquiries become meetings, a team receiving 150 enquiries needs 50 more.",
    followUp: "What if the sales cycle lasts longer than a month?",
    advice:
      "Treat the result as a steady monthly intake target. If a sale takes three months, leads for a June target may need to arrive in March. Track the same group of enquiries through each stage when setting rates.",
    related: ["website-conversion-calculator", "lead-response-cost-calculator"],
  },
  "lead-response-cost-calculator": {
    title: "Lead Response Time & Lost Sales Calculator",
    description:
      "Compare response times and lead close rates side by side. Estimate the potential monthly change in sales and revenue using your own assumptions.",
    question: "What could faster lead follow-up be worth?",
    answer:
      "Compare the close rates of similar leads handled at different speeds. Keep the lead source, offer and deal size comparable. Use the two response times to describe the groups and enter the measured conversion rates separately.",
    example:
      "For 120 leads a month, an eight-hour response scenario at 15% produces 18 sales. A one-hour scenario at 20% produces 24. Six additional sales at €3,000 each explain the difference.",
    followUp:
      "Why does changing only the response time leave revenue unchanged?",
    advice:
      "There is no assumed uplift per hour. Without evidence for a new close rate, keep both rates equal. Compare outcomes after a routing change before treating an improvement as repeatable.",
    related: ["revenue-leakage-calculator", "sales-funnel-calculator"],
  },
  "customer-acquisition-cost-calculator": {
    title: "Customer Acquisition Cost Calculator (CAC)",
    description:
      "Calculate blended CAC from sales costs, marketing spend and new customers. Compare acquisition cost with first-year gross profit per customer.",
    question: "Which costs should you include in CAC?",
    answer:
      "Include acquisition advertising, agency fees and the share of wages, commissions and software used to win new customers. Choose one reporting period. Exclude renewals and avoid including a shared expense in both sales and marketing.",
    example:
      "€8,000 in marketing and €4,000 in sales costs bring in 24 customers. That gives €500 per customer. If each generates €2,000 in first-year gross profit, the first-year gross profit to CAC ratio is 4 to 1.",
    followUp: "Should I use blended CAC or channel CAC?",
    advice:
      "Use blended CAC for overall spending decisions. To compare channels, use only costs and first-time customers assigned to each channel. When there are no new customers, CAC is undefined even if money was spent.",
    related: ["customer-lifetime-value-calculator", "marketing-roi-calculator"],
  },
  "customer-lifetime-value-calculator": {
    title: "Customer Lifetime Value (LTV) & CAC Payback Calculator",
    description:
      "Estimate gross profit per customer over their lifetime, the LTV to CAC ratio and payback in months using revenue, margin and retention.",
    question: "How do you estimate customer lifetime value from monthly sales?",
    answer:
      "Use average monthly revenue per active customer and the gross margin after direct delivery costs. Estimate how many months a typical paying customer stays. Include inactive months consistently when deciding what counts as a customer lifetime.",
    example:
      "At €250 per month and a 70% margin, one customer contributes €175 in monthly gross profit. Over 24 months that is €4,200. A €600 acquisition cost takes about 3.43 months to recover and gives an LTV to CAC ratio of 7 to 1.",
    followUp: "Can a positive lifetime value still create a cash problem?",
    advice:
      "Yes. Acquisition spend may be due upfront while payments arrive over many months. Compare payback with the time customers actually stay and the timing of invoices. This simple model assumes stable monthly spending.",
    related: [
      "customer-acquisition-cost-calculator",
      "marketing-roi-calculator",
    ],
  },
  "email-marketing-revenue-calculator": {
    title: "Email Marketing Revenue Calculator for Campaigns",
    description:
      "Forecast email clicks, orders and monthly sales from delivered audience size, campaign frequency, click rate, purchase rate and order value.",
    question: "How do you forecast sales from email campaigns?",
    answer:
      "Use delivered emails as the starting point. Multiply deliveries by the unique click rate, then apply the purchase rate among those who clicked. A purchase rate measured across all recipients would count the effect of clicks twice.",
    example:
      "Four sends to 20,000 recipients produce 80,000 deliveries. A 3% click rate gives 2,400 clicks. If 5% of clickers order at €150 each, that is 120 orders and €4,500 per campaign.",
    followUp: "Can I use click-to-open rate instead of click rate?",
    advice:
      "Use the share of delivered emails that generated a click. Click-to-open rate uses only opened emails as its denominator. Check your email platform for unique clicks and divide by successful deliveries if needed.",
    related: [
      "marketing-roi-calculator",
      "marketing-automation-maturity-assessment",
    ],
  },
  "manual-data-entry-cost-calculator": {
    title: "Manual Data Entry Cost & Time Savings Calculator",
    description:
      "Turn weekly record volumes and minutes per record into annual hours and labour costs. Estimate time and staff capacity saved by automating data entry.",
    question: "How much does manual data entry cost each year?",
    answer:
      "Time a mix of simple and complex records from opening the source to saving a checked entry. Include corrections in the average once. Multiply the weekly volume by this time and convert minutes to hours before applying the hourly rate.",
    example:
      "At 500 records a week and three minutes each, a team spends 25 hours per week entering data. Across 48 weeks that is 1,200 hours. At €25 an hour, a 60% reduction recovers 720 hours worth €18,000.",
    followUp: "How do I include records that still need manual checks?",
    advice:
      "Time an automated trial including exceptions. If a three-minute task falls to 1.2 minutes on average, the reduction is 60%. Use that figure here, then include software and implementation costs in the automation ROI calculation.",
    related: ["automation-roi-calculator", "operational-efficiency-calculator"],
  },
  "ai-readiness-assessment": {
    title: "AI Readiness Assessment for Business Teams",
    description:
      "Check data quality, technology, staff skills, governance and process maturity before an AI pilot. Get a readiness score and three practical actions.",
    question: "Is your business ready to run an AI pilot?",
    answer:
      "Choose one task to assess, such as drafting responses to routine enquiries. Check the source material, the test environment, who will review drafts and which information staff may use. A specific task makes gaps easier to spot.",
    example:
      "A team checks its data regularly but rarely verifies generated answers. Skills score 25 out of 100. Before expanding the pilot, have reviewers compare draft replies against approved answers and record the errors they find.",
    followUp: "Does a high score mean a pilot can go ahead?",
    advice:
      "The average can hide a critical gap. Treat an unresolved permission, unreliable source or missing human review as a separate decision. Choose a low-risk trial with a named reviewer and a clear way to stop it.",
    related: ["digital-maturity-assessment", "automation-roi-calculator"],
  },
  "digital-maturity-assessment": {
    title: "Digital Maturity Assessment & 90-Day Action Plan",
    description:
      "Assess six areas of digital maturity, from strategy and customer experience to technology and people. Get a stage and priorities for the next 90 days.",
    question: "How do you assess digital maturity across a business?",
    answer:
      "Choose one team or business unit and keep that scope for all six questions. Look at decisions, handoffs and records from recent projects. Score what regularly happens, even when the written process describes something better.",
    example:
      "Scores of 4, 3, 2, 4, 3 and 5 average 3.5 out of 5. This falls in the Connected stage. Data is the weakest area, so the first 30 days focus on agreeing key definitions and owners.",
    followUp: "How should we use the 90-day priorities?",
    advice:
      "Give each action an owner and a measure of completion. Review the same evidence at the end of each month. Repeat the assessment with the same scope so a change in score has a clear explanation.",
    related: ["ai-readiness-assessment", "operational-efficiency-calculator"],
  },
  "marketing-automation-maturity-assessment": {
    title: "Marketing Automation Maturity Assessment",
    description:
      "Assess lead capture, segmentation, nurture, CRM integration and measurement. Find where follow-up breaks down and get three priorities for your team.",
    question: "Where is marketing automation breaking down?",
    answer:
      "Trace a recent lead from its first form submission to sales follow-up. Check the audience segment, the message the lead qualified for and whether a booking stopped further reminders. Look for missed handoffs as well as duplicate messages.",
    example:
      "A form may reliably capture new leads while the nurture step rarely runs on time. In the example, nurture scores 25 out of 100. Test the delay and exit conditions before adding another campaign.",
    followUp: "What should I check if the CRM and email platform disagree?",
    advice:
      "Compare the same test contact in both systems. Check when the status changed, which system owns it and when the next sync ran. Verify that opt-outs and completed bookings stop the relevant messages.",
    related: ["crm-health-assessment", "email-marketing-revenue-calculator"],
  },
  "marketing-attribution-assessment": {
    title: "Marketing Attribution Assessment for CRM & Revenue",
    description:
      "Check whether campaign tags, conversion tracking and CRM records connect marketing activity to revenue. Find gaps and prioritise three fixes.",
    question: "Can you trace a campaign click to a closed sale?",
    answer:
      "Follow a test enquiry from a tagged link through the conversion event and CRM record to the final sales report. Check that the conversion is counted once and that the campaign survives the handoff to sales.",
    example:
      "Campaign links may be tagged correctly but the source is rarely recorded in the CRM. In this example the CRM connection scores 25 out of 100. Trace one test submission before changing the reporting model.",
    followUp: "What is the difference between tracking and attribution?",
    advice:
      "Tracking records an event such as an enquiry. Attribution assigns credit for an outcome across interactions. If several platforms claim the same sale, reconcile the order once before deciding how to divide credit.",
    related: [
      "marketing-roi-calculator",
      "marketing-automation-maturity-assessment",
    ],
  },
  "automation-opportunity-finder": {
    title: "Free Automation Opportunity Finder",
    description:
      "Rank repetitive tasks by time, effort and risk. Allow for monitoring, failures and the time needed to maintain the workflow.",
    question: "Which tasks should I automate first?",
    answer:
      "Divide weekly hours outside exceptions by effort and risk ratings. Higher scores favour low-risk work with fewer barriers. Review dependencies before starting.",
    example:
      "At 60 orders a week and five minutes each, excluding 10% exceptions leaves 4.5 hours of candidate work.",
    followUp: "Are candidate hours guaranteed savings?",
    advice:
      "Allow for monitoring, failures and the time needed to maintain the workflow.",
    related: ["website-health-checker", "technology-integration-assessment"],
  },
  "website-health-checker": {
    title: "Free Website Health Checker",
    description:
      "Review performance and accessibility findings from your Lighthouse JSON report. Automated checks miss barriers. Test keyboard navigation and screen reader flows with people.",
    question: "What should I fix after a Lighthouse test?",
    answer:
      "Review category scores and failing audits for the tested URL and device. Scores reflect one lab run. This reader works locally with an existing report.",
    example:
      "A mobile lab score of 78 with unused JavaScript flagged suggests checking which scripts load before interaction.",
    followUp: "Does a passing audit certify accessibility?",
    advice:
      "Automated checks miss barriers. Test keyboard navigation and screen reader flows with people.",
    related: [
      "competitor-search-visibility-checker",
      "website-conversion-calculator",
    ],
  },
  "competitor-search-visibility-checker": {
    title: "Free Competitor Search Visibility Checker",
    description:
      "Find shared keywords and ranking gaps in a paired search export. Positions alone cannot establish clicks. Check query demand and intent before investing.",
    question: "Which keywords do competitors rank for that I miss?",
    answer:
      "Compare positions within the same country, date and tracking depth. A gap means only the competitor appeared in the supplied results.",
    example:
      "If both domains rank for office chairs but only the competitor appears for desk chairs, the sample contains one shared term and one gap.",
    followUp: "Can I infer traffic from a ranking gap?",
    advice:
      "Positions alone cannot establish clicks. Check query demand and intent before investing.",
    related: ["software-stack-cost-calculator", "website-health-checker"],
  },
  "software-stack-cost-calculator": {
    title: "Free Software Stack Cost Calculator",
    description:
      "Annualise subscription costs and model unused seat reductions. Check minimum commitments and renewal dates before treating the scenario as cash savings.",
    question: "How much does my software stack cost each year?",
    answer:
      "Multiply each seat price by billed seats and annualise monthly charges. Enter flat plans as one seat and list each invoice line once.",
    example:
      "Ten €40 monthly licences and €600 annual hosting cost €5,400 per year. Removing two licences would save €960.",
    followUp: "When will seat reductions affect spending?",
    advice:
      "Check minimum commitments and renewal dates before treating the scenario as cash savings.",
    related: [
      "b2b-campaign-planner",
      "digital-transformation-roadmap-generator",
    ],
  },
  "b2b-campaign-planner": {
    title: "Free B2B Campaign Planner",
    description:
      "Turn a buyer problem and budget into a campaign schedule. Edit activities and milestones to match sales capacity and check qualified responses at each review.",
    question: "How do I schedule a B2B campaign?",
    answer:
      "Start with a single buyer problem. Sequence activities across the available weeks with equal spending allowances and a final goal review.",
    example:
      "Two channels over six weeks with €2,400 give each activity €1,200, starting in weeks one and four.",
    followUp: "How should I adjust the schedule?",
    advice:
      "Edit activities and milestones to match sales capacity and check qualified responses at each review.",
    related: ["marketing-budget-allocation-calculator", "utm-link-builder"],
  },
  "marketing-budget-allocation-calculator": {
    title: "Free Marketing Budget Allocation Calculator",
    description:
      "Split spend into channel budgets and compare monthly and annual totals. Review acquisition cost and seasonal demand before reallocating spend.",
    question: "How do I divide my marketing budget by channel?",
    answer:
      "Multiply the period budget by each channel percentage. Monthly figures spread the allocation evenly over the period.",
    example:
      "A 60% search allocation from €12,000 over a year gives €600 each month.",
    followUp: "Should channel shares change each month?",
    advice:
      "Review acquisition cost and seasonal demand before reallocating spend.",
    related: ["utm-link-builder", "b2b-campaign-planner"],
  },
  "utm-link-builder": {
    title: "Free UTM Link Builder",
    description:
      "Create a tagged campaign URL while keeping existing query parameters. Different spellings can split reports. Use an agreed naming list and exclude personal data, tokens and credentials.",
    question: "How do I tag a campaign link?",
    answer:
      "Use a consistent source, medium and campaign. Matching UTM keys are replaced and blank optional tags removed. Only use public campaign labels.",
    example:
      "A newsletter banner with campaign ‘spring sale’ adds utm_campaign=spring+sale before the fragment.",
    followUp: "Why keep source names consistent?",
    advice:
      "Different spellings can split reports. Use an agreed naming list and exclude personal data, tokens and credentials.",
    related: [
      "lead-scoring-model-builder",
      "marketing-budget-allocation-calculator",
    ],
  },
  "lead-scoring-model-builder": {
    title: "Free Lead Scoring Model Builder",
    description:
      "Test custom qualification rules against a sample lead. Validate your own rules against historical outcomes and honour contact preferences independently.",
    question: "How do I test a lead scoring model?",
    answer:
      "Add signed points for matching rules. Scores below nurture stay low priority. Sales starts at its threshold. An unsubscribe overrides routing.",
    example:
      "A 20-point industry fit and 25-point demo request produce 45 points and exceed a sales threshold of 30.",
    followUp: "Should I use these thresholds in my CRM?",
    advice:
      "Validate your own rules against historical outcomes and honour contact preferences independently.",
    related: ["business-process-mapping-generator", "b2b-campaign-planner"],
  },
  "business-process-mapping-generator": {
    title: "Free Business Process Mapping Generator",
    description:
      "Map tasks, decisions and exception paths into a printable flow. Walk a normal case and an exception through the map with the people doing the work.",
    question: "How do I map a process with exceptions?",
    answer:
      "Start at the first row. Link each normal transition and optional exception to a named step or END. Edit the rows to correct the flow.",
    example:
      "An incomplete order goes from Review to Clarify and back to Review. A complete order proceeds to Ship.",
    followUp: "How do I check a process map?",
    advice:
      "Walk a normal case and an exception through the map with the people doing the work.",
    related: [
      "technology-integration-assessment",
      "automation-opportunity-finder",
    ],
  },
  "technology-integration-assessment": {
    title: "Free Technology Integration Assessment",
    description:
      "Identify manual handoffs and unreliable connections between systems. List each direction separately so ownership and reliability can differ.",
    question: "Where are my weakest system integrations?",
    answer:
      "Each directed handoff earns one point each for automation, named ownership and reported reliability. The score is the percentage of available points earned.",
    example:
      "One fully managed connection and one manual, unreliable handoff without an owner score three of six points, or 50%.",
    followUp: "How do I represent two-way sync?",
    advice:
      "List each direction separately so ownership and reliability can differ.",
    related: [
      "digital-transformation-roadmap-generator",
      "business-process-mapping-generator",
    ],
  },
  "digital-transformation-roadmap-generator": {
    title: "Free Digital Transformation Roadmap Generator",
    description:
      "Sequence digital priorities around dependencies and spending limits. Treat phases as planning assumptions. Confirm capacity, dependencies and costs with delivery owners.",
    question: "How do I phase digital transformation?",
    answer:
      "List prerequisites first. Divide the planning horizon and budget equally between priorities, with an outcome review before each handover.",
    example:
      "Two priorities across 12 months and €24,000 allow six months and €12,000 per phase.",
    followUp: "Are these delivery dates binding?",
    advice:
      "Treat phases as planning assumptions. Confirm capacity, dependencies and costs with delivery owners.",
    related: ["okr-generator", "digital-maturity-assessment"],
  },
  "okr-generator": {
    title: "Free OKR Generator",
    description:
      "Draft a team objective and measurable key results with owners. Mark it TBD and assign someone to measure the current value before assessing progress.",
    question: "How do I turn a business priority into an OKR?",
    answer:
      "Pair a team objective with time-bound changes in measurable outcomes. Include units in metric names and edit each target with its owner.",
    example:
      "A support team targeting faster replies could reduce response time from 12 to four hours by the end of Q2.",
    followUp: "What if I lack a baseline?",
    advice:
      "Mark it TBD and assign someone to measure the current value before assessing progress.",
    related: [
      "automation-opportunity-finder",
      "digital-transformation-roadmap-generator",
    ],
  },
};
