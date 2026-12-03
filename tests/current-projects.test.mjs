import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import sharp from 'sharp';
const module = { exports: {} };
const source = fs.readFileSync(new URL('../lib/current-projects.ts', import.meta.url), 'utf8');
vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { module, exports: module.exports });
const { currentProjects, showcaseProjects, filterProjects, industryTags, websiteTypeTags } = module.exports;
const slugs = (filters) => JSON.parse(JSON.stringify(filterProjects(showcaseProjects, { industries: [], types: [], ...filters }).map(p => p.slug))).sort();
test('projects can belong to multiple industries and website types, with OR inside and AND across groups', () => {
  assert.deepEqual(slugs({ industries: ['yoga'] }), ['connie-byrne-yoga', 'earth-and-aura']);
  assert.deepEqual(slugs({ industries: ['yoga', 'martial-arts'] }), ['attic-jiu-jitsu', 'byf-portarlington', 'connie-byrne-yoga', 'earth-and-aura', 'fight-factory-pro-wrestling']);
  assert.deepEqual(slugs({ industries: ['health-fitness'], types: ['ecommerce'] }), ['nitro-sports-supplements']);
  assert.deepEqual(slugs({ industries: ['retail'], types: ['ecommerce', 'catalogue'] }), ['emerald-golf-distribution', 'holland-pianos', 'nitro-sports-supplements']);
  assert.deepEqual(slugs({ industries: ['yoga'], types: ['ecommerce'] }), []);
  assert.deepEqual(slugs({ types: ['content'] }), ['attic-jiu-jitsu', 'fight-factory-pro-wrestling']);
});
test('search is trimmed and case-insensitive, matches taxonomy, and never bypasses selected tags', () => {
  assert.deepEqual(slugs({ query: '  HOLLAND  ' }), ['holland-pianos']);
  assert.deepEqual(slugs({ query: 'yoga' }), ['connie-byrne-yoga', 'earth-and-aura']);
  assert.deepEqual(slugs({ industries: ['yoga'], query: 'Nitro' }), []);
  assert.deepEqual(slugs({ industries: ['unknown'] }), []);
  assert.equal(slugs({}).length, currentProjects.length);
});
test('all 13 project records have valid multi-tags and genuine desktop/mobile assets', async () => {
  assert.equal(currentProjects.length, 13);
  assert.equal(new Set(currentProjects.map(p => p.slug)).size, 13);
  for (const project of currentProjects) {
    assert.ok(project.industries.length && project.types.length, project.slug);
    assert.ok(project.industries.every(id => industryTags.some(tag => tag.id === id)), project.slug);
    assert.ok(project.types.every(id => websiteTypeTags.some(tag => tag.id === id)), project.slug);
    for (const [field, width, height] of [['image', 1200, 833], ['mobileImage', 390, 844]]) {
      const image = new URL('../public' + project[field], import.meta.url);
      const meta = await sharp(fs.readFileSync(image)).metadata();
      assert.equal(meta.width, width, project.slug + field);
      assert.equal(meta.height, height, project.slug + field);
    }
  }
  for (const tag of industryTags) assert.ok(currentProjects.some(p => p.industries.includes(tag.id)), tag.label);
  for (const tag of websiteTypeTags) assert.ok(currentProjects.some(p => p.types.includes(tag.id)), tag.label);
});
