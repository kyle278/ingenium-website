function check(ok: unknown, msg: string): asserts ok {
  if (!ok) throw Error(msg);
}
function num(s: string, min = 0, max = 1e9, whole = false) {
  const n = Number(s);
  check(
    /^-?\d+(\.\d+)?$/.test(s) &&
      n >= min &&
      n <= max &&
      (!whole || Number.isInteger(n)),
    "Use " +
      (whole ? "a whole number" : "a number") +
      " from " +
      min +
      " to " +
      max +
      " instead of " +
      s.slice(0, 30),
  );
  return n;
}
const int = (s: string, min = 0, max = 1e6) => num(s, min, max, true);
function yes(s: string) {
  check(/^(yes|no)$/i.test(s), "Use yes or no.");
  return s.toLowerCase() === "yes";
}
const dash = (s: string) => /^[-–—]$/.test(s);
const money = (n: number) =>
  n.toLocaleString("en-IE", { style: "currency", currency: "EUR" });
function web(s: string) {
  check(
    /^https?:\/\/[^/\s]/i.test(s) && URL.canParse(s),
    "Enter a complete HTTP or HTTPS address.",
  );
  const url = new URL(s);
  check(!url.username && !url.password, "Remove credentials from the URL.");
  return url;
}
function lines(s: string) {
  return s
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean);
}
function table(s: string, size: number) {
  const seen = new Set<string>();
  return lines(s).map((line, i) => {
    const row = line.split(",").map((x) => x.trim());
    check(
      row.length === size && row.every(Boolean),
      "Row " + (i + 1) + " needs " + size + " comma-separated values.",
    );
    const key = (size === 5 ? row.slice(0, 2).join(",") : row[0]).toLowerCase();
    check(!seen.has(key), "Remove duplicate entries for " + key + ".");
    seen.add(key);
    return row;
  });
}
type Audit = { score: number | null; title: string; displayValue?: string };
export function worksheet(slug: string, inputs: string[]): string[] {
  const values = inputs.map((x) => x.trim());
  check(
    values
      .slice(0, slug === "utm-link-builder" ? 4 : values.length)
      .every(Boolean),
    "Complete the required fields to see your results.",
  );
  const [a, b, c, d, e, f, g] = values;
  switch (slug) {
    case "utm-link-builder": {
      const url = web(a);
      check(
        !/(email|token|password|api_key|secret)=/i.test(a),
        "Remove personal data and secrets from the destination.",
      );
      const tags = ["source", "medium", "campaign", "content", "term"].map(
        (key, i) => {
          const value = values[i + 1] || "";
          check(
            !/@|https?:|(?:\d[\s-]*){8}|(?:token|secret|password|key)=/i.test(
              value,
            ),
            "Use public labels without personal details, links or credentials.",
          );
          const name = "utm_" + key;
          if (value) url.searchParams.set(name, value);
          else url.searchParams.delete(name);
          return value ? name + " → " + value : "";
        },
      );
      return [url.href, ...tags.filter(Boolean)];
    }
    case "software-stack-cost-calculator": {
      let total = 0,
        saved = 0;
      const items = table(a, 6).map(
        ([name, price, period, seats, unused, cut]) => {
          check(
            /^(monthly|yearly)$/i.test(period),
            "Specify monthly or yearly billing.",
          );
          const cost =
            num(price) * (period.toLowerCase() === "monthly" ? 12 : 1);
          const annual = cost * int(seats, 1),
            saving = cost * int(cut, 0, int(unused, 0, +seats));
          total += annual;
          saved += saving;
          return (
            name +
            " · " +
            money(annual / 12) +
            "/month · " +
            money(annual) +
            "/year · potential reduction " +
            money(saving)
          );
        },
      );
      return [
        money(total) + "/year · " + money(total / 12) + "/month",
        "Annual reduction " +
          money(saved) +
          " → revised spend " +
          money(total - saved),
        ...items,
      ];
    }
    case "marketing-budget-allocation-calculator": {
      const monthly = num(a) / int(b, 1, 1200);
      let sum = 0;
      const items = table(c, 2).map(([name, p]) => {
        sum += num(p, 0, 100);
        const value = (monthly * +p) / 100;
        return (
          name +
          " · " +
          money(value * +b) +
          " total · " +
          money(value) +
          "/month · " +
          money(value * 12) +
          "/year"
        );
      });
      check(
        Math.abs(sum - 100) < 1e-8,
        "Allocate exactly 100%. Current total " + sum + "%.",
      );
      return [
        money(monthly) + "/month · " + money(monthly * 12) + "/year",
        ...items,
      ];
    }
    case "lead-scoring-model-builder": {
      const low = int(a, -1e6),
        high = int(b, low + 1);
      let score = 0;
      const rules = table(d, 3).map(([name, points, match]) => {
        const n = int(points, -1e5, 1e5) * (yes(match) ? 1 : 0);
        score += n;
        return name + " · " + n;
      });
      return [
        (yes(c)
          ? "Suppressed • do not contact"
          : score >= high
            ? "Sales"
            : score >= low
              ? "Nurture"
              : "Low priority") +
          " · " +
          score +
          " points",
        ...rules,
      ];
    }
    case "automation-opportunity-finder": {
      const tasks = table(c, 7).map(
        ([name, runs, minutes, exceptions, effort, risk, dependency]) => {
          const hours =
            (int(runs) * num(minutes) * (1 - num(exceptions, 0, 100) / 100)) /
            60;
          return {
            score: hours / int(effort, 1, 5) / int(risk, 1, 5),
            text:
              name +
              " · " +
              hours.toFixed(2) +
              " h/week · effort " +
              effort +
              "/5 · risk " +
              risk +
              "/5 · requires " +
              dependency,
          };
        },
      );
      return [
        a + " • " + b,
        ...tasks
          .sort((x, y) => y.score - x.score)
          .map(
            (t, i) => i + 1 + ". " + t.text + " · score " + t.score.toFixed(2),
          ),
      ];
    }
    case "okr-generator":
      return [
        a + " • " + b + " • " + c,
        ...table(d, 4).map(([metric, start, target, owner], i) => {
          const n = num(target, -1e9);
          if (start.toUpperCase() !== "TBD")
            check(
              num(start, -1e9) !== n,
              "Choose a target different from the baseline.",
            );
          return (
            "KR " +
            (i + 1) +
            " · " +
            metric +
            " from " +
            start +
            " to " +
            target +
            " by " +
            b +
            " · " +
            owner
          );
        }),
      ];
    case "business-process-mapping-generator": {
      const rows = table(c, 4),
        steps = new Set(rows.map((r) => r[0]));
      check(
        !steps.has("END") && rows.length <= 200,
        "Reserve END for the exit and use up to 200 steps.",
      );
      const reachable = new Set([rows[0][0]]),
        ends = new Set(["END"]);
      const edges = rows.map(([name, next, condition, alt]) => {
        check(
          dash(condition) === dash(alt),
          "Include both exception and alternative, or use two dashes.",
        );
        const targets = dash(alt) ? [next] : [next, alt];
        check(
          targets.every((x) => steps.has(x) || x === "END"),
          "Check destinations from " + name + ".",
        );
        return { name, targets };
      });
      for (let i = 0; i < rows.length; i++)
        for (const { name, targets } of edges) {
          if (reachable.has(name)) targets.forEach((t) => reachable.add(t));
          if (targets.some((t) => ends.has(t))) ends.add(name);
        }
      check(
        rows.every(([name]) => reachable.has(name) && ends.has(name)),
        "Connect all steps from the start with a path to END.",
      );
      return [
        a + " • " + b + " • Start → " + rows[0][0],
        ...rows.map(
          ([name, next, cond, alt]) =>
            name +
            " → " +
            next +
            (dash(alt) ? "" : "\n↳ If " + cond + " → " + alt),
        ),
      ];
    }
    case "technology-integration-assessment": {
      const systems = new Set(lines(a));
      let points = 0,
        manual = 0;
      const links = table(b, 5).map(([from, to, type, owner, reliable]) => {
        check(
          systems.has(from) && systems.has(to) && from !== to,
          "Use two different systems from your inventory.",
        );
        check(
          ["manual", "automatic"].includes(type),
          "Use manual or automatic.",
        );
        if (type === "manual") manual++;
        const issues = [
          !yes(reliable) && "Check failures",
          dash(owner) && "Assign owner",
          type === "manual" && "Review manual handoff",
        ].filter(Boolean);
        points += 3 - issues.length;
        return {
          issues,
          text:
            from +
            " → " +
            to +
            " · " +
            (issues.join(" • ") || "Maintain monitoring"),
        };
      });
      return [
        Math.round((points * 100) / (3 * links.length)) +
          "/100 · " +
          systems.size +
          " systems · " +
          links.length +
          " connections · " +
          manual +
          " manual",
        ...links
          .sort((x, y) => y.issues.length - x.issues.length)
          .map((x) => x.text),
      ];
    }
    case "b2b-campaign-planner":
    case "digital-transformation-roadmap-generator": {
      const campaign = slug.startsWith("b2b");
      const rows = table(campaign ? g : e, 3),
        unit = campaign ? "Week" : "Month",
        duration = int(campaign ? e : c, 1, 1200),
        budget = num(campaign ? f : d);
      return [
        campaign ? a + " • " + b + " → " + c : a + " • " + b,
        ...rows.map(
          ([name, task, outcome], i) =>
            unit +
            " " +
            (1 + Math.floor((i * duration) / rows.length)) +
            " · " +
            name +
            " · " +
            money(budget / rows.length) +
            "\n" +
            (campaign ? "Activity" : "Dependency") +
            " • " +
            task +
            "\nReview • " +
            outcome,
        ),
        campaign
          ? "Week " + duration + " • measure against " + d
          : "Month " + duration + " • review all outcomes before expanding",
      ];
    }
    case "competitor-search-visibility-checker": {
      const host = (s: string) =>
        web(s.includes("://") ? s : "https://" + s).hostname.replace(
          /^www\./,
          "",
        );
      check(host(a) !== host(b), "Compare two distinct domains.");
      let gaps = 0,
        shared = 0;
      const items = table(d, 3).map(([term, x, y]) => {
        if (!dash(x)) int(x, 1);
        if (!dash(y)) int(y, 1);
        const label = dash(x)
          ? dash(y)
            ? "Neither"
            : "Gap"
          : dash(y)
            ? "Only you"
            : "Shared";
        if (label === "Gap") gaps++;
        if (label === "Shared") shared++;
        return label + " · " + term + " · " + x + " vs " + y;
      });
      return [
        gaps + " gaps · " + shared + " shared · " + items.length + " tracked",
        a + " vs " + b + " • " + c,
        ...items,
      ];
    }
    case "website-health-checker": {
      const url = web(a);
      let report: {
        requestedUrl: string;
        finalUrl: string;
        fetchTime: string;
        configSettings?: { formFactor: string };
        categories: Record<string, Audit>;
        audits: Record<string, Audit>;
      };
      try {
        report = JSON.parse(b);
      } catch {
        throw Error("Choose a valid Lighthouse JSON export.");
      }
      check(
        report?.categories &&
          report.audits &&
          [report.requestedUrl, report.finalUrl].includes(url.href),
        "Use a Lighthouse report matching the page URL.",
      );
      const scores = Object.entries(report.categories)
        .filter(([, v]) => typeof v.score === "number")
        .map(
          ([k, v]) => k + " · " + Math.round(Number(v.score) * 100) + "/100",
        );
      check(scores.length, "No scored categories found.");
      return [
        url.hostname +
          " • " +
          (report.configSettings?.formFactor || "Device unknown") +
          " • " +
          (report.fetchTime || "Date unknown"),
        ...scores,
        ...["largest-contentful-paint", "cumulative-layout-shift"].flatMap(
          (k) =>
            report.audits[k]?.displayValue
              ? [k + " · " + report.audits[k].displayValue]
              : [],
        ),
        ...Object.values(report.audits)
          .filter(
            (v) => typeof v.score === "number" && v.score < 0.9 && v.title,
          )
          .slice(0, 12)
          .map((v) => "Review • " + v.title),
      ];
    }
    default:
      throw Error("Unknown worksheet.");
  }
}
