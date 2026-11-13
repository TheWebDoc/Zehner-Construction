import { renderToString } from 'react-dom/server';
import App from './App';
import { servicePages } from './site/service-pages';
import { publicUrl, serviceStructuredData } from './site/seo';
import { pageMeta } from './site/page-meta';
import { blogPosts } from './site/blog-posts';
import { blogStructuredData } from './site/blog-seo';

export { siteUrl } from './site/seo';

const escape = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]!));

export const serviceRoutes = servicePages.map((page) => `/services/${page.slug}`);
export const blogRoutes = blogPosts.map((post) => `/blog/${post.slug}`);
export const publicRoutes = [...Object.keys(pageMeta), ...serviceRoutes, ...blogRoutes];

export function renderDocument(template: string, pathname: string) {
  const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  const servicePage = servicePages.find((item) => `/services/${item.slug}` === path);
  const blogPost = blogPosts.find((post) => `/blog/${post.slug}` === path);
  const page = pageMeta[path] ?? servicePage ?? (blogPost ? { title: blogPost.seoTitle, description: blogPost.description } : undefined);
  if (!page) return template;
  const canonical = publicUrl(path);
  const title = escape(page.title);
  const description = escape(page.description);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${description}" />`);
  html = html.replace(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${blogPost ? 'article' : 'website'}" />`);
  const extra = [
    ...(canonical ? [
      `<link rel="canonical" href="${escape(canonical)}" />`,
      `<meta property="og:url" content="${escape(canonical)}" />`,
    ] : []),
    ...(servicePage ? [
      `<script id="service-schema" type="application/ld+json">${JSON.stringify(serviceStructuredData(servicePage.heading, servicePage.description, path)).replace(/</g, '\\u003c')}</script>`,
    ] : []),
    ...(blogPost ? [
      `<script id="blog-schema" type="application/ld+json">${JSON.stringify(blogStructuredData(blogPost)).replace(/</g, '\\u003c')}</script>`,
    ] : []),
    '<noscript><style>.reveal{opacity:1!important;transform:none!important}.rise{animation:none!important}</style></noscript>',
  ].join('\n');
  html = html.replace('</head>', `${extra}\n</head>`);
  return html.replace('<div id="root"></div>', `<div id="root">${renderToString(<App ssrPath={path} />)}</div>`);
}
