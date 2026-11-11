import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { type Service } from '@/site/data';
import { CtaBand, QuoteBtn, useMeta } from '@/site/Layout';

const S: { t: string; short: string; long: string; list: string[]; s: Service; links: [string, string][] }[] = [
  { t: 'Home Renovations', s: 'Home Renovation', short: 'Kitchen and bathroom renovations, interior upgrades, and general residential improvements.', long: "We handle full-scope residential renovations — kitchens, bathrooms, living spaces, and everything in between. Whether you're updating a single room or transforming your entire home, we bring the same level of care and craftsmanship to every project.", list: ['Kitchen renovations', 'Bathroom renovations', 'Living space upgrades', 'Interior improvements', 'Full home renovations'], links: [['home-renovations', 'Home renovations in Kelowna'], ['kitchen-renovations', 'Kitchen renovations in Kelowna'], ['bathroom-renovations', 'Bathroom renovations in Kelowna']] },
  { t: 'Custom Carpentry & Furniture', s: 'Custom Carpentry / Furniture', short: 'Custom dining tables, furniture, cabinetry, countertops, finish carpentry, and bespoke woodworking.', long: 'Our custom woodworking goes beyond standard millwork. We design and build dining tables, cabinetry, built-ins, countertops, and one-of-a-kind furniture pieces crafted to fit your space and your taste precisely.', list: ['Custom dining tables', 'Built-in cabinetry', 'Countertops', 'Finish carpentry', 'Bespoke furniture'], links: [['custom-carpentry', 'Custom carpentry & furniture in Kelowna']] },
  { t: 'Decks & Fencing', s: 'Deck Construction', short: 'Deck construction, repairs, fences, gates, and outdoor living improvements.', long: 'We build and repair decks, fences, and gates that hold up to Okanagan seasons and look great doing it. From a simple fence replacement to a full outdoor living structure, we work with quality materials and clean, lasting construction.', list: ['Deck construction', 'Deck repairs', 'Fencing', 'Gates', 'Outdoor living structures'], links: [['deck-construction', 'Deck construction & repair in Kelowna'], ['fencing-gates', 'Fencing & gates in Kelowna']] },
  { t: 'Roofing & Exterior', s: 'Roofing', short: 'Roofing work, roof replacement, and residential exterior upgrades.', long: 'We carry out residential roofing work including repairs and full replacements, along with exterior improvements that protect your home and improve its appearance. Straightforward work done properly.', list: ['Roof repairs', 'Roof replacement', 'Exterior upgrades', 'Residential exterior work'], links: [['roofing-exterior', 'Roofing & exterior work in Kelowna']] },
  { t: 'Repairs & Property Maintenance', s: 'Repairs & Maintenance', short: 'Residential repairs, ongoing maintenance, and practical solutions for homeowners.', long: 'Not every project is a full renovation. We handle the repairs and maintenance that keep your home in good shape — practical, reliable work for homeowners who want things done right the first time.', list: ['General repairs', 'Ongoing maintenance', 'Handyman work', 'Seasonal upkeep', 'Practical home solutions'], links: [['property-maintenance', 'Home repairs & property maintenance in Kelowna']] },
];

export default function Services() {
  useMeta('Services — Renovations, Carpentry, Decks & Roofing | Zehner Construction', 'Home renovations, custom carpentry and furniture, decks and fencing, roofing and exterior, and repairs and property maintenance in Kelowna and the Okanagan.');
  return (
    <>
      <section className="phead"><div className="wrap">
        <div className="bar rise" /><p className="eyebrow rise">What we do</p>
        <h1 className="rise d1">Built for the way you live.</h1>
        <p className="lead rise d2">From full home renovations to custom furniture and ongoing property maintenance, we bring skilled hands and careful attention to every project.</p>
        <div className="rise d3" style={{ marginTop: '2.5rem' }}><QuoteBtn testId="button-quote-services-top">Request a Quote <ArrowRight size={13} /></QuoteBtn></div>
      </div></section>
      <section><div className="wrap svlist">
        {S.map((x, i) => (
          <article key={x.t} className="svrow reveal">
            <p className="num">0{i + 1}</p>
            <div><h2>{x.t}</h2><p className="short">{x.short}</p><p className="lead" style={{ margin: 0 }}>{x.long}</p>
              <nav className="svlinks" aria-label={`${x.t} service guides`}>{x.links.map(([slug, label]) => <Link key={slug} href={`/services/${slug}`} data-testid={`link-service-${slug}`}>{label} <ArrowRight size={12} /></Link>)}</nav></div>
            <div><ul>{x.list.map((l) => <li key={l}>{l}</li>)}</ul>
              <QuoteBtn service={x.s} className="btn btn-line" testId={`button-quote-service-${i}`}>Quote {x.t.split(' ')[0] === 'Repairs' ? 'Repairs' : x.t.split(' &')[0]} <ArrowRight size={13} /></QuoteBtn></div>
          </article>
        ))}
      </div></section>
      <CtaBand eyebrow="Start a Conversation" title="Ready to discuss your project?" text="Get in touch and tell us what you need. We'll give you a straightforward conversation and an honest quote." label="Request a Quote" />
    </>
  );
}
