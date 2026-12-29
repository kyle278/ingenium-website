import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";

const modules = {};
for (const name of ["current-projects", "project-status", "website-studies", "project-briefs", "portfolio", "portfolio-filters"]) {
  const file = new URL("../lib/" + name + ".ts", import.meta.url);
  const compiled = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
  });
  const exports = {};
  vm.runInNewContext(compiled.outputText, {exports, URL, URLSearchParams, require: id => modules[id]});
  modules["./" + name] = exports;
}
const {showcaseProjects} = modules["./current-projects"];
const {websiteStudies} = modules["./website-studies"];
const {projectPathFor} = modules["./project-status"];

test("every website card has exactly one authored internal destination", () => {
  const paths = new Set(websiteStudies.map(entry => entry.path));
  paths.add("/case-studies/farrell-quote-form");
  assert.equal(paths.size, showcaseProjects.length);
  for (const project of showcaseProjects) {
    assert.ok(paths.has(projectPathFor(project.slug)), project.slug);
  }
  for (const entry of websiteStudies) {
    assert.ok(paths.has(projectPathFor(entry.related)), entry.related);
    assert.notEqual(entry.related,entry.project.slug);
    assert.ok(entry.steps.length >= 2 && entry.answer && entry.question);
  }
});
test("website project copy is distinct and sample and unfinished projects retain their labels", () => {
  for (const key of ["summary","title","question"]) {
    assert.equal(new Set(websiteStudies.map(entry => entry[key])).size, websiteStudies.length);
  }
  assert.equal(websiteStudies.find(entry => entry.project.slug === "taking-care-of-beauty").badge,"Sample");
  assert.equal(websiteStudies.find(entry => entry.project.slug === "attic-jiu-jitsu").badge,"WIP");
  assert.equal(websiteStudies.find(entry => entry.project.slug === "nitro-sports-supplements").badge,null);
});

test("every website project has specific evidence and distinct buyer questions", () => {
  const { projectBriefs } = modules["./project-briefs"];
  const questions = new Set();
  for (const project of showcaseProjects) {
    const brief = projectBriefs[project.slug];
    assert.ok(brief?.sections.length && brief.questions.length >= 3, project.slug);
    for (const [question, answer] of brief.questions) {
      assert.ok(!questions.has(question) && answer.trim(), question);
      questions.add(question);
    }
  }
  const nitro = websiteStudies.find(s => s.project.slug === "nitro-sports-supplements");
  assert.match(nitro.title, /custom POS/);
  assert.match(nitro.summary, /SumUp/);
  assert.match(nitro.summary, /share stock/);
});

const {portfolio,selectWork,matchServices} = modules["./portfolio"];
test("the project grid includes each website and the CRM once with usable tags and paths",()=>{
  assert.equal(portfolio.length,showcaseProjects.length+1);
  assert.equal(new Set(portfolio.map(p=>p.href)).size,portfolio.length);
  assert.equal(portfolio[0].slug,"carlow-hearing");
  assert.ok(portfolio.every(p=>p.tags.length && p.industries.length && p.description.length<=110));
  for (const project of showcaseProjects) {
    assert.ok(portfolio.find(item=>item.slug===project.slug)?.tags.includes("website"));
  }
});
test("project services combine with search, industry and ordering",()=>{
  const results = (tags=[],industry="",search="",order="") =>
    Array.from(selectWork(portfolio,tags,industry,"",search,order),p=>p.slug);
  assert.deepEqual(results(["automation","crm"]),["carlow-hearing"]);
  assert.deepEqual(results(["tracking"],"Retail","sumup"),["nitro-sports-supplements"]);
  assert.deepEqual(results(["website"],"Audiology"),[]);
  assert.deepEqual(results(["seo"],"","piano"),["holland-pianos"]);
  assert.equal(results([],"","","az")[0],"attic-jiu-jitsu");
  assert.equal(results([],"","","za")[0],"tantrum");
  assert.equal(portfolio[0].slug,"carlow-hearing");
  assert.deepEqual(Array.from(matchServices(["CRM & Automation","SEO"]).tags),["crm","automation","seo"]);
});

test("the project list graph follows the rendered order and labels samples",()=>{
  const { projectListSchema } = modules["./portfolio"];
  const list = projectListSchema(portfolio, "https://example.test");
  assert.equal(list.numberOfItems, portfolio.length);
  portfolio.forEach((card, index)=>{
    const row = list.itemListElement[index];
    assert.equal(row.position, index+1);
    assert.equal(row.item.url, "https://example.test"+card.href);
    assert.equal(row.item.description, card.description);
    if(card.badge) assert.ok(row.item.name.includes(card.badge));
  });
});
test("shared filter links retain campaigns and repeated services without extra crawlable URLs",()=>{
  const {legacyPortfolioUrl} = modules["./portfolio-filters"];
  const source = new URL("https://example.test/results?work=crm&work=automation&utm_source=partner&industry=Health%20%26%20fitness&sort=az");
  const migrated = legacyPortfolioUrl(source);
  assert.equal(migrated.search,"?utm_source=partner");
  assert.equal(migrated.hash,"#filters=work=crm&work=automation&industry=Health+%26+fitness&sort=az");
  assert.equal(legacyPortfolioUrl(migrated),null);
  assert.equal(legacyPortfolioUrl(new URL("https://example.test/results#carlow-hearing")),null);
});
