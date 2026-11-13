// The client-provided SEO package confirms this production domain.
export const siteUrl = (import.meta.env.VITE_SITE_URL ?? 'https://zehnerconstruction.ca').replace(/\/+$/, '');

export function publicUrl(path: string): string | undefined {
  if (!siteUrl) return undefined;
  const url = new URL(siteUrl);
  if (url.protocol !== 'https:') throw new Error('VITE_SITE_URL must be an HTTPS production URL.');
  return `${siteUrl}${path === '/' ? '/' : path}`;
}

export function serviceStructuredData(heading: string, description: string, path: string) {
  const url = publicUrl(path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HomeAndConstructionBusiness',
        ...(siteUrl ? { '@id': `${siteUrl}/#business`, url: `${siteUrl}/` } : {}),
        name: 'Zehner Construction Solutions',
        telephone: '+1-778-392-6341',
        address: { '@type': 'PostalAddress', addressLocality: 'Kelowna', addressRegion: 'BC', addressCountry: 'CA' },
        areaServed: { '@type': 'City', name: 'Kelowna' },
      },
      {
        '@type': 'Service',
        name: heading,
        description,
        ...(url ? { url } : {}),
        areaServed: { '@type': 'City', name: 'Kelowna' },
        provider: siteUrl ? { '@id': `${siteUrl}/#business` } : {
          '@type': 'HomeAndConstructionBusiness', name: 'Zehner Construction Solutions',
        },
      },
      ...(url ? [{
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: publicUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Services', item: publicUrl('/services') },
          { '@type': 'ListItem', position: 3, name: heading, item: url },
        ],
      }] : []),
    ],
  };
}
