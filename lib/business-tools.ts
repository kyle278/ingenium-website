export const categories = [
  "Sales & Revenue",
  "Marketing & Acquisition",
  "Website & SEO",
  "AI & Automation",
  "Strategy & Operations",
] as const;
type Unit = "€" | "%" | "h" | "weeks" | "min" | "months" | "" | "score";
export type Field = {
  optional?: boolean;
  label: string;
  question: string;
  hint: string;
  example: number;
  range: number;
  max: number;
  unit: Unit;
  whole: boolean;
};
function field(
  label: string,
  question: string,
  hint: string,
  example: number,
  range: number,
  unit: Unit = "",
  max = 1_000_000_000,
): Field {
  return {
    label,
    question,
    hint,
    example,
    range,
    unit,
    max: unit === "%" ? 100 : max,
    whole: ["", "weeks", "score"].includes(unit),
  };
}
const pct = (label: string, q: string, hint: string, n: number) =>
  field(label, q, hint, n, 100, "%");
const deal = field(
  "Average deal value",
  "What is a typical sale worth?",
  "Use revenue per sale, excluding VAT. Divide sales revenue by deals won if you need an average.",
  5000,
  20000,
  "€",
);
const crm = [
  [
    "Data quality",
    "How often are customer records complete and free of duplicates?",
    "Sample recent contacts and check for missing or duplicate details.",
    "Audit a sample of new contacts and agree which fields must be complete.",
  ],
  [
    "Pipeline",
    "How often do deals have a clear stage and next action?",
    "Check open deals against your stage definitions.",
    "Define the exit criteria and required next action for each sales stage.",
  ],
  [
    "Lead routing",
    "How often are new enquiries assigned to an owner on time?",
    "Use the response window your team has agreed.",
    "Set an owner and an overdue alert for every new enquiry.",
  ],
  [
    "Adoption",
    "How often do sales staff log interactions in the CRM?",
    "Consider calls, meetings and follow-ups across the whole team.",
    "Simplify activity logging and review missing updates weekly.",
  ],
  [
    "Reporting",
    "How often can you reconcile your CRM figures with actual sales?",
    "Compare recent closed deals with your sales records.",
    "Reconcile closed deals with sales records each month and investigate gaps.",
  ],
];
export const grades = ["Never", "Rarely", "Sometimes", "Usually", "Always"];
export const numberText = (n: number) =>
  n.toLocaleString("en-IE", { maximumFractionDigits: 2 });
export function format(n: number | null, unit: string = "") {
  if (n === null) return "N/A";
  if (unit === "score") return grades[n];
  if (unit === "€")
    return n.toLocaleString("en-IE", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
  return numberText(n) + (unit === "%" ? "%" : unit ? " " + unit : "");
}
type Metric = [string, number | null, string?];
export type Outcome = {
  headline: Metric;
  sub: Metric;
  rows: Metric[];
  actions: string[];
  chart?: [string, number][];
  journey?: { label: string; frequency: string }[];
  ceiling?: number;
};
export type Tool = {
  prompts?: string[];
  samples?: string[];
  slug: string;
  title: string;
  category: (typeof categories)[number];
  art: number;
  description: string;
  audience: string;
  action: string;
  minutes: number;
  method: string;
  service: string;
  fields: Field[];
  calculate: (values: number[]) => Outcome;
  check?: (values: number[]) => string;
};
const strategy = "/business-growth",
  systems = "/crm-automation";
export const version = "1.0";
const ongoing = "/book-a-call";
const money = (
  label: string,
  question: string,
  hint: string,
  example: number,
  range = 50000,
) => field(label, question, hint, example, range, "€");
const hours = (
  label: string,
  question: string,
  hint: string,
  example: number,
) => field(label, question, hint, example, 48, "h", 8760);

// Round each stage separately. Work in hundredths to avoid rounding an exact deal count up by one.
function required(target: number | null, amount: number, scale: number) {
  if (target === null || !amount) return null;
  const numerator = Math.round(target * scale);
  if (!Number.isSafeInteger(numerator)) return null;
  const count = Math.ceil(numerator / Math.round(amount * 100));
  return Number.isSafeInteger(count) ? count : null;
}
const calculators: Tool[] = [
  {
    slug: "sales-funnel-calculator",
    title: "Sales Funnel Calculator",
    category: categories[0],
    art: 6,
    description:
      "Work backwards from a revenue target to the enquiries and meetings you need.",
    audience: "Sales managers and business owners",
    action: "Plan your funnel",
    minutes: 2,
    service: systems,
    fields: [
      money(
        "Monthly revenue target",
        "How much new revenue are you aiming for each month?",
        "Use the value of deals signed in a typical month.",
        100000,
        500000,
      ),
      deal,
      pct(
        "Meeting close rate",
        "What share of qualified meetings lead to sales?",
        "Count each opportunity once, even if it takes several calls.",
        25,
      ),
      pct(
        "Enquiry-to-meeting rate",
        "How often does an enquiry become a qualified meeting?",
        "Use enquiries from the same period as your meeting data.",
        40,
      ),
      field(
        "Current monthly enquiries",
        "How many enquiries do you receive each month?",
        "Use your current monthly average across all channels.",
        150,
        1000,
      ),
    ],
    method:
      "Divide the target by deal value, then divide wins by meeting close rate and meetings by enquiry-to-meeting rate. Round up at each stage. A negative gap means a surplus. Zero deal value or rates leave the dependent stages undefined.",
    calculate: ([target, d, c, m, current]) => {
      const wins = required(target, d, 100),
        meetings = required(wins, c, 10000),
        enquiries = required(meetings, m, 10000);
      return {
        headline: ["Enquiries needed", enquiries],
        sub: [
          "Monthly enquiry gap",
          enquiries === null ? null : enquiries - current,
        ],
        rows: [
          ["Required enquiries", enquiries],
          ["Qualified meetings", meetings],
          ["Deals to win", wins],
          ["Current enquiries", current],
        ],
        chart:
          enquiries === null || meetings === null || wins === null
            ? undefined
            : [
                ["Enquiries", enquiries],
                ["Meetings", meetings],
                ["Wins", wins],
              ],
        actions: [
          enquiries === null
            ? "Check the deal value and both rates before setting a target."
            : enquiries > current
              ? "Test whether improving meeting attendance could close the gap before buying more leads."
              : "Check the team has time to run the required meetings and follow up on proposals.",
        ],
      };
    },
  },
  {
    slug: "lead-response-cost-calculator",
    title: "Lead Response Cost Calculator",
    category: categories[0],
    art: 7,
    description:
      "Compare sales scenarios for different response times and close rates.",
    audience: "Sales directors and enquiry teams",
    action: "Compare response times",
    minutes: 3,
    service: systems,
    fields: [
      field(
        "Monthly leads",
        "How many new leads arrive per month?",
        "Count unique leads across your chosen channels.",
        120,
        1000,
      ),
      hours(
        "Current response time",
        "How long does a lead wait for a reply?",
        "Enter average hours to the first meaningful reply. Half an hour is 0.5.",
        8,
      ),
      hours(
        "Target response time",
        "How quickly could your team respond?",
        "Enter a realistic time in hours, allowing for staff availability.",
        1,
      ),
      pct(
        "Current close rate",
        "What share of leads become customers today?",
        "Use leads old enough to have completed the sales cycle.",
        15,
      ),
      pct(
        "Target close rate",
        "What close rate would you like to model?",
        "Choose your own assumption. A faster response does not guarantee more sales.",
        20,
      ),
      { ...deal, example: 3000 },
    ],
    method:
      "Multiply monthly leads by each close rate. The difference in expected sales times deal value gives the monthly revenue change. Response times describe the two scenarios and do not predict the close rate.",
    calculate: ([n, before, after, c, t, d]) => {
      const now = (n * c) / 100,
        next = (n * t) / 100,
        delta = (n * (t - c)) / 100;
      return {
        headline: ["Monthly revenue change", delta * d, "€"],
        sub: ["Monthly sales change", delta],
        rows: [
          ["Current sales", now],
          ["Target sales", next],
          ["Current response", before, "h"],
          ["Target response", after, "h"],
          ["Annual revenue change", delta * d * 12, "€"],
        ],
        chart: [
          ["Current", now],
          ["Target", next],
        ],
        actions: [
          "Track first reply time and wins by lead source. Compare similar groups before attributing any change to response speed.",
        ],
      };
    },
  },
  {
    slug: "customer-acquisition-cost-calculator",
    title: "Customer Acquisition Cost Calculator",
    category: categories[1],
    art: 8,
    description:
      "Work out the combined sales and marketing cost of a new customer.",
    audience: "Marketing managers and finance teams",
    action: "Calculate acquisition cost",
    minutes: 2,
    service: ongoing,
    fields: [
      money(
        "Marketing spend",
        "What did you spend on acquisition marketing?",
        "Choose one month or quarter. Include campaign spend and allocated staff costs.",
        8000,
      ),
      money(
        "Sales costs",
        "How much did you spend on acquiring customers through sales?",
        "Use the same period. Exclude costs already counted above and account management.",
        4000,
      ),
      field(
        "New customers",
        "How many customers did you acquire?",
        "Count first-time paying customers for this period. Exclude renewals.",
        24,
        500,
      ),
      {
        ...money(
          "Gross profit per customer (optional)",
          "How much gross profit does each customer generate in their first year?",
          "Use first-year revenue less direct costs, before acquisition costs. Leave blank if unknown.",
          2000,
          20000,
        ),
        optional: true,
      },
    ],
    method:
      "Blended acquisition cost is combined marketing and sales costs divided by new customers in the same period. The optional ratio divides first-year gross profit per customer by acquisition cost. Long sales cycles may shift costs between periods.",
    calculate: ([m, s, n, g]) => {
      const cost = m + s,
        cac = n ? cost / n : null;
      return {
        headline: ["Cost per new customer", cac, "€"],
        sub: ["Total acquisition cost", cost, "€"],
        rows: [
          ["Marketing spend", m, "€"],
          ["Sales costs", s, "€"],
          ["Customers acquired", n],
          ...(Number.isFinite(g)
            ? [
                [
                  "First-year gross profit / CAC",
                  cac ? g / cac : null,
                  "×",
                ] as Metric,
              ]
            : []),
        ],
        chart: [
          ["Marketing", m],
          ["Sales", s],
        ],
        actions: [
          "Repeat the calculation for each channel using the same cost allocation rules and customer cohort.",
        ],
      };
    },
  },
  {
    slug: "customer-lifetime-value-calculator",
    title: "Customer Lifetime Value Calculator",
    category: categories[0],
    art: 9,
    description:
      "Compare lifetime gross profit with acquisition cost and payback time.",
    audience: "Revenue leaders and finance teams",
    action: "Estimate lifetime value",
    minutes: 2,
    service: ongoing,
    fields: [
      money(
        "Monthly customer revenue",
        "How much does one customer spend each month?",
        "Use average monthly revenue per active customer.",
        250,
        5000,
      ),
      pct(
        "Gross margin",
        "What share of that revenue remains after direct costs?",
        "Exclude acquisition costs from this margin.",
        70,
      ),
      field(
        "Lifetime",
        "How long does a customer stay?",
        "Use average paying months for a comparable customer group.",
        24,
        120,
        "months",
        1200,
      ),
      money(
        "Acquisition cost",
        "What does it cost to acquire one customer?",
        "Include sales and marketing costs per new customer.",
        600,
        10000,
      ),
    ],
    method:
      "Monthly revenue × gross margin × paying months estimates gross profit LTV. Subtract acquisition cost for net value. Divide lifetime gross profit by acquisition cost for the ratio. Payback divides acquisition cost by monthly gross profit. Assumes stable spending and margin with no discounting.",
    calculate: ([r, g, l, c]) => {
      const monthly = (r * g) / 100,
        ltv = monthly * l;
      return {
        headline: ["Gross profit LTV", ltv, "€"],
        sub: ["LTV to CAC", c ? ltv / c : null, "×"],
        rows: [
          ["Lifetime gross profit", ltv, "€"],
          ["Acquisition cost", c, "€"],
          ["Monthly gross profit", monthly, "€"],
          ["Net of acquisition", ltv - c, "€"],
          ["Payback", monthly ? c / monthly : null, "months"],
        ],
        chart: [
          ["Lifetime", ltv],
          ["Acquisition", c],
        ],
        actions: [
          ltv < c
            ? "This scenario does not recover acquisition cost within the expected lifetime. Test a shorter payback or lower acquisition cost."
            : "Compare retention by customer cohort to check the lifetime assumption.",
        ],
      };
    },
  },
  {
    slug: "email-marketing-revenue-calculator",
    title: "Email Marketing Revenue Calculator",
    category: categories[1],
    art: 10,
    description:
      "Turn campaign volume and click rates into a monthly order and revenue estimate.",
    audience: "Email marketers and ecommerce teams",
    action: "Estimate email revenue",
    minutes: 2,
    service: ongoing,
    fields: [
      field(
        "Recipients per campaign",
        "How many recipients can you reach per campaign?",
        "Use the typical delivered audience after bounces and opt-outs.",
        20000,
        100000,
      ),
      field(
        "Campaigns per month",
        "How often do you send to this audience?",
        "Count campaigns in a typical month.",
        4,
        30,
        "",
        1000,
      ),
      pct(
        "Click rate",
        "What percentage of delivered emails get a click?",
        "Use unique clickers per send, excluding repeat clicks on the same email.",
        3,
      ),
      pct(
        "Click-to-sale rate",
        "What share of clickers place an order?",
        "Use orders attributed within the same measurement window.",
        5,
      ),
      money(
        "Average order value",
        "What is a typical order worth?",
        "Use revenue per order after discounts and returns.",
        150,
        1000,
      ),
    ],
    method:
      "Recipients × campaigns gives monthly deliveries. Multiply by click rate, click-to-sale rate and average order value. Repeat sends can reach the same people. These are expected orders, not unique customers or guaranteed incremental sales.",
    calculate: ([n, c, r, s, d]) => {
      const delivered = n * c,
        clicks = (delivered * r) / 100,
        orders = (clicks * s) / 100;
      return {
        headline: ["Estimated monthly revenue", orders * d, "€"],
        sub: ["Expected orders", orders],
        rows: [
          ["Emails delivered", delivered],
          ["Clicks", clicks],
          ["Orders", orders],
          ["Revenue per campaign", c ? (orders * d) / c : null, "€"],
        ],
        chart: [
          ["Delivered", delivered],
          ["Clicks", clicks],
          ["Orders", orders],
        ],
        actions: [
          "Compare the estimate with tracked orders and check for purchases attributed to multiple campaigns.",
        ],
      };
    },
  },
  {
    slug: "manual-data-entry-cost-calculator",
    title: "Manual Data Entry Cost Calculator",
    category: categories[4],
    art: 11,
    description:
      "Estimate annual data entry effort and the value of time you could recover.",
    audience: "Operations managers and administrative teams",
    action: "Calculate entry costs",
    minutes: 2,
    service: strategy,
    fields: [
      field(
        "Records per week",
        "How many records does the team enter each week?",
        "Count all records once across the team.",
        500,
        5000,
      ),
      field(
        "Time per record",
        "How many minutes does one record take?",
        "Include checks and corrections. Enter 0.5 for 30 seconds.",
        3,
        60,
        "min",
        10080,
      ),
      money(
        "Loaded hourly cost",
        "How much does an hour of staff time cost?",
        "Include employment costs and benefits.",
        25,
        150,
      ),
      field(
        "Working weeks",
        "How many weeks each year do you process records?",
        "Allow for seasonal volumes and closures.",
        48,
        52,
        "weeks",
        52,
      ),
      pct(
        "Time reduction",
        "What share of data entry time could you save?",
        "Allow for exceptions and checks that still need human attention.",
        60,
      ),
    ],
    method:
      "Weekly records × minutes per record ÷ 60 × working weeks gives annual hours. Multiply by loaded hourly cost for time value. The reduction applies to hours and value. Freeing capacity does not automatically reduce payroll.",
    calculate: ([n, m, c, w, s]) => {
      const weekly = (n * m) / 60,
        annual = weekly * w,
        saved = (annual * s) / 100;
      return {
        headline: ["Annual time cost", annual * c, "€"],
        sub: ["Recoverable time value", saved * c, "€"],
        rows: [
          ["Current annual effort", annual, "h"],
          ["Remaining annual effort", annual - saved, "h"],
          ["Recovered each year", saved, "h"],
          ["Current weekly effort", weekly, "h"],
        ],
        chart: [
          ["Current", annual],
          ["Remaining", annual - saved],
        ],
        actions: [
          "Time a sample of records before and after a trial import, including checks for duplicate and incomplete entries.",
        ],
      };
    },
  },
];
type Practice = [label: string, question: string, hint: string, action: string];
function assessment(
  meta: Omit<Tool, "fields" | "method" | "calculate" | "minutes">,
  practices: Practice[],
  maturity = false,
): Tool {
  const stages = [
    "Discovering",
    "Developing",
    "Connected",
    "Optimised",
    "Adaptive",
  ];
  const scale = maturity ? 5 : 100;
  const journeyOrder =
    meta.slug === "marketing-attribution-assessment"
      ? [1, 0, 2, 3, 4]
      : meta.slug === "marketing-automation-maturity-assessment"
        ? [0, 1, 2, 3, 4]
        : undefined;
  return {
    ...meta,
    minutes: practices.length,
    fields: practices.map(([label, q, hint], i) =>
      field(label, q, hint, [3, 2, 1, 3, 2, 4][i], 4, "score", 4),
    ),
    method:
      "Use evidence from the past 90 days. All answers are required and weighted equally. Never, rarely, sometimes, usually and always score " +
      (maturity
        ? "1 to 5. The mean sets your stage. Discovering starts at 1, Developing at 2, Connected at 3, Optimised at 4 and Adaptive at 5."
        : "0, 25, 50, 75 and 100. Your overall score is the mean.") +
      " The three lowest dimensions guide your next steps, with ties in question order. This self-assessment reflects your answers, without peer comparisons.",
    calculate: (values) => {
      const scores = values.map((n) => (maturity ? n + 1 : n * 25));
      const average = scores.reduce((a, b) => a + b) / scores.length;
      const priorities = scores
        .map((_, i) => i)
        .sort((a, b) => scores[a] - scores[b])
        .slice(0, 3);
      return {
        headline: [
          maturity
            ? "Digital maturity"
            : meta.title.replace(" Assessment", "") + " score",
          average,
          "/ " + scale,
        ],
        sub: maturity
          ? [
              stages[Math.floor(average) - 1] + " · Stage",
              Math.floor(average),
              "of 5",
            ]
          : ["Practices reviewed", scores.length],
        rows: scores.map((n, i) => [practices[i][0], n, "/ " + scale]),
        chart: scores.map((n, i) => [practices[i][0], n]),
        ceiling: scale,
        journey: journeyOrder?.map((i) => ({
          label: practices[i][0],
          frequency: grades[values[i]],
        })),
        actions: priorities.map((i, rank) =>
          maturity
            ? `Days ${rank * 30 + 1}–${(rank + 1) * 30} · ${practices[i][3]}`
            : practices[i][3],
        ),
      };
    },
  };
}
const assessments = [
  assessment(
    {
      slug: "ai-readiness-assessment",
      title: "AI Readiness Assessment",
      category: categories[3],
      art: 12,
      description:
        "Check whether your data, team and processes are ready for an AI pilot.",
      audience: "Business leaders and IT teams",
      action: "Check AI readiness",
      service: strategy,
    },
    [
      [
        "Data",
        "How often do you check source data for errors before using it?",
        "Look for checks on missing fields, duplicates and outdated records.",
        "Review a sample of the pilot data and assign someone to resolve errors.",
      ],
      [
        "Technology",
        "How often do new tools go through a test environment before launch?",
        "Look for access checks, sample data and a rollback plan.",
        "Set up a test workspace with fictional data and a way to undo changes.",
      ],
      [
        "Skills",
        "How often do staff check AI outputs against trusted sources?",
        "Think about recent tasks where an incorrect answer would matter.",
        "Run a short exercise where staff verify draft answers and flag errors.",
      ],
      [
        "Governance",
        "How often do teams check which data they can share with AI tools?",
        "Look for an approved tool list and clear handling rules.",
        "Agree which tools and data are allowed, and name a reviewer before testing.",
      ],
      [
        "Process maturity",
        "How often do you measure a process before trying to improve it?",
        "Look for baseline completion times, error rates or quality checks.",
        "Choose one low-risk task and measure its time and error rate before a pilot.",
      ],
    ],
  ),
  assessment(
    {
      slug: "digital-maturity-assessment",
      title: "Digital Maturity Assessment",
      category: categories[4],
      art: 13,
      description:
        "Identify your digital maturity stage and three priorities for the next 90 days.",
      audience: "Directors and transformation leads",
      action: "Assess digital maturity",
      service: strategy,
    },
    [
      [
        "Strategy",
        "How often do digital projects have an owner and a measurable outcome?",
        "Review recently approved projects for written success measures.",
        "Name an owner and a measurable outcome for the next digital project.",
      ],
      [
        "Customer experience",
        "How often can staff follow a customer request from first contact to completion?",
        "Trace a recent request through each handoff.",
        "Map one customer journey and fix the first handoff where context is lost.",
      ],
      [
        "Data",
        "How often do teams use the same definition for shared metrics?",
        "Compare how sales, finance and operations report a shared figure.",
        "Agree a definition, owner and source for each key metric.",
      ],
      [
        "Operations",
        "How often do teams follow a documented process for recurring work?",
        "Look at routine approvals, exceptions and escalation steps.",
        "Document the most frequent recurring task and how to handle exceptions.",
      ],
      [
        "Technology",
        "How often do your systems exchange data without manual re-entry?",
        "Consider the handoffs among sales, finance and delivery.",
        "Identify the highest-volume duplicate entry and test one integration.",
      ],
      [
        "People",
        "How often do staff receive follow-up support after a system change?",
        "Check training records, help requests and adoption reviews.",
        "Schedule a follow-up session with users and measure adoption after 30 days.",
      ],
    ],
    true,
  ),
  assessment(
    {
      slug: "marketing-automation-maturity-assessment",
      title: "Marketing Automation Maturity Assessment",
      category: categories[1],
      art: 14,
      description:
        "Find the weakest steps between lead capture, follow-up and reporting.",
      audience: "Marketing operations and CRM teams",
      action: "Review automation",
      service: systems,
    },
    [
      [
        "Lead capture",
        "How often are new enquiries recorded automatically with their source?",
        "Compare form submissions with CRM records.",
        "Test each enquiry form with fictional details and reconcile the CRM record.",
      ],
      [
        "Segmentation",
        "How often do your campaigns use current audience segments?",
        "Check for outdated criteria and excluded contacts.",
        "Review one audience segment and confirm exclusions before its next use.",
      ],
      [
        "Nurture",
        "How often do eligible leads receive a relevant next step on time?",
        "Check the timing and stop conditions for a recent sequence.",
        "Map one follow-up journey and test its timing and exit rules with sample data.",
      ],
      [
        "CRM integration",
        "How often does sales activity update the marketing journey?",
        "Consider what happens when someone books a meeting or becomes a customer.",
        "Connect sales status changes to the pause and exit rules for follow-up.",
      ],
      [
        "Measurement",
        "How often do you review which journeys produce qualified conversations?",
        "Look for links from campaign interactions to sales outcomes.",
        "Review meetings and sales from one journey alongside its engagement figures.",
      ],
    ],
  ),
  assessment(
    {
      slug: "marketing-attribution-assessment",
      title: "Marketing Attribution Assessment",
      category: categories[1],
      art: 15,
      description:
        "Trace gaps between campaign links, CRM records and reported revenue.",
      audience: "Marketing analysts and revenue teams",
      action: "Check attribution",
      service: systems,
    },
    [
      [
        "Tracking",
        "How often do you verify that a conversion is recorded exactly once?",
        "Look at a recent form or booking journey from start to finish.",
        "Test one conversion from click to confirmation and check for duplicate events.",
      ],
      [
        "Campaign tagging",
        "How often do campaign links follow a shared tagging convention?",
        "Check source, medium and campaign values across recent links.",
        "Create a shared naming guide and validate campaign links before publishing.",
      ],
      [
        "CRM connection",
        "How often do permitted campaign details reach the right CRM record?",
        "Follow a sample enquiry from form to assigned contact.",
        "Trace a test enquiry and check how source fields map to CRM records.",
      ],
      [
        "Revenue attribution",
        "How often can you connect closed sales to the campaigns that influenced them?",
        "Check how sales with multiple touchpoints are handled.",
        "Agree a credit rule and reconcile a sample of closed sales without double counting.",
      ],
      [
        "Reporting",
        "How often do your campaign reports reconcile with recorded sales?",
        "Compare date ranges, cancellations and unmatched revenue.",
        "Reconcile campaign and sales totals for one month and show unmatched sales separately.",
      ],
    ],
  ),
];
const builders: Tool[] = [
  {
    slug: "automation-opportunity-finder",
    title: "Automation Opportunity Finder",
    c: 3,
    art: 14,
    description: "Rank repetitive tasks by time, effort and risk.",
    audience: "Operations teams",
    action: "Rank tasks",
    minutes: 5,
    method:
      "Divide weekly hours outside exceptions by effort and risk ratings. Higher scores favour low-risk work with fewer barriers. Review dependencies before starting.",
    prompts: [
      "Process and goal",
      "Systems involved",
      "Task, runs/week, minutes/run, exception %, effort (1–5), risk (1–5), dependency",
    ],
    samples: [
      "Orders • reduce admin",
      "Shop and CRM",
      "Copy orders, 60, 5, 10, 2, 1, API access\nUpdate stock, 50, 3, 20, 3, 3, Permissions",
    ],
  },
  {
    slug: "website-health-checker",
    title: "Website Health Checker",
    c: 2,
    art: 2,
    description:
      "Review performance and accessibility findings from your Lighthouse JSON report.",
    audience: "Site owners",
    action: "Review report",
    minutes: 5,
    method:
      "Review category scores and failing audits for the tested URL and device. Scores reflect one lab run. This reader works locally with an existing report.",
    prompts: [
      "Page URL",
      "Lighthouse JSON • export from Chrome DevTools for your chosen device",
    ],
    samples: [
      "https://example.org/",
      '{"requestedUrl":"https://example.org/","fetchTime":"2026-01-01","configSettings":{"formFactor":"mobile"},"categories":{"performance":{"score":0.78}},"audits":{"a":{"score":0,"title":"Reduce unused JavaScript"}}}',
    ],
  },
  {
    slug: "competitor-search-visibility-checker",
    title: "Competitor Search Visibility Checker",
    c: 2,
    art: 15,
    description:
      "Find shared keywords and ranking gaps in a paired search export.",
    audience: "SEO teams",
    action: "Compare rankings",
    minutes: 5,
    method:
      "Compare positions within the same country, date and tracking depth. A gap means only the competitor appeared in the supplied results.",
    prompts: [
      "Your domain",
      "Competitor domain",
      "Country, data source and date",
      "Keyword, your rank, competitor rank (use – for absent)",
    ],
    samples: [
      "example.org",
      "example.net",
      "Ireland • rank tracker • May 2026",
      "office chairs, 7, 3\ndesk chairs, –, 8",
    ],
  },
  {
    slug: "software-stack-cost-calculator",
    title: "Software Stack Cost Calculator",
    c: 4,
    art: 11,
    description:
      "Annualise subscription costs and model unused seat reductions.",
    audience: "Finance and IT leads",
    action: "Review costs",
    minutes: 5,
    method:
      "Multiply each seat price by billed seats and annualise monthly charges. Enter flat plans as one seat and list each invoice line once.",
    prompts: [
      "Subscription, € per seat, monthly/yearly, seats, unused seats, seats to remove",
    ],
    samples: ["CRM, 40, monthly, 10, 3, 2\nHosting, 600, yearly, 1, 0, 0"],
  },
  {
    slug: "b2b-campaign-planner",
    title: "B2B Campaign Planner",
    c: 1,
    art: 8,
    description: "Turn a buyer problem and budget into a campaign schedule.",
    audience: "B2B marketers",
    action: "Plan campaign",
    minutes: 5,
    method:
      "Start with a single buyer problem. Sequence activities across the available weeks with equal spending allowances and a final goal review.",
    prompts: [
      "Target buyer",
      "Buyer problem",
      "Offer",
      "Goal",
      "Duration in weeks",
      "Total budget (€)",
      "Channel, activity, milestone",
    ],
    samples: [
      "Sales directors",
      "Slow follow-up",
      "Pipeline review",
      "12 bookings",
      "6",
      "2400",
      "Email, Send invitation, First booking\nLinkedIn, Publish case study, Review replies",
    ],
  },
  {
    slug: "marketing-budget-allocation-calculator",
    title: "Marketing Budget Allocation Calculator",
    c: 1,
    art: 4,
    description:
      "Split spend into channel budgets and compare monthly and annual totals.",
    audience: "Marketing managers",
    action: "Split budget",
    minutes: 5,
    method:
      "Multiply the period budget by each channel percentage. Monthly figures spread the allocation evenly over the period.",
    prompts: [
      "Total budget (€)",
      "Budget period in months",
      "Channel, allocation %",
    ],
    samples: ["12000", "12", "Search, 60\nSocial, 25\nContent, 15"],
  },
  {
    slug: "utm-link-builder",
    title: "UTM Link Builder",
    c: 1,
    art: 10,
    description:
      "Create a tagged campaign URL while keeping existing query parameters.",
    audience: "Campaign teams",
    action: "Build link",
    minutes: 5,
    method:
      "Use a consistent source, medium and campaign. Matching UTM keys are replaced and blank optional tags removed. Only use public campaign labels.",
    prompts: [
      "Destination URL",
      "Source",
      "Medium",
      "Campaign",
      "Content (optional)",
      "Term (optional)",
    ],
    samples: [
      "https://example.org/shop?lang=en#offers",
      "newsletter",
      "email",
      "spring sale",
      "banner",
      "",
    ],
  },
  {
    slug: "lead-scoring-model-builder",
    title: "Lead Scoring Model Builder",
    c: 0,
    art: 6,
    description: "Test custom qualification rules against a sample lead.",
    audience: "Sales operations teams",
    action: "Test scoring",
    minutes: 5,
    method:
      "Add signed points for matching rules. Scores below nurture stay low priority. Sales starts at its threshold. An unsubscribe overrides routing.",
    prompts: [
      "Minimum nurture score",
      "Minimum sales score",
      "Unsubscribed (yes/no)",
      "Criterion, signed points, matches (yes/no)",
    ],
    samples: [
      "10",
      "30",
      "no",
      "Target industry, 20, yes\nDemo request, 25, yes\nInactive, -10, no",
    ],
  },
  {
    slug: "business-process-mapping-generator",
    title: "Business Process Mapping Generator",
    c: 4,
    art: 5,
    description:
      "Map tasks, decisions and exception paths into a printable flow.",
    audience: "Process owners",
    action: "Map process",
    minutes: 5,
    method:
      "Start at the first row. Link each normal transition and optional exception to a named step or END. Edit the rows to correct the flow.",
    prompts: [
      "Process and purpose",
      "Department",
      "Step, next step or END, exception condition or –, alternative step or –",
    ],
    samples: [
      "Approve orders",
      "Operations",
      "Review, Ship, Missing details, Clarify\nClarify, Review, –, –\nShip, END, –, –",
    ],
  },
  {
    slug: "technology-integration-assessment",
    title: "Technology Integration Assessment",
    c: 4,
    art: 13,
    description:
      "Identify manual handoffs and unreliable connections between systems.",
    audience: "IT and operations leads",
    action: "Assess connections",
    minutes: 5,
    method:
      "Each directed handoff earns one point each for automation, named ownership and reported reliability. The score is the percentage of available points earned.",
    prompts: [
      "Systems (one per line)",
      "From, to, manual/automatic, owner or –, reliable (yes/no)",
    ],
    samples: [
      "Shop\nCRM\nFinance",
      "Shop, CRM, automatic, Sales, yes\nCRM, Finance, manual, –, no",
    ],
  },
  {
    slug: "digital-transformation-roadmap-generator",
    title: "Digital Transformation Roadmap Generator",
    c: 4,
    art: 12,
    description:
      "Sequence digital priorities around dependencies and spending limits.",
    audience: "Business leaders",
    action: "Build roadmap",
    minutes: 5,
    method:
      "List prerequisites first. Divide the planning horizon and budget equally between priorities, with an outcome review before each handover.",
    prompts: [
      "Business size",
      "Current systems",
      "Planning horizon in months",
      "Budget ceiling (€)",
      "Priority, dependency, outcome",
    ],
    samples: [
      "30 staff",
      "Spreadsheets",
      "12",
      "24000",
      "CRM, Data cleanup, Central records\nReporting, CRM, Weekly dashboard",
    ],
  },
  {
    slug: "okr-generator",
    title: "OKR Generator",
    c: 4,
    art: 8,
    description:
      "Draft a team objective and measurable key results with owners.",
    audience: "Team leads",
    action: "Draft OKRs",
    minutes: 5,
    method:
      "Pair a team objective with time-bound changes in measurable outcomes. Include units in metric names and edit each target with its owner.",
    prompts: [
      "Team",
      "Period",
      "Business priority",
      "Metric, baseline or TBD, numeric target, owner or TBD",
    ],
    samples: [
      "Support",
      "Q2",
      "Improve response speed",
      "Response time (hours), 12, 4, Service lead\nResolved tickets (%), TBD, 90, TBD",
    ],
  },
].map(({ c, ...spec }) => ({
  ...spec,
  category: categories[c],
  service: c === 0 ? systems : strategy,
  fields: [],
  calculate: () => {
    throw new Error("Use the worksheet for text inputs");
  },
}));
export const tools: Tool[] = [
  {
    slug: "revenue-leakage-calculator",
    title: "Revenue Leakage Calculator",
    category: categories[0],
    art: 0,
    description: "Estimate what missed enquiries could be costing you.",
    audience: "Business owners and sales managers",
    action: "Calculate leakage",
    minutes: 2,
    service: systems,
    fields: [
      field(
        "Monthly enquiries",
        "How many enquiries do you receive each month?",
        "Include calls, emails, referrals and website enquiries. Count each opportunity once.",
        100,
        500,
      ),
      pct(
        "Missed enquiries",
        "What share of enquiries go unanswered?",
        "For example, 20 missed out of 100 enquiries is 20%.",
        20,
      ),
      pct(
        "Close rate",
        "What share of comparable enquiries become sales?",
        "Use enquiries you actually followed up. Five sales from 20 enquiries is 25%.",
        25,
      ),
      deal,
      pct(
        "Recovery rate",
        "What share of missed enquiries could you recover?",
        "If you could reach 5 out of every 10 missed enquiries, enter 50%.",
        50,
      ),
    ],
    method:
      "Annual revenue at risk equals monthly enquiries × missed share × close rate × deal value × 12. Recovery applies your chosen share to that estimate. It assumes missed enquiries convert like comparable ones and volumes stay steady.",
    calculate: ([e, m, c, d, r]) => {
      const missed = (e * m) / 100,
        risk = ((missed * c) / 100) * d * 12,
        recovered = (risk * r) / 100;
      return {
        headline: ["Potential annual recovery", recovered, "€"],
        sub: ["Monthly recovery", recovered / 12, "€"],
        rows: [
          ["Annual revenue at risk", risk, "€"],
          ["Potential recovery", recovered, "€"],
          ["Missed per month", missed],
        ],
        chart: [
          ["At risk", risk],
          ["Recoverable", recovered],
        ],
        actions: [
          "Review unassigned enquiries and agree who follows up. Compare the next month’s recovery with your estimate.",
        ],
      };
    },
  },
  {
    slug: "crm-health-assessment",
    title: "CRM Health Assessment",
    category: categories[0],
    art: 1,
    description: "Find gaps in your CRM and get three priority actions.",
    audience: "Sales leaders and CRM managers",
    action: "Assess your CRM",
    minutes: 5,
    service: systems,
    fields: crm.map(([label, q, hint], i) =>
      field(label, q, hint, [3, 3, 1, 2, 3][i], 4, "score", 4),
    ),
    method:
      "Rate all five practices based on the last 90 days. Never, rarely, sometimes, usually and always score 0, 25, 50, 75 and 100. The overall score is the equal-weight mean. The three lowest scores guide the review, with ties in question order. This is a self-assessment without peer benchmarks.",
    calculate: (v) => {
      const scores = v.map((n) => n * 25),
        order = scores.map((_, i) => i).sort((a, b) => scores[a] - scores[b]);
      return {
        headline: [
          "CRM health score",
          scores.reduce((a, b) => a + b) / 5,
          "/ 100",
        ],
        sub: ["Practices reviewed", 5],
        rows: scores.map((n, i) => [crm[i][0], n, "/ 100"]),
        chart: scores.map((n, i) => [crm[i][0], n]),
        ceiling: 100,
        actions: order.slice(0, 3).map((i) => crm[i][3]),
      };
    },
  },
  {
    slug: "website-conversion-calculator",
    title: "Website Conversion Calculator",
    category: categories[2],
    art: 2,
    description: "See how a change in conversion could affect sales.",
    audience: "Website owners and marketing teams",
    action: "Compare conversions",
    minutes: 2,
    service: strategy,
    fields: [
      field(
        "Monthly visitors",
        "How many people visit your site each month?",
        "Use unique visitors for a typical month.",
        10000,
        50000,
      ),
      pct(
        "Current enquiry rate",
        "What share of visitors enquire today?",
        "Divide enquiries by visitors and multiply by 100.",
        1.5,
      ),
      pct(
        "Target enquiry rate",
        "What enquiry rate would you like to test?",
        "Enter a scenario, even if it is lower than today’s rate.",
        2.5,
      ),
      pct(
        "Lead-to-sale rate",
        "How often do enquiries turn into sales?",
        "Use sales won from a comparable group of website leads.",
        20,
      ),
      { ...deal, example: 2000 },
    ],
    method:
      "Visitors × enquiry rate gives monthly enquiries. Multiply the change in enquiries by the lead-to-sale rate and deal value for monthly revenue change. Traffic, sales mix and close rate are held constant.",
    calculate: ([v, c, t, s, d]) => {
      const now = (v * c) / 100,
        target = (v * t) / 100,
        delta = target - now,
        revenue = ((delta * s) / 100) * d;
      return {
        headline: ["Monthly revenue change", revenue, "€"],
        sub: ["Monthly enquiry change", delta],
        rows: [
          ["Current enquiries", now],
          ["Target enquiries", target],
          ["Target customers", (target * s) / 100],
          ["Annual revenue change", revenue * 12, "€"],
        ],
        chart: [
          ["Current", now],
          ["Target", target],
        ],
        actions: [
          "Track enquiries from one high-traffic page through to closed sales before changing your target.",
        ],
      };
    },
  },
  {
    slug: "automation-roi-calculator",
    title: "Automation ROI Calculator",
    category: categories[3],
    art: 3,
    description:
      "Estimate recovered hours, staff time value and first-year return.",
    audience: "Operations managers and team leads",
    action: "Estimate time savings",
    minutes: 3,
    service: strategy,
    fields: [
      field(
        "Employees",
        "How many employees do this task?",
        "Count only people who regularly perform the work.",
        10,
        100,
      ),
      field(
        "Hours per person / week",
        "How long does each person spend each week?",
        "Enter weekly hours per person. Half an hour is 0.5.",
        5,
        40,
        "h",
        168,
      ),
      field(
        "Hourly cost",
        "What does one hour of staff time cost?",
        "Include wages, employer costs and benefits.",
        30,
        150,
        "€",
      ),
      field(
        "Working weeks",
        "How many weeks a year is the task performed?",
        "Allow for holidays and seasonal downtime.",
        48,
        52,
        "weeks",
        52,
      ),
      pct(
        "Time saved",
        "How much of the task could be automated?",
        "Allow for human review and exceptions.",
        50,
      ),
      field(
        "Setup cost",
        "What would implementation cost?",
        "Use zero to omit setup costs.",
        0,
        50000,
        "€",
      ),
      field(
        "Monthly running cost",
        "What would automation cost each month?",
        "Include licences and support. Use zero to omit.",
        0,
        2000,
        "€",
      ),
    ],
    method:
      "Annual effort equals employees × weekly hours × working weeks. Apply the saved share and hourly cost to value recovered time. First-year return is time value less setup and 12 months of running costs, divided by those costs. Zero cost makes return undefined. Capacity is not guaranteed cash savings.",
    calculate: ([n, h, c, w, s, i, o]) => {
      const before = n * h * w,
        saved = (before * s) / 100,
        value = saved * c,
        cost = i + 12 * o;
      return {
        headline: ["Annual time value", value, "€"],
        sub: ["Hours recovered", saved, "h"],
        rows: [
          ["Annual effort before", before, "h"],
          ["Annual effort after", before - saved, "h"],
          ["First-year costs", cost, "€"],
          ["Net time value", value - cost, "€"],
          ["Time-value ROI", cost ? ((value - cost) / cost) * 100 : null, "%"],
        ],
        chart: [
          ["Before", before],
          ["After", before - saved],
        ],
        actions: [
          "Time a small pilot including exceptions. Confirm how the team will use the hours before committing to a budget.",
        ],
      };
    },
  },
  {
    slug: "marketing-roi-calculator",
    title: "Marketing ROI Calculator",
    category: categories[1],
    art: 4,
    description: "Measure the contribution left after marketing spend.",
    audience: "Marketing directors and finance teams",
    action: "Calculate marketing ROI",
    minutes: 2,
    service: "/book-a-call",
    fields: [
      field(
        "Attributed revenue",
        "How much revenue came from this campaign?",
        "Use one reporting period for revenue and spend. Avoid counting a sale twice.",
        50000,
        200000,
        "€",
      ),
      pct(
        "Gross margin",
        "What is the gross margin on those sales?",
        "Subtract direct costs from revenue, then divide by revenue and multiply by 100.",
        60,
      ),
      field(
        "Marketing spend",
        "What did you spend on marketing?",
        "Include advertising, agency fees and campaign production for the same period.",
        10000,
        50000,
        "€",
      ),
    ],
    method:
      "Attributed revenue × gross margin gives gross profit. Subtract marketing spend for contribution before other overheads. ROI is contribution divided by spend. Revenue divided by spend is a separate multiple. Both ratios are undefined at zero spend. Attribution is an estimate.",
    calculate: ([r, g, m]) => {
      const gross = (r * g) / 100,
        net = gross - m;
      return {
        headline: ["Marketing ROI", m ? (net / m) * 100 : null, "%"],
        sub: ["Contribution", net, "€"],
        rows: [
          ["Gross profit", gross, "€"],
          ["Marketing spend", m, "€"],
          ["Revenue to spend", m ? r / m : null, "×"],
        ],
        chart: [
          ["Gross profit", gross],
          ["Spend", m],
        ],
        actions: [
          "Check attributed sales against CRM records and include all campaign costs before comparing channels.",
        ],
      };
    },
  },
  {
    slug: "operational-efficiency-calculator",
    title: "Operational Efficiency Calculator",
    category: categories[4],
    art: 5,
    description: "Model how reducing rework could free up capacity.",
    audience: "Operations directors and team leads",
    action: "Review capacity",
    minutes: 3,
    service: strategy,
    fields: [
      field(
        "Available hours",
        "How many staff hours are available weekly?",
        "Add working hours across the whole team.",
        400,
        2000,
        "h",
      ),
      field(
        "Core work",
        "How many hours go to core work?",
        "Include direct work for customers and essential production.",
        280,
        2000,
        "h",
      ),
      field(
        "Administration",
        "How many hours go to administration?",
        "Count routine support work separately from rework.",
        80,
        2000,
        "h",
      ),
      field(
        "Rework",
        "How many hours go to correcting work?",
        "Include errors, repeat entry and fixes. Avoid overlaps with other categories.",
        40,
        2000,
        "h",
      ),
      pct(
        "Rework reduction",
        "What share of rework could you prevent?",
        "Base the estimate on a change you can test.",
        50,
      ),
      pct(
        "Redeployment",
        "What share of freed hours could go to core work?",
        "Allow for scheduling constraints and other responsibilities.",
        100,
      ),
    ],
    check: ([total, c, a, r]) =>
      c + a + r > total + 1e-6
        ? "Core work, administration and rework exceed the available hours. Adjust the weekly totals."
        : "",
    method:
      "Core work share is core hours divided by available hours. Reduce rework by your chosen percentage and add only the redeployed share to core work. Other hours remain unallocated. Shares are undefined when no time is available.",
    calculate: ([t, c, a, r, s, p]) => {
      const saved = (r * s) / 100,
        used = (saved * p) / 100;
      return {
        headline: ["Weekly capacity freed", saved, "h"],
        sub: ["Moved to core work", used, "h"],
        rows: [
          ["Current core share", t ? (c / t) * 100 : null, "%"],
          ["Potential core share", t ? ((c + used) / t) * 100 : null, "%"],
          ["Remaining rework", r - saved, "h"],
          ["Initially unallocated", Math.max(0, t - c - a - r), "h"],
        ],
        chart: [
          ["Current core", c],
          ["Potential core", c + used],
        ],
        ceiling: t,
        actions: [
          "Identify the most frequent source of rework and measure actual hours saved over the next four weeks.",
        ],
      };
    },
  },
  ...calculators,
  ...assessments,
  ...builders,
];
export function errorFor(f: Field, v: string) {
  if (f.optional && v === "") return "";
  if (!v.trim()) return "Enter an answer.";
  const n = Number(v);
  if (
    !/^\d*\.?\d+$/.test(v) ||
    !Number.isFinite(n) ||
    n < 0 ||
    n > f.max ||
    (f.whole && !Number.isInteger(n))
  )
    return (
      "Enter " +
      (f.whole ? "a whole number" : "a number") +
      " from 0 to " +
      numberText(f.max) +
      "."
    );
  if ((v.split(".")[1]?.length ?? 0) > 2)
    return "Use up to two decimal places.";
  return "";
}
export function evaluate(tool: Tool, values: string[]) {
  if (tool.prompts) return null;
  if (tool.fields.some((f, i) => errorFor(f, values[i] ?? ""))) return null;
  const v = values.map((value) => (value === "" ? NaN : Number(value)));
  return tool.check?.(v) ? null : tool.calculate(v);
}
