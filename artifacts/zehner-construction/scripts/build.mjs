import { build, createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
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
