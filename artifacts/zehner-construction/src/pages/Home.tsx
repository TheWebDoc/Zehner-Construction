import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { IMG, TEL, PHONE, type Service } from '@/site/data';
import { CtaBand, QuoteBtn, useMeta, useQuote } from '@/site/Layout';
import { QuoteForm } from '@/site/QuoteForm';

const items: { img: string; alt: string; t: string; d: string; s: Service; cta: string; href: string; more: string }[] = [
  { img: 'service-construction', alt: 'Home Renovations', t: 'Home Renovations', d: 'Complete interior renovations including kitchens, bathrooms, and living spaces. We manage the full scope — from demolition through to the finished result.', s: 'Home Renovation', cta: 'Quote my renovation', href: '/services/home-renovations', more: 'Home renovation guide' },
  { img: 'service-carpentry', alt: 'Custom Carpentry & Furniture', t: 'Custom Carpentry & Furniture', d: 'Handcrafted dining tables, custom cabinetry, built-ins, countertops, and finish carpentry. Designed to your specifications and built to last a lifetime.', s: 'Custom Carpentry / Furniture', cta: 'Quote custom carpentry', href: '/services/custom-carpentry', more: 'Custom carpentry details' },
  { img: 'service-renovation', alt: 'Bathrooms & Wet Areas', t: 'Bathrooms & Wet Areas', d: 'Bathroom renovations with quality tile, custom vanities, glass showers, and premium fixtures. Functional spaces that feel refined.', s: 'Bathroom Renovation', cta: 'Quote my bathroom', href: '/services/bathroom-renovations', more: 'Bathroom renovation guide' },
];

export default function Home() {
  useMeta('Zehner Construction Solutions — Renovations & Custom Carpentry, Kelowna BC', 'Home renovations, custom carpentry and furniture, decks, roofing, fencing, and property maintenance for homeowners in Kelowna and the Okanagan Valley.');
  const go = useQuote();
  return (
    <>
      <section className="hero">
        <div className="hero-img"><img src={IMG('hero')} alt="Beautiful completed residential home" fetchPriority="high" width={1920} height={1080} /></div>
        <div className="shade1" /><div className="shade2" />
        <div className="wrap hero-in">
          <div>
            <h1 className="rise d1">RESIDENTIAL RENOVATIONS. CUSTOM CARPENTRY. BUILT TO LAST.</h1>
            <p className="lead rise d2">Professional home renovations, custom woodworking, decks, fencing, roofing, and property maintenance throughout Kelowna and the Okanagan Valley.</p>
            <div className="hero-ctas rise d3">
              <button className="btn btn-cu" onClick={() => go()} data-testid="button-hero-discuss">Discuss Your Project <ArrowRight size={13} /></button>
              <a href={TEL} className="btn btn-line" data-testid="link-hero-phone">Call {PHONE}</a>
            </div>
          </div>
          <div><QuoteForm /></div>
        </div>
      </section>

      <section className="sec first"><div className="wrap g12">
        <div className="reveal"><div className="bar" /><p className="eyebrow">Zehner Construction Solutions</p></div>
        <div>
          <h2 className="h reveal" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', lineHeight: 1.15, marginBottom: '2rem' }}>Quality craftsmanship for every corner of your home.</h2>
          <p className="lead reveal" style={{ maxWidth: '42rem', margin: '0 0 2rem' }}>We are a Kelowna-based residential construction company. From complete kitchen and bathroom renovations to custom furniture, decks, roofing, and ongoing property maintenance — we bring the same standard of workmanship to every project, large or small.</p>
          <p className="kicker reveal">Licensed &amp; Insured · Kelowna, BC · Okanagan Valley</p>
        </div>
      </div></section>

      <section className="sec card"><div className="wrap">
        <div className="sec-head">
          <div><p className="eyebrow reveal" style={{ marginBottom: '1.25rem' }}>What We Do</p><h2 className="h reveal" style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)', lineHeight: 1 }}>Full-service residential construction.</h2></div>
          <Link href="/services" className="textlink reveal" data-testid="link-all-services">All Services <ArrowRight size={12} /></Link>
        </div>
        {items.map((it, i) => (
          <div key={it.t} className={`svc ${i % 2 ? 'rev' : ''}`}>
            <div className="svc-img reveal"><img src={IMG(it.img)} alt={it.alt} loading="lazy" width={900} height={675} /></div>
            <div className="svc-txt reveal">
              <p className="num">0{i + 1}</p><h3>{it.t}</h3><p>{it.d}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem 2.5rem' }}><QuoteBtn service={it.s} className="textlink" testId={`button-quote-${it.img}`}>{it.cta} <ArrowRight size={12} /></QuoteBtn><Link href={it.href} className="textlink" style={{ color: 'rgba(245,245,245,.6)' }} data-testid={`link-detail-${it.img}`}>{it.more} <ArrowRight size={12} /></Link></div>
            </div>
          </div>
        ))}
      </div></section>

      <CtaBand eyebrow="Start a Conversation" title="Ready to build?" text="We work with homeowners across Kelowna and the Okanagan Valley. Tell us about your project and we'll get back to you promptly." label="Request a Quote" />
    </>
  );
}
