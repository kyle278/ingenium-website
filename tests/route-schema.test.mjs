import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";
import ts from "typescript";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
const { parse } = require("next/dist/compiled/node-html-parser");
const site = "https://example.test";
const industries = [
  { slug: "audiology", service: "Audiology CRM implementation", project: "/case-studies/carlow-hearing-crm" },
  { slug: "specialist-retail", service: "Retail EPOS and ecommerce integration", project: "/case-studies/nitro-sports-supplements-website" },
];

function component(file, path) {
  const source = readFileSync(new URL("../app/(website)/" + file + ".tsx", import.meta.url), "utf8");
  const code = ts.transpileModule(source, {compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX,
  }}).outputText;
  const exports = {};
  vm.runInNewContext(code, { exports, require(name) {
    if (name === "react/jsx-runtime") return require(name);
    if (name === "@/lib/industries") return {industries};
    if (name === "@/lib/seo") return {
      SITE_URL: site, ORGANIZATION_SAME_AS: [], PRIVATE_PATHS: [], PRIVATE_PATH_PREFIXES: [],
      pageSeo: { [path]: { path, title: "Test", description: "Test page",
        pageType: path === "/industries" ? "CollectionPage" : "WebPage" } },
    };
    if (name === "@/lib/business-tools") return {tools: [{slug: "crm-health-assessment", title: "CRM"}]};
    if (name === "@/lib/portalIntegration/seo-runtime") return {
      requestPath: async () => path, getSeoRevision: async () => null, mergeManagedSchemas: rows => rows,
    };
    if (name === "@/lib/portalIntegration/seo-adapter") return {};
    if (name.startsWith("./components/")) return {default: () => null};
    throw new Error(name);
  }});
  return exports.default;
}

function schemas(html) {
  return [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .flatMap(match => JSON.parse(match[1])).flatMap(item => item["@graph"] ?? item);
}

test("pages emitting their own schema skip the shared graph, standalone tools retain it", async () => {
  for (const path of ["/", "/services", "/services/websites", "/resources", "/ai-agents", "/automations", "/ecommerce",  "/contract-mobilisation/workshop",
    "/industries", "/industries/audiology", "/tools", "/tools/crm-health-assessment",
    "/results", "/case-studies", "/case-studies/carlow-hearing-crm"]) {
    assert.equal(await component("template", path)({children: "page"}), "page", path);
  }
  for (const path of ["/packages", "/starter-website", "/tools/contract-mobilisation-check", "/support"]) {
    assert.notEqual(await component("template", path)({children: "page"}), "page", path);
  }
});

test("only child pages reference a breadcrumb trail and its final item matches the page", async () => {
  for (const path of ["/", "/tools/contract-mobilisation-check"]) {
    const output = await component("components/RouteStructuredData", path)({pathname: path});
    const rows = schemas(renderToStaticMarkup(output));
    const page = rows.find(row => row["@type"] === "WebPage");
    assert.equal(rows.find(row => row["@type"] === "Organization").contactPoint.url, site + "/book-a-call");
    const trail = rows.find(row => row["@type"] === "BreadcrumbList");
    if (path === "/") {
      assert.equal(trail, undefined);
      assert.equal(page.breadcrumb, undefined);
    } else {
      assert.equal(page.breadcrumb["@id"], trail["@id"]);
      assert.equal(trail.itemListElement.length, 3);
      assert.equal(trail.itemListElement.at(-1).name, "First Shift Check");
      assert.equal(trail.itemListElement.at(-1).item, page.url);
    }
  }
});

test("industry list points to the exact services, provider and case studies", async () => {
  async function graph(path) {
    const output = await component("components/RouteStructuredData", path)({pathname: path});
    return schemas(renderToStaticMarkup(output));
  }
  const hub = await graph("/industries");
  const list = hub.find(row => row["@type"] === "CollectionPage").mainEntity;
  assert.equal(list["@type"], "ItemList");
  assert.equal(list.numberOfItems, industries.length);
  assert.equal(list.itemListElement.length, industries.length);
  for (const [i, industry] of industries.entries()) {
    const path = "/industries/" + industry.slug;
    const item = list.itemListElement[i];
    assert.equal(item.position, i + 1);
    assert.equal(item.url, site + path);
    assert.equal(item.name, industry.service);
    const rows = await graph(path);
    const service = rows.find(row => row["@type"] === "WebPage").mainEntity;
    assert.equal(service["@type"], "Service");
    assert.equal(service["@id"], item.url + "#service");
    assert.equal(service.name, item.name);
    assert.equal(service.provider["@id"], rows.find(row => row["@type"] === "Organization")["@id"]);
    assert.equal(service.subjectOf["@id"], site + industry.project + "#webpage");
    assert.equal(service.areaServed.name, "Ireland");
    assert.ok(!rows.some(row => row["@type"] === "Service"));
  }
});

// Inspect the rendered HTML, excluding scripts and inert markup that can contain
// copies of real headings and images. An explicit empty alt is valid for decoration.
function contentProblems(path, html, seen = new Map()) {
  const document = parse(html);
  for (const element of document.querySelectorAll("script,style,template,noscript,svg title")) element.remove();
  const issues = [];
  const headings = document.querySelectorAll("h1,h2,h3,h4,h5,h6");
  const clean = value => (value ?? "").trim().replace(/\s+/g, " ");
  const label = node => node.tagName + ' "' + clean(node.textContent).slice(0, 100) + '"';
  const fields = [
    ["H1", headings.filter(node => node.tagName === "H1").map(node => node.textContent)],
    ["title", document.querySelectorAll("title").map(node => node.textContent)],
    ["description", document.querySelectorAll('meta[name="description"]').map(node => node.getAttribute("content"))],
  ];
  for (const [field, values] of fields) {
    if (values.length !== 1) {
      issues.push(path + " expected one " + field + ", found " + values.length);
      continue;
    }
    const value = clean(values[0]);
    if (!value) {
      issues.push(path + " empty " + field);
      continue;
    }
    const key = field + ":" + value.toLowerCase();
    if (seen.has(key)) issues.push(path + " repeats " + field + " from " + seen.get(key) + ' "' + value.slice(0, 100) + '"');
    else seen.set(key, path);
  }
  const mains = document.querySelectorAll("main");
  if (mains.length !== 1) issues.push(path + " expected one main, found " + mains.length);
  for (const [i, heading] of headings.entries()) {
    const previous = headings[i - 1];
    const level = Number(heading.tagName[1]);
    if (level !== 1 && !clean(heading.textContent)) {
      issues.push(path + " empty " + heading.tagName + " at heading " + (i + 1));
    }
    if (level > (previous ? Number(previous.tagName[1]) : 0) + 1) {
      issues.push(path + " heading jump from " + (previous ? label(previous) : "page start") + " to " + label(heading));
    }
  }
  for (const [i, image] of document.querySelectorAll("img").entries()) {
    if (!image.hasAttribute("alt")) {
      const src = image.getAttribute("src") || image.getAttribute("srcset") || "(no source)";
      issues.push(path + " image " + (i + 1) + " missing alt attribute for " + src.slice(0, 180));
    }
  }
  return issues;
}

const fixture = body => '<title>Cases</title><meta name="description" content="Examples"><main>' + body + '</main>';

test("rendered checks report heading jumps and missing image alt with page and element context", () => {
  const valid = fixture('<h1>Cases</h1><h2>Clinic</h2><h3>Booking</h3><h2>Retail</h2><img src="line.svg" alt="">');
  assert.deepEqual(contentProblems("/cases", valid + '<script>"<img>"</script><template><h1>Copy</h1></template>'), []);
  const issues = contentProblems("/cases", fixture('<h1>Cases</h1><h3>Clinic <em>CRM</em></h3><img src="clinic.webp" data-alt="x">'));
  assert.equal(issues.length, 2);
  assert.match(issues[0], /\/cases.*H1 "Cases".*H3 "Clinic CRM"/);
  assert.match(issues[1], /\/cases.*missing alt.*clinic.webp/);
  assert.match(contentProblems("/test", "<h1>A</h1><h1>B</h1>")[0], /expected one H1, found 2/);
  assert.match(contentProblems("/test", "")[0], /expected one H1, found 0/);
});

test("each URL needs one main, nonempty headings and unique title, H1 and description", () => {
  const seen = new Map();
  assert.deepEqual(contentProblems("/one", fixture("<h1>Cases</h1><svg><title>Chart</title></svg>"), seen), []);
  const copies = contentProblems("/two", fixture("<h1> cases </h1>"), seen);
  for (const field of ["H1", "title", "description"]) {
    assert.ok(copies.some(message => message.includes("/two repeats " + field + " from /one")));
  }
  const empty = contentProblems("/empty", '<title> </title><meta name="description"><main><h1> </h1><h2></h2></main><main></main>');
  for (const field of ["H1", "H2", "title", "description"]) {
    assert.ok(empty.some(message => message.includes("empty " + field)));
  }
  assert.ok(empty.includes("/empty expected one main, found 2"));
});

// Opt in against a running local preview. Always request the local path, never the canonical host.
const preview = process.env.INGENIUM_SEO_PREVIEW?.trim();
const skip = !preview && process.env.npm_lifecycle_event !== "test:seo";
test("sitemap pages have unique metadata, matching canonicals, unique schema IDs, ordered headings and image alt attributes", {skip}, async t => {
  assert.ok(preview, "Set INGENIUM_SEO_PREVIEW to the running preview URL before running npm run test:seo");
  const response = await fetch(new URL("/sitemap.xml", preview), { redirect: "manual" });
  assert.equal(response.status, 200, "/sitemap.xml");
  const sitemap = await response.text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]));
  assert.ok(urls.length);
  const paths = new Set(urls.map(url => url.pathname));
  const seen = new Map();
  const issues = [];
  const expectedLinks = new Map([
    ["/tools/ai-readiness-assessment", "/ai-agents"],
    ["/tools/automation-roi-calculator", "/automations"],
    ["/tools/revenue-leakage-calculator", "/revenue-systems-teardown"],
  ]);
  for (const [source, target] of expectedLinks) assert.ok(paths.has(source) && paths.has(target), source);
  for (const url of urls) {
    const response = await fetch(new URL(url.pathname, preview), { redirect: "manual", headers: {"User-Agent":"Googlebot"} });
    assert.equal(response.status, 200, url.pathname);
    const html = await response.text();
    issues.push(...contentProblems(url.pathname, html, seen));
    const target = expectedLinks.get(url.pathname);
    if (target) assert.ok(html.includes('href="' + target + '"'), url.pathname);
    const canonicals = [...html.matchAll(/<link rel="canonical" href="(.*?)"/g)].map(m => new URL(m[1]).href);
    assert.deepEqual(canonicals, [url.href], url.pathname);
    if (/^\/(blog|projects)(\/|$)/.test(url.pathname)) continue;
    const rows = schemas(html);
    const ids = rows.map(row => row["@id"]).filter(Boolean);
    assert.equal(new Set(ids).size, ids.length, url.pathname);
    const pages = rows.filter(row => row["@id"]?.endsWith("#webpage"));
    assert.equal(pages.length, 1, url.pathname);
    assert.equal(new URL(pages[0].url).href, url.href, url.pathname);
    if (url.pathname === "/services") {
      const index = pages[0].mainEntity;
      assert.equal(index["@type"], "ItemList");
      const targets = index.itemListElement.map(item => new URL(item.url).pathname);
      assert.deepEqual(targets.sort(), [...paths].filter(path => path.startsWith("/services/")).sort());
    } else if (url.pathname.startsWith("/services/")) {
      const service = pages[0].mainEntity;
      assert.equal(service["@type"], "Service", url.pathname);
      assert.equal(service.url, url.href);
      assert.equal(service.provider["@id"], url.origin + "/#organization");
    } else if (url.pathname === "/industries") {
      assert.equal(pages[0].mainEntity["@type"], "ItemList");
      for (const item of pages[0].mainEntity.itemListElement) {
        assert.ok(paths.has(new URL(item.url).pathname), item.url);
      }
    } else if (url.pathname.startsWith("/industries/")) {
      const service = pages[0].mainEntity;
      assert.equal(service["@type"], "Service");
      assert.equal(service.url, url.href);
      assert.ok(paths.has(new URL(service.subjectOf["@id"]).pathname));
    }
    const trails = rows.filter(row => row["@type"] === "BreadcrumbList");
    assert.equal(trails.length, url.pathname === "/" ? 0 : 1, url.pathname);
    for (const trail of trails) {
      assert.ok(trail.itemListElement.length >= 2, url.pathname);
      assert.equal(new URL(trail.itemListElement.at(-1).item).href, url.href, url.pathname);
    }
  }
  t.diagnostic("Checked " + urls.length + " sitemap URLs");
  assert.equal(issues.length, 0, issues.join("\n"));
});
