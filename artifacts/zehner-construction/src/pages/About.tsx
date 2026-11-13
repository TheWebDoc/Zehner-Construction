import { ArrowRight } from 'lucide-react';
import { CtaBand, QuoteBtn, useMeta } from '@/site/Layout';
import { IMG } from '@/site/data';
import { pageMeta } from '@/site/page-meta';

const V = [
  ['Craftsmanship', "We take care with every detail, whether it's a custom dining table or a bathroom renovation. The quality of the finished work matters to us."],
  ['Versatility', 'From carpentry and cabinetry to roofing and decks, we cover a broad range of residential work. One company, less hassle for you.'],
  ['Reliability', 'We show up when we say we will, keep you informed, and see projects through to completion. Straightforward and dependable.'],
  ['Honesty', 'Clear communication, honest quotes, and realistic timelines. We tell you what the work involves and what it will cost.'],
];

export default function About() {
  useMeta(pageMeta['/about'].title, pageMeta['/about'].description);
  return (
    <>
      <section className="phead"><div className="wrap">
        <div className="bar rise" /><p className="eyebrow rise">About us</p>
        <h1 className="rise d1">About Zehner Construction in Kelowna</h1>
        <p className="lead rise d2">We're a residential construction and carpentry company based in Kelowna, serving homeowners throughout the Okanagan Valley. We take on a wide range of projects — from full home renovations and custom furniture to decks, roofing, and ongoing property maintenance.</p>
      </div></section>
      <section className="sec first"><div className="wrap g12">
        <div className="reveal"><div className="bar" /><p className="eyebrow">Who we are</p></div>
        <div>
          <h2 className="h reveal" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', lineHeight: 1.15, marginBottom: '2.5rem' }}>Built on experience and attention to detail.</h2>
          <div className="prose lead reveal" style={{ maxWidth: '42rem' }}>
            <p>Zehner Construction Solutions was founded to offer homeowners a reliable, skilled, and straightforward option for residential construction work in Kelowna and the Okanagan Valley.</p>
            <p>We bring broad experience across renovation, carpentry, and exterior work — the kind of versatility that lets us handle most of what a home requires without sending you to a different contractor for every trade.</p>
            <p>Our approach is practical and direct. We show up, we do the work properly, and we communicate clearly throughout. No inflated quotes, no unnecessary upselling, and no cutting corners on materials or workmanship.</p>
            <p>A useful first conversation starts with your home, not a standard package. Tell us which spaces are difficult to use, what needs repairing, and what you would like to keep. Photos and reference ideas help explain the result you have in mind, while a budget range and preferred timing give the discussion practical boundaries.</p>
            <p>Planning also means looking beyond the visible finish. Access to the work area, existing conditions, material availability, and any permit requirements can affect the order of work. Discussing these points before construction helps you compare options and understand what an estimate includes. If you are considering several improvements, ask about sequencing them so finished work does not need to be disturbed for a later project.</p>
          </div>
          <div className="svc-img reveal" style={{ marginTop: '3rem', minHeight: 0 }}><img src={IMG('service-carpentry')} alt="Custom carpentry by Zehner Construction" loading="lazy" /></div>
        </div>
      </div></section>
      <section className="sec card"><div className="wrap">
        <div className="vals">{V.map(([t, d], i) => (
          <div key={t} className="val reveal"><p className="num">0{i + 1}</p><h3>{t}</h3><p className="lead">{d}</p></div>
        ))}</div>
      </div></section>
      <section className="sec"><div className="wrap g12">
        <div className="reveal"><div className="bar" /><p className="eyebrow">Where we work</p></div>
        <div><h2 className="h reveal" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', marginBottom: '2rem' }}>Kelowna and the Okanagan Valley.</h2>
          <p className="lead reveal" style={{ maxWidth: '42rem', margin: '0 0 2rem' }}>We're based in Kelowna and take on residential projects throughout the Okanagan Valley. If you're unsure whether we cover your area, get in touch and we'll let you know.</p>
          <QuoteBtn className="textlink reveal" testId="button-quote-area">Ask about your area <ArrowRight size={12} /></QuoteBtn></div>
      </div></section>
      <CtaBand eyebrow="Get in Touch" title="Let's discuss your project." text="Tell us what you need done. We'll give you a straight answer and an honest quote." label="Get in Touch" />
    </>
  );
}
