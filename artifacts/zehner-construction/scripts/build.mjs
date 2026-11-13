import { build, createServer } from 'vite';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);
await build();
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { serviceRoutes, renderDocument } = await server.ssrLoadModule('/src/entry-server.tsx');
  const out = resolve(root, 'dist/public');
  const template = await readFile(resolve(out, 'index.html'), 'utf8');
  for (const path of serviceRoutes) {
    const dir = resolve(out, `.${path}`);
    await mkdir(dir, { recursive: true });
    await writeFile(resolve(dir, 'index.html'), renderDocument(template, path));
  }
  // Standalone HTML (including future thank-you pages) must not depend on
  // mounting React to receive the narrowly scoped public badge stylesheet.
  const badgeStylesheet = template.match(/<link\b[^>]*href=["'][^"']*netlify-badge\.css["'][^>]*>/)?.[0];
  if (!badgeStylesheet) throw new Error('Missing public Netlify badge stylesheet in the HTML template.');
  async function includeBadgeStylesheet(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = resolve(directory, entry.name);
      if (entry.isDirectory()) {
        await includeBadgeStylesheet(path);
      } else if (entry.isFile() && entry.name.endsWith('.html')) {
        const html = await readFile(path, 'utf8');
        // Search Console verification files are machine-readable tokens, not
        // website pages. Preserve their contents without injecting styling.
        if (/^google[a-f0-9]+\.html$/.test(entry.name) &&
            html.trim() === `google-site-verification: ${entry.name}`) continue;
        if (!html.includes(badgeStylesheet)) {
          if (!/<\/head>/i.test(html)) throw new Error(`Cannot add public badge stylesheet: ${path} has no closing head.`);
          await writeFile(path, html.replace(/<\/head>/i, `${badgeStylesheet}\n</head>`));
        }
      }
    }
  }
  await includeBadgeStylesheet(out);
  const siteUrl = process.env.VITE_SITE_URL?.replace(/\/+$/, '');
  const routes = ['/', '/services', '/about', '/contact', ...serviceRoutes];
  if (siteUrl) {
    if (!/^https:\/\/[^/]+(?:\/[^?#]*)?$/.test(siteUrl)) throw new Error('VITE_SITE_URL must be an HTTPS production URL.');
    const xmlEscape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    await writeFile(resolve(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(path => `  <url><loc>${xmlEscape(siteUrl + path)}</loc></url>`).join('\n')}\n</urlset>\n`);
    await writeFile(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
  } else {
    await writeFile(resolve(out, 'robots.txt'), 'User-agent: *\nAllow: /\n');
    console.warn('VITE_SITE_URL is not set. Service pages are prerendered; canonical URLs and sitemap will be generated once the production domain is configured.');
  }
  console.log(`Prerendered ${serviceRoutes.length} service pages with content, metadata, and structured data.`);
} finally {
  await server.close();
}
