import { useMeta } from '@/site/Layout';
import { QuoteForm } from '@/site/QuoteForm';
import { PHONE, TEL, SERVICES, type Service } from '@/site/data';

export default function Contact() {
  useMeta('Contact & Free Quote — Zehner Construction Solutions, Kelowna', 'Request a quote for your renovation, carpentry, deck, fencing, roofing, or repair project in Kelowna and the Okanagan Valley. Call (778) 392-6341.');
  const q = new URLSearchParams(window.location.search).get('service');
  const initial = SERVICES.includes(q as Service) ? (q as Service) : undefined;
  return (
    <section className="phead" style={{ borderBottom: 0, paddingBottom: 0 }}><div className="wrap">
      <div className="bar rise" /><p className="eyebrow rise">Get in Touch</p>
      <h1 className="rise d1">Let's discuss your project.</h1>
      <p className="lead rise d2">We work with homeowners across Kelowna and the Okanagan Valley. Tell us what you have in mind and we'll get back to you promptly.</p>
      <div className="contact-grid">
        <dl className="info reveal">
          <dt>Phone</dt><dd><a href={TEL} data-testid="link-contact-phone">{PHONE}</a></dd>
          <dt>Email</dt><dd><a href="mailto:info@zehnerconstruction.ca" data-testid="link-contact-email">info@zehnerconstruction.ca</a></dd>
          <dt>Service Area</dt><dd>Serving Kelowna and the Okanagan Valley<small>Kelowna, BC</small></dd>
          <dt>Hours</dt><dd>Mon – Fri, 7:00 AM – 5:00 PM</dd>
          <dt>Licensed &amp; Insured</dt><dd><small>British Columbia, Canada</small></dd>
        </dl>
        <div className="rise d3"><QuoteForm initialService={initial} sub="Fill out the form below and we'll be in touch within one business day." /></div>
      </div>
    </div></section>
  );
}
