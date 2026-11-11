import { renderToString } from 'react-dom/server';
import App from './App';
import { servicePages } from './site/service-pages';
import { publicUrl, serviceStructuredData } from './site/seo';

const escape = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]!));

export const serviceRoutes = servicePages.map((page) => `/services/${page.slug}`);

export function renderDocument(template: string, pathname: string) {
  const path = pathname.replace(/\/$/, '');
  const page = servicePages.find((item) => `/services/${item.slug}` === path);
  if (!page) return template;
  const canonical = publicUrl(path);
  const title = escape(page.title);
  const description = escape(page.description);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`);
  const extra = [
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    ...(canonical ? [
      `<link rel="canonical" href="${escape(canonical)}" />`,
      `<meta property="og:url" content="${escape(canonical)}" />`,
    ] : []),
    `<script id="service-schema" type="application/ld+json">${JSON.stringify(serviceStructuredData(page.heading, page.description, path)).replace(/</g, '\\u003c')}</script>`,
    '<noscript><style>.reveal{opacity:1!important;transform:none!important}.rise{animation:none!important}</style></noscript>',
  ].join('\n');
  html = html.replace('</head>', `${extra}\n</head>`);
  return html.replace('<div id="root"></div>', `<div id="root">${renderToString(<App ssrPath={path} />)}</div>`);
}
