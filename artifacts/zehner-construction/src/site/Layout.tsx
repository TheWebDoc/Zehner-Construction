import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, ArrowRight } from 'lucide-react';
import { IMG, PHONE, TEL, type Service } from './data';
import { servicePages } from './service-pages';
import { publicUrl, serviceStructuredData } from './seo';

export function useQuote() {
  const [, nav] = useLocation();
  return (service?: Service) => {
    if (document.getElementById('quote')) window.dispatchEvent(new CustomEvent('zehner:quote', { detail: service }));
    else nav(service ? `/contact?service=${encodeURIComponent(service)}` : '/contact');
  };
}

export function QuoteBtn({ service, children, className = 'btn btn-cu', testId }: { service?: Service; children: ReactNode; className?: string; testId?: string }) {
  const go = useQuote();
  return <button className={className} onClick={() => go(service)} data-testid={testId ?? 'button-quote'}>{children}</button>;
}

export function useMeta(title: string, desc: string) {
  const [path] = useLocation();
  useEffect(() => {
    document.title = title;
    let m = document.querySelector('meta[name=description]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
    m.setAttribute('content', desc);
    for (const [property, content] of [['og:title', title], ['og:description', desc], ['twitter:title', title], ['twitter:description', desc]]) {
      const attribute = property.startsWith('twitter:') ? 'name' : 'property';
      let tag = document.querySelector(`meta[${attribute}="${property}"]`);
      if (!tag) { tag = document.createElement('meta'); tag.setAttribute(attribute, property); document.head.appendChild(tag); }
      tag.setAttribute('content', content);
    }
    const url = publicUrl(path === '/' ? '/' : path.replace(/\/$/, ''));
    if (url) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel', 'canonical'); document.head.appendChild(canonical); }
      canonical.setAttribute('href', url);
      let ogUrl = document.querySelector('meta[property="og:url"]');
      if (!ogUrl) { ogUrl = document.createElement('meta'); ogUrl.setAttribute('property', 'og:url'); document.head.appendChild(ogUrl); }
      ogUrl.setAttribute('content', url);
    }
    const service = servicePages.find(page => path.replace(/\/$/, '') === `/services/${page.slug}`);
    let schema = document.getElementById('service-schema');
    if (service) {
      if (!schema) { schema = document.createElement('script'); schema.id = 'service-schema'; schema.setAttribute('type', 'application/ld+json'); document.head.appendChild(schema); }
      schema.textContent = JSON.stringify(serviceStructuredData(service.heading, service.description, path));
    } else {
      schema?.remove();
    }
  }, [title, desc, path]);
}

function useReveal(loc: string) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [loc]);
}

export function Layout({ children }: { children: ReactNode }) {
  const [loc] = useLocation();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const go = useQuote();
  useReveal(loc);
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [loc]);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  const links = [['/services', 'Services'], ['/about', 'About'], ['/blog', 'Blog'], ['/contact', 'Contact']];
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className={`hdr ${solid || open ? 'solid' : ''}`}>
        <div className="wrap">
          <Link href="/" className="logo" data-testid="link-home"><img src={IMG('logo')} alt="Zehner Construction Solutions" /></Link>
          <nav className="nav" aria-label="Main navigation">
            {links.map(([h, l]) => <Link key={h} href={h} className={loc === h || loc.startsWith(`${h}/`) ? 'on' : ''} data-testid={`link-nav-${l.toLowerCase()}`}>{l}</Link>)}
            <a href={TEL} className="pill" data-testid="link-phone-header">{PHONE}</a>
            <a href="#quote" className="pill cu" onClick={(e) => { e.preventDefault(); go(); }} data-testid="link-quote-header">Get a Quote</a>
          </nav>
          <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)} data-testid="button-menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </header>
      {open && (
        <nav className="mnav" aria-label="Mobile navigation">
          {links.map(([h, l]) => <Link key={h} href={h} className="big">{l}</Link>)}
          <a href={TEL} className="btn btn-line">Call {PHONE}</a>
          <button className="btn btn-cu" onClick={() => { setOpen(false); go(); }}>Get a Quote <ArrowRight size={13} /></button>
        </nav>
      )}
      <main id="main">{children}</main>
      <footer className="ftr">
        <div className="wrap ftr-top">
          <div><img src={IMG('logo')} alt="Zehner Construction Solutions" /><p style={{ maxWidth: '20rem' }}>Home renovations, custom carpentry, decks, roofing, fencing, and property maintenance. Kelowna and the Okanagan Valley.</p>
            <QuoteBtn className="textlink" testId="button-quote-footer">Request a Quote <ArrowRight size={12} /></QuoteBtn></div>
          <div><p className="eyebrow">Navigation</p>{links.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</div>
          <div><p className="eyebrow">Services</p>{servicePages.map((p) => <Link key={p.slug} href={`/services/${p.slug}`} data-testid={`link-footer-${p.slug}`}>{p.name}</Link>)}</div>
          <div><p className="eyebrow">Contact</p>
            <a href={TEL}>{PHONE}</a>
            <a href="mailto:zehnerconstructionsolutions@zehnerconstruction.ca">zehnerconstructionsolutions@zehnerconstruction.ca</a>
            <p>Kelowna &amp; the Okanagan Valley<br />British Columbia, Canada</p></div>
        </div>
        <div className="wrap ftr-bot"><span>© {new Date().getFullYear()} Zehner Construction Solutions. All rights reserved.</span><span>Licensed &amp; Insured · Kelowna, BC</span></div>
      </footer>
      <div className="mbar"><a href={TEL} data-testid="link-phone-mobile">Call Now</a><button onClick={() => go()} data-testid="button-quote-mobile">Get a Quote</button></div>
    </>
  );
}

export function CtaBand({ eyebrow, title, text, label, service }: { eyebrow: string; title: string; text: string; label: string; service?: Service }) {
  return (
    <section className="sec card"><div className="wrap cta-grid">
      <div><p className="eyebrow reveal" style={{ marginBottom: '2rem' }}>{eyebrow}</p><h2 className="h huge reveal">{title}</h2><p className="lead reveal" style={{ maxWidth: '36rem', margin: 0 }}>{text}</p></div>
      <div className="reveal"><QuoteBtn service={service} className="btn btn-cu btn-lg" testId="button-quote-band">{label} <ArrowRight size={13} /></QuoteBtn><a href={TEL} className="textlink" style={{ color: 'rgba(245,245,245,.6)' }}>or call {PHONE}</a></div>
    </div></section>
  );
}
