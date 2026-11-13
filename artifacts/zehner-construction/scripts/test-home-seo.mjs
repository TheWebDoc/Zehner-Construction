import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const root = new URL('../dist/public/', import.meta.url);
const html = await readFile(new URL('index.html', root), 'utf8');
const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
assert.equal(headings.length, 1, 'Homepage must have exactly one H1 in its built HTML.');
assert.equal(headings[0][1], 'Kelowna Home Renovations, Custom Carpentry &amp; Construction');
const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)];
assert.equal(canonicals.length, 1, 'Homepage must have exactly one canonical.');
assert.match(canonicals[0][0], /href="https:\/\/zehnerconstruction\.ca\/"/);
assert.equal([...html.matchAll(/<details\b/g)].length, 4, 'Four FAQs must be present in built HTML.');
for (const topic of ['How long does a renovation take?', 'How do I get an estimate?', 'Do I need a building permit?', 'How should I start planning a renovation?']) {
  assert.ok(html.includes(topic), `Missing FAQ: ${topic}`);
}
for (const slug of ['home-renovations', 'custom-carpentry', 'deck-construction', 'roofing-exterior', 'property-maintenance']) {
  assert.ok(html.includes(`href="/services/${slug}"`), `Missing service link: ${slug}`);
}
assert.ok(html.includes('Working with homeowners in Kelowna and the Okanagan Valley.'));
assert.ok(html.includes('button-quote-service-area') && html.includes('button-quote-faq'));
assert.ok(html.includes('data-netlify="true"') && html.includes('name="form-name" value="contact"'));
assert.ok(!html.includes('Preview only:'), 'Production HTML must not contain the development form warning.');
assert.ok(!html.includes('<div id="root"></div>'), 'Homepage must be prerendered, not an empty app shell.');
assert.ok(html.includes('netlify-badge.css'), 'Public badge override must be retained.');
const verification = 'google47601e753ee33a88.html';
assert.deepEqual(
  await readFile(new URL(verification, root)),
  await readFile(new URL(`../public/${verification}`, import.meta.url)),
  'Google verification file must remain byte-for-byte unchanged.',
);
for (const entry of await readdir(new URL('services/', root), { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const slug = entry.name;
  const serviceHtml = await readFile(new URL(`services/${slug}/index.html`, root), 'utf8');
  assert.ok(serviceHtml.includes(`href="https://zehnerconstruction.ca/services/${slug}"`));
  assert.ok(!serviceHtml.includes('href="https://zehnerconstruction.ca/"'), 'Service canonical must not point to the homepage.');
}
console.log('Homepage SEO checks passed: exact H1, canonical, prerendered content, FAQs, service links, quote CTAs, Netlify compatibility, Google verification, and service canonicals.');
