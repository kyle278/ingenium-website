import test from "node:test";
import assert from "node:assert/strict";
import { tools } from "../lib/business-tools.ts";
import { worksheet } from "../lib/tool-worksheets.ts";
for (const tool of tools.filter(t => t.prompts)) {
 test(tool.title+" has a working example and rejects blank inputs",()=>{
   assert.equal(tool.prompts.length,tool.samples.length);
   assert.ok(worksheet(tool.slug,tool.samples).length>1);
   assert.throws(()=>worksheet(tool.slug,tool.prompts.map(()=>"")));
 });
}
test("guardrails for public worksheets",()=>{
 assert.throws(()=>worksheet("marketing-budget-allocation-calculator",["100","3","Email,101"]));
 assert.throws(()=>worksheet("business-process-mapping-generator",["Order","Sales","Start,Start,-,-"]));
 assert.throws(()=>worksheet("software-stack-cost-calculator",["CRM,12,monthly,10,3,4"]));
 assert.throws(()=>worksheet("utm-link-builder",["javascript:alert(1)","a","b","c"]));
 assert.equal(worksheet("utm-link-builder",["https://example.org/?a=b#top","a","b","a b"])[0],"https://example.org/?a=b&utm_source=a&utm_medium=b&utm_campaign=a+b#top");
 assert.match(worksheet("lead-scoring-model-builder",["1","2","yes","Fit,30,yes"])[0],/Suppressed/);
 assert.throws(()=>worksheet("website-health-checker",["https://example.org","{}"]));
});
