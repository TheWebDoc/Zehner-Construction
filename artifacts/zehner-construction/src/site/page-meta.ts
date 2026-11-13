import { homePageSeo } from './home-page';
import { blogIndexSeo } from './blog-posts';

export const pageMeta: Record<string, { title: string; description: string }> = {
  '/': homePageSeo,
  '/blog': blogIndexSeo,
  '/services': {
    title: 'Services — Renovations, Carpentry, Decks & Roofing | Zehner Construction',
    description: 'Home renovations, custom carpentry and furniture, decks and fencing, roofing and exterior, and repairs and property maintenance in Kelowna and the Okanagan.',
  },
  '/about': {
    title: 'About — Skilled Hands, Honest Work | Zehner Construction Solutions',
    description: 'A Kelowna-based residential construction and carpentry company serving homeowners throughout the Okanagan Valley.',
  },
  '/contact': {
    title: 'Contact & Free Quote — Zehner Construction Solutions, Kelowna',
    description: 'Request a quote for your renovation, carpentry, deck, fencing, roofing, or repair project in Kelowna and the Okanagan Valley. Call (778) 392-6341.',
  },
};
