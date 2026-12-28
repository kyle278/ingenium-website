import test from "node:test";
import assert from "node:assert/strict";
import {
  tools,
  categories,
  evaluate,
  errorFor,
  grades,
  format,
} from "../lib/business-tools.ts";

const result = (slug, values) => {
  const t = tools.find((tool) => tool.slug === slug);
  return evaluate(
    t,
    values ? values.map(String) : t.fields.map((f) => String(f.example)),
  );
};
test("every published tool has a distinct route and a valid example", () => {
  assert.equal(tools.length, 28);
  assert.equal(new Set(tools.map((t) => t.slug)).size, tools.length);
  for (const tool of tools) {
    assert.ok(categories.includes(tool.category));
    if (tool.prompts) continue;
    assert.ok(result(tool.slug));
    assert.equal(evaluate(tool, []), null);
    for (const f of tool.fields) {
      for (const invalid of [
        "",
        "-1",
        "1e309",
        "Infinity",
        "NaN",
        " ",
        String(f.max + 1),
      ])
        assert.equal(
          Boolean(errorFor(f, invalid)),
          !(f.optional && invalid === ""),
        );
      assert.equal(errorFor(f, "0"), "");
      if (f.whole) assert.ok(errorFor(f, "1.5"));
      if (f.unit === "%") assert.ok(errorFor(f, "100.01"));
    }
  }
});
test("sales targets round up each stage and expose zero conversion rates", () => {
  const slug = "sales-funnel-calculator";
  assert.deepEqual(
    result(slug).rows.map((r) => r[1]),
    [200, 80, 20, 150],
  );
  assert.equal(result(slug).sub[1], 50);
  assert.equal(result(slug, [10, 3, 60, 60, 0]).headline[1], 12);
  assert.equal(result(slug, [0.3, 0.1, 100, 100, 5]).sub[1], -2);
  for (const inputs of [
    [10, 0, 50, 50, 1],
    [10, 5, 0, 50, 1],
    [10, 5, 50, 0, 1],
  ])
    assert.equal(result(slug, inputs).headline[1], null);
});
test("response times alone do not generate revenue", () => {
  const slug = "lead-response-cost-calculator";
  assert.equal(result(slug).headline[1], 18000);
  assert.equal(result(slug, [120, 8, 1, 15, 15, 3000]).headline[1], 0);
  assert.equal(result(slug, [120, 8, 1, 20, 15, 3000]).headline[1], -18000);
});
test("acquisition costs allow missing profit, but never divide by zero", () => {
  const slug = "customer-acquisition-cost-calculator";
  assert.equal(result(slug).headline[1], 500);
  assert.equal(result(slug).rows.at(-1)[1], 4);
  assert.equal(result(slug, [8000, 4000, 24, ""]).rows.length, 3);
  assert.equal(result(slug, [8000, 4000, 0, ""]).headline[1], null);
  assert.equal(result(slug, [0, 0, 24, 500]).rows.at(-1)[1], null);
});
test("LTV uses gross profit and the same period for payback", () => {
  const slug = "customer-lifetime-value-calculator";
  assert.equal(result(slug).headline[1], 4200);
  assert.equal(result(slug).sub[1], 7);
  assert.equal(result(slug).rows.at(-1)[1], 600 / 175);
  assert.equal(result(slug, [250, 0, 24, 600]).rows.at(-1)[1], null);
  assert.equal(result(slug, [250, 70, 24, 0]).sub[1], null);
});
test("email funnel models repeated sends and no campaigns", () => {
  const slug = "email-marketing-revenue-calculator";
  assert.equal(result(slug).headline[1], 18000);
  assert.deepEqual(
    result(slug).rows.map((r) => r[1]),
    [80000, 2400, 120, 4500],
  );
  assert.equal(result(slug, [20000, 0, 3, 5, 150]).rows.at(-1)[1], null);
});
test("data entry converts minutes to hours before applying reduction", () => {
  const o = result("manual-data-entry-cost-calculator");
  assert.equal(o.headline[1], 30000);
  assert.equal(o.sub[1], 18000);
  assert.deepEqual(
    o.rows.map((r) => r[1]),
    [1200, 480, 720, 25],
  );
});
for (const t of tools.filter(
  (t) => t.fields[0]?.unit === "score" && t.slug !== "crm-health-assessment",
)) {
  test(
    t.title + " scores complete answers and prioritises weak practices",
    () => {
      const all = (n) => t.fields.map(() => n);
      const high = result(t.slug, all(4));
      assert.equal(high.headline[1], high.ceiling);
      assert.equal(result(t.slug, all(4).slice(1)), null);
      assert.equal(
        result(t.slug, all(0)).headline[1],
        high.ceiling === 5 ? 1 : 0,
      );
      const weak = all(4);
      weak[weak.length - 1] = 0;
      const o = result(t.slug, weak);
      assert.equal(o.actions.length, 3);
      assert.notEqual(o.actions[0], high.actions[0]);
      assert.deepEqual(
        o.chart.map((c) => c[1]),
        o.rows.map((r) => r[1]),
      );
      if (high.ceiling === 5)
        assert.match(result(t.slug, all(2)).sub[0], /Connected/);
    },
  );
}
test("recovery uses all five inputs including explicit recovery share", () => {
  const slug = "revenue-leakage-calculator";
  const o = result(slug);
  assert.equal(o.headline[1], 150000);
  assert.equal(o.sub[1], 12500);
  assert.deepEqual(
    o.chart.map((row) => row[1]),
    [300000, 150000],
  );
  assert.equal(result(slug, [100, 20, 25, 5000, 0]).headline[1], 0);
  assert.equal(result(slug, [100, 20, 25, 5000, 100]).headline[1], 300000);
});
test("CRM requires five answers and recommends the weakest area first", () => {
  const slug = "crm-health-assessment";
  assert.equal(grades.length, 5);
  assert.equal(result(slug, [4, 4, 4, 4]), null);
  assert.equal(result(slug, [4, 4, 4, 4, 4]).headline[1], 100);
  assert.equal(result(slug, [0, 0, 0, 0, 0]).headline[1], 0);
  assert.equal(result(slug).headline[1], 60);
  assert.match(result(slug).actions[0], /owner/);
});
test("conversion changes can be negative and are calculated before rounding", () => {
  const slug = "website-conversion-calculator";
  assert.equal(result(slug).headline[1], 40000);
  assert.equal(result(slug, [10000, 2.5, 1.5, 20, 2000]).headline[1], -40000);
  assert.equal(result(slug, [1, 0, 1.5, 20, 2000]).headline[1], 6);
});
test("automation applies working weeks and distinguishes value from costs", () => {
  const slug = "automation-roi-calculator";
  const o = result(slug);
  assert.equal(o.sub[1], 1200);
  assert.equal(o.headline[1], 36000);
  assert.deepEqual(
    o.chart.map((row) => row[1]),
    [2400, 1200],
  );
  assert.equal(o.rows.at(-1)[1], null);
  assert.equal(
    result(slug, [10, 5, 30, 48, 50, 6000, 1000]).rows.at(-1)[1],
    100,
  );
});
test("marketing ROI accounts for margin and handles zero spend", () => {
  const slug = "marketing-roi-calculator";
  assert.equal(result(slug).headline[1], 200);
  assert.equal(result(slug).sub[1], 20000);
  assert.equal(result(slug, [200, 50, 0]).headline[1], null);
  assert.equal(format(null, "%"), "N/A");
});
test("rework savings are bounded by available time and redeployment", () => {
  const slug = "operational-efficiency-calculator";
  assert.equal(result(slug, [100, 80, 20, 20, 50, 100]), null);
  assert.equal(result(slug, [0, 0, 0, 0, 0, 0]).rows[0][1], null);
  assert.equal(result(slug).rows[1][1], 75);
  assert.equal(result(slug, [400, 280, 80, 40, 50, 50]).sub[1], 10);
});
