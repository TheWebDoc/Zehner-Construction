import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, PHONE, TEL, type Service } from './data';
import { submitContactForm } from './netlify-forms';

type Errors = Partial<Record<'fullName' | 'phone' | 'email' | 'service', string>>;

export function QuoteForm({ initialService, title = 'Request a Quote', sub = "Tell us about your project. Fill out the form and we'll be in touch within one business day." }: { initialService?: Service; title?: string; sub?: string }) {
  const [v, setV] = useState({ fullName: '', phone: '', email: '', service: (initialService ?? '') as Service | '', message: '', website: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const inFlight = useRef(false);

  useEffect(() => {
    if (submitted) boxRef.current?.focus();
  }, [submitted]);

  useEffect(() => {
    const on = (e: Event) => {
      const s = (e as CustomEvent<Service | undefined>).detail;
      if (s) setV((p) => ({ ...p, service: s }));
      boxRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 450);
    };
    window.addEventListener('zehner:quote', on);
    return () => window.removeEventListener('zehner:quote', on);
  }, []);

  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    if (k in errors) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  function validate(): Errors {
    const e: Errors = {};
    if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.';
    if (v.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a phone number we can reach you at.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Please enter a valid email address.';
    if (!v.service) e.service = 'Please choose the type of project.';
    return e;
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (inFlight.current) return;
    setFailure(null);
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const ids = { fullName: 'q-name', phone: 'q-phone', email: 'q-email', service: 'q-service' };
      document.getElementById(ids[Object.keys(e)[0] as keyof Errors])?.focus();
      return;
    }
    inFlight.current = true;
    setIsSubmitting(true);
    try {
      await submitContactForm(v);
      setSubmitted(true);
    } catch (err) {
      setFailure(err instanceof Error ? err.message : 'We could not confirm your submission. Please try again or call us directly.');
    } finally {
      inFlight.current = false;
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="qform done" ref={boxRef} id="quote" role="status" tabIndex={-1} data-testid="status-quote-success">
        <p className="eyebrow" style={{ color: 'var(--cu)', display: 'flex', gap: 8, alignItems: 'center' }}><Check size={14} /> Request received</p>
        <h2>Thank you, {v.fullName.split(' ')[0]}.</h2>
        <p>Your project inquiry has been submitted. We'll be in touch within one business day.</p>
        <p>If your project is time-sensitive, call us at <a href={TEL} style={{ color: 'var(--cu)' }}>{PHONE}</a>.</p>
        <button className="textlink" style={{ marginTop: '1rem' }} onClick={() => { setSubmitted(false); setFailure(null); setErrors({}); setV({ fullName: '', phone: '', email: '', service: '', message: '', website: '' }); }} data-testid="button-new-request">Send another request</button>
      </div>
    );
  }

  const err = (k: keyof Errors) => errors[k] ? <span className="err" id={`${k}-err`}>{errors[k]}</span> : null;
  return (
    <div className="qform" ref={boxRef} id="quote">
      <p className="eyebrow">Free estimate</p>
      <h2>{title}</h2>
      <p className="sub">{sub}</p>
      <form name="contact" method="POST" action={import.meta.env.BASE_URL} data-netlify="true" data-netlify-honeypot="website" onSubmit={onSubmit} noValidate aria-busy={isSubmitting}>
        <input type="hidden" name="form-name" value="contact" />
        {import.meta.env.DEV && <p className="note" style={{ marginBottom: '1rem' }}>Preview only: submissions activate when deployed to Netlify with form detection enabled.</p>}
        {failure && <div className="alert" role="alert" data-testid="status-quote-error">{failure} You can also call <a href={TEL}>{PHONE}</a>.</div>}
        <div className="fld"><label htmlFor="q-name">Full Name *</label>
          <input ref={nameRef} id="q-name" name="fullName" required autoComplete="name" value={v.fullName} onChange={set('fullName')} maxLength={120} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? 'fullName-err' : undefined} data-testid="input-fullname" />{err('fullName')}</div>
        <div className="row2">
          <div className="fld"><label htmlFor="q-phone">Phone *</label>
            <input id="q-phone" name="phone" required type="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} maxLength={40} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-err' : undefined} data-testid="input-phone" />{err('phone')}</div>
          <div className="fld"><label htmlFor="q-email">Email *</label>
            <input id="q-email" name="email" required type="email" autoComplete="email" value={v.email} onChange={set('email')} maxLength={254} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} data-testid="input-email" />{err('email')}</div>
        </div>
        <div className="fld"><label htmlFor="q-service">Project Type *</label>
          <select id="q-service" name="service" required value={v.service} onChange={set('service')} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-err' : undefined} data-testid="select-service">
            <option value="" disabled>Select a service…</option>
            {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>{err('service')}</div>
        <div className="fld"><label htmlFor="q-msg">Tell us about your project <i>(optional)</i></label>
          <textarea id="q-msg" name="message" rows={3} value={v.message} onChange={set('message')} maxLength={5000} data-testid="input-message" /></div>
        <div className="hp" aria-hidden="true"><label htmlFor="q-web">Website</label><input id="q-web" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} /></div>
        <button className="btn btn-cu" type="submit" disabled={isSubmitting} data-testid="button-submit-quote">
          {isSubmitting ? <><span className="spin" /> Sending…</> : <>Send Request <ArrowRight size={13} /></>}
        </button>
        <p className="note">Prefer to talk? Call <a href={TEL}>{PHONE}</a></p>
      </form>
    </div>
  );
}
