import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../dist/public/', import.meta.url);
const sitemap = await readFile(new URL('sitemap.xml', root), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(urls.length, 14, 'Sitemap must list all 14 public pages, including the blog and first article.');
assert.equal(new Set(urls).size, urls.length, 'Sitemap must not contain duplicate URLs.');
const origin = 'https://zehnerconstruction.ca';
const routes = new Set(urls.map(url => new URL(url).pathname));
const graph = new Map();
const titles = new Set();
const report = [];
for (const url of urls) {
  assert.equal(new URL(url).origin, origin, 'Sitemap must use the client production domain.');
  const route = new URL(url).pathname;
  const html = await readFile(new URL(`${route === '/' ? '' : route.slice(1) + '/'}index.html`, root), 'utf8');
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, `${route} must have prerendered main content.`);
  const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
  assert.equal(headings.length, 1, `${route} must contain exactly one H1.`);
  assert.ok(headings[0][1].trim(), `${route} H1 cannot be empty.`);
  const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)];
  assert.equal(canonicals.length, 1, `${route} must contain exactly one canonical.`);
  assert.ok(canonicals[0][0].includes(`href="${url}"`), `${route} canonical must be its preferred URL.`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), `${route} must have a unique nonempty title.`);
  titles.add(title);
  assert.match(html, /<meta name="description" content="[^"]+"/);
  const readable = main.replace(/<(script|style|form|nav)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&[a-z0-9#]+;/gi, ' ');
  const words = readable.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  assert.ok(words >= 300, `${route} has only ${words} main-content words (excluding forms/navigation).`);
  assert.ok(html.includes('netlify-badge.css'), `${route} lost the badge override.`);
  assert.ok(!html.includes('Preview only:'), `${route} includes a development-only form warning.`);
  const links = new Set();
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const target = new URL(match[1].replace(/&amp;/g, '&'), url);
    if (target.origin === origin) {
      const path = target.pathname.replace(/\/$/, '') || '/';
      if (routes.has(path)) links.add(path);
    }
  }
  graph.set(route, links);
  report.push({ route, words, h1: 1, canonical: 'correct' });
}
const reachable = new Set(['/']);
for (const route of reachable) {
  for (const target of graph.get(route) ?? []) reachable.add(target);
}
assert.equal(reachable.size, routes.size, 'Every sitemap page must be reachable through standard anchor links from the homepage.');
const robots = await readFile(new URL('robots.txt', root), 'utf8');
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`), 'robots.txt must advertise the sitemap.');
assert.ok(!urls.some(url => url.includes('google47601e753ee33a88')), 'Verification tokens are not content pages.');
console.table(report);
console.log(`PASS: All ${urls.length} public pages have one H1, a matching canonical, 300+ main-content words, crawlable links, and sitemap coverage.`);
