import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { IMG, TEL, PHONE } from '@/site/data';
import { CtaBand, QuoteBtn, useMeta } from '@/site/Layout';
import { servicePageBySlug, servicePages } from '@/site/service-pages';
import NotFound from '@/pages/not-found';

export default function ServiceDetail({ slug }: { slug: string }) {
  const p = servicePageBySlug(slug);
  useMeta(p?.title ?? 'Page not found | Zehner Construction Solutions', p?.description ?? 'This page could not be found.');
  if (!p) return <NotFound />;
  const related = p.related.map((r) => servicePages.find((x) => x.slug === r)).filter((x): x is NonNullable<typeof x> => !!x);
  return (
    <>
      <section className="phead sd-head"><div className="wrap">
        <nav aria-label="Breadcrumb" className="crumbs rise">
          <ol>
            <li><Link href="/" data-testid="link-crumb-home">Home</Link></li>
            <li><Link href="/services" data-testid="link-crumb-services">Services</Link></li>
            <li aria-current="page">{p.name}</li>
          </ol>
        </nav>
        <div className="bar rise" /><p className="eyebrow rise">{p.eyebrow}</p>
        <h1 className="rise d1" data-testid="text-service-heading">{p.heading}</h1>
        <div className="sd-intro rise d2">{p.intro.map((t, i) => <p key={i} className="lead">{t}</p>)}</div>
        <div className="hero-ctas rise d3" style={{ marginTop: '2.5rem' }}>
          <QuoteBtn service={p.service} testId="button-quote-detail-top">Request a {p.name} Quote <ArrowRight size={13} /></QuoteBtn>
          <a href={TEL} className="btn btn-line" data-testid="link-detail-phone">Call {PHONE}</a>
        </div>
      </div></section>

      {p.image && (
        <div className="wrap sd-img reveal"><img src={IMG(p.image.src)} alt={p.image.alt} loading="lazy" width={1280} height={640} /></div>
      )}

      <section className="sec first"><div className="wrap g12">
        <div className="reveal"><div className="bar" /><p className="eyebrow">Scope of work</p></div>
        <div>
          <h2 className="h reveal sd-h2">What this service can include</h2>
          <ul className="sd-scope">
            {p.scope.map((s, i) => (
              <li key={s.t} className="reveal"><span className="num">0{i + 1}</span><div><h3>{s.t}</h3><p>{s.d}</p></div></li>
            ))}
          </ul>
        </div>
      </div></section>

      <section className="sec card"><div className="wrap g12">
        <div className="reveal"><div className="bar" /><p className="eyebrow">Planning guide</p></div>
        <div>
          <h2 className="h reveal sd-h2">Planning your project, step by step</h2>
          <div className="sd-plan">
            {p.planning.map((s) => (
              <div key={s.h} className="reveal"><h3>{s.h}</h3>{s.p.map((t, i) => <p key={i}>{t}</p>)}</div>
            ))}
          </div>
        </div>
      </div></section>

      <section className="sec"><div className="wrap g12">
        <div className="reveal"><div className="bar" /><p className="eyebrow">Kelowna &amp; Okanagan</p></div>
        <div>
          <h2 className="h reveal sd-h2">Local considerations</h2>
          <div className="vals">
            {p.local.map((l) => <div key={l.t} className="val reveal"><h3>{l.t}</h3><p className="lead">{l.d}</p></div>)}
          </div>
        </div>
      </div></section>

      <section className="sec card"><div className="wrap g12">
        <div className="reveal"><div className="bar" /><p className="eyebrow">Before you call</p></div>
        <div>
          <h2 className="h reveal sd-h2">A short preparation checklist</h2>
          <ol className="sd-scope sd-prep">
            {p.prep.map((t, i) => <li key={t} className="reveal"><span className="num">0{i + 1}</span><p>{t}</p></li>)}
          </ol>
          <p className="lead reveal" style={{ marginTop: '2rem' }}>None of this is required to get in touch. It simply helps us understand the project sooner and give you a more useful first conversation.</p>
        </div>
      </div></section>

      <section className="sec"><div className="wrap g12">
        <div className="reveal"><div className="bar" /><p className="eyebrow">Questions</p></div>
        <div>
          <h2 className="h reveal sd-h2">Frequently asked questions</h2>
          <div className="sd-faq">
            {p.faqs.map((f, i) => (
              <details key={f.q} className="reveal" data-testid={`faq-${i}`}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div style={{ marginTop: '2.5rem' }} className="reveal">
            <QuoteBtn service={p.service} className="btn btn-line" testId="button-quote-detail-faq">Ask about your project <ArrowRight size={13} /></QuoteBtn>
          </div>
        </div>
      </div></section>

      <section className="sec card"><div className="wrap g12">
        <div className="reveal"><div className="bar" /><p className="eyebrow">Related services</p></div>
        <div className="sd-related">
          {related.map((r) => (
            <Link key={r.slug} href={`/services/${r.slug}`} className="reveal" data-testid={`link-related-${r.slug}`}>
              <span className="t">{r.name} in Kelowna</span>
              <span className="d">{r.linkText}</span>
              <ArrowRight size={16} />
            </Link>
          ))}
          <Link href="/services" className="textlink" data-testid="link-related-all">View all services <ArrowRight size={12} /></Link>
          {slug === 'home-renovations' && (
            <Link href="/blog/home-renovations-kelowna-planning-guide" className="textlink">Read our Kelowna home renovation planning guide <ArrowRight size={12} /></Link>
          )}
        </div>
      </div></section>

      <CtaBand service={p.service} eyebrow="Start a Conversation" title="Let's talk it through." text={`Tell us about your ${p.name.toLowerCase()} project in Kelowna or the Okanagan. We'll have a straightforward conversation and give you an honest quote.`} label="Request a Quote" />
    </>
  );
}
