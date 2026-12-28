import { test } from "node:test";
import assert from "node:assert/strict";
import { tools } from "../lib/business-tools.ts";
import { guides } from "../lib/tool-guides.ts";

test("every public tool has distinct search copy and a specific example", () => {
  assert.deepEqual(Object.keys(guides).sort(), tools.map((t) => t.slug).sort());
  for (const key of [
    "title",
    "description",
    "question",
    "example",
    "followUp",
  ]) {
    const values = Object.values(guides).map((g) => g[key].trim());
    assert.ok(values.every(Boolean));
    assert.equal(new Set(values).size, tools.length);
  }
});
test("related links cover the catalogue without self links or missing routes", () => {
  const slugs = tools.map((t) => t.slug);
  const incoming = new Set();
  for (const slug of slugs) {
    const links = guides[slug].related;
    assert.equal(new Set(links).size, 2);
    for (const link of links) {
      assert.notEqual(link, slug);
      assert.ok(slugs.includes(link));
      incoming.add(link);
    }
  }
  assert.deepEqual(incoming, new Set(slugs));
});
