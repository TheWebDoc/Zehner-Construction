import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { IMG, TEL, PHONE, type Service } from '@/site/data';
import { CtaBand, QuoteBtn, useMeta, useQuote } from '@/site/Layout';
import { QuoteForm } from '@/site/QuoteForm';
import { homePageSeo } from '@/site/home-page';

const items: { img: string; alt: string; t: string; d: string; s: Service; cta: string; href: string; more: string }[] = [
  { img: 'service-construction', alt: 'Home Renovations', t: 'Home Renovations', d: 'Complete interior renovations including kitchens, bathrooms, and living spaces. We manage the full scope — from demolition through to the finished result.', s: 'Home Renovation', cta: 'Quote my renovation', href: '/services/home-renovations', more: 'Home renovation guide' },
  { img: 'service-carpentry', alt: 'Custom Carpentry & Furniture', t: 'Custom Carpentry & Furniture', d: 'Handcrafted dining tables, custom cabinetry, built-ins, countertops, and finish carpentry. Designed to your specifications and built to last a lifetime.', s: 'Custom Carpentry / Furniture', cta: 'Quote custom carpentry', href: '/services/custom-carpentry', more: 'Custom carpentry details' },
  { img: 'service-renovation', alt: 'Bathrooms & Wet Areas', t: 'Bathrooms & Wet Areas', d: 'Bathroom renovations with quality tile, custom vanities, glass showers, and premium fixtures. Functional spaces that feel refined.', s: 'Bathroom Renovation', cta: 'Quote my bathroom', href: '/services/bathroom-renovations', more: 'Bathroom renovation guide' },
];

export default function Home() {
  useMeta(homePageSeo.title, homePageSeo.description);
  const go = useQuote();
  return (
    <>
      <section className="hero">
        <div className="hero-img"><img src={IMG('hero')} alt="Beautiful completed residential home" fetchPriority="high" width={1920} height={1080} /></div>
        <div className="shade1" /><div className="shade2" />
        <div className="wrap hero-in">
          <div>
            <h1 className="rise d1">Kelowna Home Renovations, Custom Carpentry &amp; Construction</h1>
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
          <p className="lead reveal" style={{ maxWidth: '42rem', margin: '0 0 2rem' }}>Most projects start with a practical question: what needs to change, and what is worth doing well? Whether you are updating a dated kitchen, replacing a tired deck, planning roofing or exterior repairs, or looking for built-in storage made to fit an awkward space, we help you sort out scope, materials, and sequencing before work begins, so decisions are made with a clear picture rather than on the fly.</p>
          <nav className="svlinks reveal" aria-label="Popular services" style={{ marginBottom: '2rem' }}>
            <Link href="/services/home-renovations" data-testid="link-intro-renovations">Home renovations in Kelowna <ArrowRight size={12} /></Link>
            <Link href="/services/custom-carpentry" data-testid="link-intro-carpentry">Custom carpentry and built-ins <ArrowRight size={12} /></Link>
            <Link href="/services/deck-construction" data-testid="link-intro-decks">Deck construction <ArrowRight size={12} /></Link>
            <Link href="/services/roofing-exterior" data-testid="link-intro-roofing">Roofing and exterior work <ArrowRight size={12} /></Link>
            <Link href="/services/property-maintenance" data-testid="link-intro-maintenance">Property maintenance <ArrowRight size={12} /></Link>
          </nav>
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

      <section className="sec"><div className="wrap g12">
        <div className="reveal"><div className="bar" /><p className="eyebrow">Service Area</p></div>
        <div>
          <h2 className="h sd-h2 reveal">Working with homeowners in Kelowna and the Okanagan Valley.</h2>
          <p className="lead reveal" style={{ maxWidth: '42rem', margin: '0 0 1.5rem' }}>We are based in Kelowna and take on residential work throughout the surrounding Okanagan Valley. Availability for projects outside Kelowna depends on the type of work, its size, and our current schedule, so the simplest way to find out is to tell us where your home is and what you have in mind.</p>
          <p className="lead reveal" style={{ maxWidth: '42rem', margin: '0 0 2rem' }}>Okanagan homes deal with hot, dry summers and cold winters, which is worth keeping in mind when choosing decking, exterior finishes, and roofing materials. We are happy to talk through options suited to your property during an estimate.</p>
          <QuoteBtn className="btn btn-cu" testId="button-quote-service-area">Tell us about your project <ArrowRight size={13} /></QuoteBtn>
        </div>
      </div></section>

      <section className="sec"><div className="wrap g12">
        <div className="reveal"><div className="bar" /><p className="eyebrow">Questions</p></div>
        <div>
          <h2 className="h sd-h2 reveal">Planning a renovation: common questions.</h2>
          <div className="sd-faq reveal">
            <details data-testid="faq-timeline"><summary>How long does a renovation take?</summary><p>It depends on the scope, materials, permit requirements, and trade scheduling. A small repair or carpentry piece may take days, while a kitchen or bathroom renovation usually takes several weeks or longer. We give you an estimated schedule once the scope is defined, and keep you informed if anything affects it.</p></details>
            <details data-testid="faq-estimate"><summary>How do I get an estimate?</summary><p>Send us a few details through the quote form or give us a call. Photos, rough measurements, and a sense of your priorities help. For most projects we will arrange a visit to see the space before preparing an estimate, since site conditions often affect the scope.</p></details>
            <details data-testid="faq-permits"><summary>Do I need a building permit?</summary><p>Some projects do, particularly structural changes, certain decks, and work involving plumbing or electrical. Requirements are set by your local authority, such as the City of Kelowna or your regional district, so confirm with them for your specific property. We can help you understand what questions to ask as part of planning.</p></details>
            <details data-testid="faq-planning"><summary>How should I start planning a renovation?</summary><p>Start with what is not working in the space today, then list must-haves versus nice-to-haves and set a comfortable budget range. Collect a few reference images if you have them. That gives us enough to discuss realistic options, sequencing, and where your budget will matter most.</p></details>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem 2.5rem', marginTop: '2.5rem' }} className="reveal">
            <QuoteBtn className="textlink" testId="button-quote-faq">Request an estimate <ArrowRight size={12} /></QuoteBtn>
            <Link href="/services" className="textlink" style={{ color: 'rgba(245,245,245,.6)' }} data-testid="link-faq-services">Browse all services <ArrowRight size={12} /></Link>
          </div>
        </div>
      </div></section>

      <CtaBand eyebrow="Start a Conversation" title="Ready to build?" text="We work with homeowners across Kelowna and the Okanagan Valley. Tell us about your project and we'll get back to you promptly." label="Request a Quote" />
    </>
  );
}
