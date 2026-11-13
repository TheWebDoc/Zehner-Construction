import { useMeta } from '@/site/Layout';
import { QuoteForm } from '@/site/QuoteForm';
import { PHONE, TEL, SERVICES, type Service } from '@/site/data';
import { pageMeta } from '@/site/page-meta';

export default function Contact() {
  useMeta(pageMeta['/contact'].title, pageMeta['/contact'].description);
  const q = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search).get('service');
  const initial = SERVICES.includes(q as Service) ? (q as Service) : undefined;
  return (
    <section className="phead" style={{ borderBottom: 0, paddingBottom: 0 }}><div className="wrap">
      <div className="bar rise" /><p className="eyebrow rise">Get in Touch</p>
      <h1 className="rise d1">Request a Construction Quote in Kelowna</h1>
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
      <div className="prose lead" style={{ maxWidth: '48rem', margin: '4rem 0' }}>
        <h2 className="h sd-h2">What to include in your project inquiry</h2>
        <p>Tell us where your property is, which rooms or outdoor areas need attention, and the main problem you want to solve. A short description is enough to start: a bathroom that no longer suits your household, built-in storage for an awkward space, a deck needing repairs, or a list of maintenance jobs. Choose the closest service in the form and use the optional message for any extra context.</p>
        <p>If you have rough measurements, inspiration images, or a list of priorities, mention them in your message. You do not need completed drawings before making contact. A preferred start date and a comfortable budget range can help frame the discussion, but it is also fine to say you are exploring options and need guidance before deciding what to do.</p>
        <h2 className="h sd-h2">Planning the next conversation</h2>
        <p>An initial inquiry is not a final construction price. Existing conditions, access, material choices, and the amount of work all influence an estimate. Depending on the project, the next step may involve discussing your ideas in more detail or arranging a look at the space. Ask what is included in the proposed scope, which decisions are still open, and how changes would be discussed before work proceeds.</p>
        <h2 className="h sd-h2">Location, timing, and permits</h2>
        <p>We are based in Kelowna and work with homeowners across the Okanagan Valley. Include your general location so we can discuss availability for your type of project. Scheduling depends on scope and current commitments; your preferred dates help start that conversation but do not reserve a construction slot.</p>
        <p>Permit requirements vary by the work and your local authority. Structural alterations, some deck projects, and plumbing or electrical work may need specific approvals. Confirm the requirements for your property with the City of Kelowna or the relevant local authority before committing to a final plan. If you would rather talk through the basics first, call the number above during the listed business hours.</p>
      </div>
    </div></section>
  );
}
