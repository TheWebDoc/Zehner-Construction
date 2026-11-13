import { Fragment, useEffect, type ReactNode } from 'react';
import { Link, useParams } from 'wouter';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CtaBand, QuoteBtn, useMeta } from '@/site/Layout';
import { IMG } from '@/site/data';
import { servicePageBySlug } from '@/site/service-pages';
import { blogPostBySlug, readingMinutes, type BlogBlock, type BlogPost } from '@/site/blog-posts';
import { blogStructuredData } from '@/site/blog-seo';
import NotFound from './not-found';
import './blog.css';

function rich(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>);
}

function Block({ b }: { b: BlogBlock }) {
  if (b.kind === 'h3') return <h3>{b.text}</h3>;
  if (b.kind === 'ul') return <ul>{b.items.map((t) => <li key={t}><span>{rich(t)}</span></li>)}</ul>;
  if (b.kind === 'ol') return <ol>{b.items.map((t) => <li key={t.lead}><div><strong>{t.lead}</strong>{t.text}</div></li>)}</ol>;
  return <p>{rich(b.text)}</p>;
}

function Article({ post }: { post: BlogPost }) {
  useMeta(post.seoTitle, post.description);
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let schema = document.getElementById('blog-schema');
    if (!schema) { schema = document.createElement('script'); schema.id = 'blog-schema'; schema.setAttribute('type', 'application/ld+json'); document.head.appendChild(schema); }
    schema.textContent = JSON.stringify(blogStructuredData(post));
    let og = document.querySelector('meta[property="og:type"]');
    if (!og) { og = document.createElement('meta'); og.setAttribute('property', 'og:type'); document.head.appendChild(og); }
    og.setAttribute('content', 'article');
    return () => {
      document.getElementById('blog-schema')?.remove();
      document.querySelector('meta[property="og:type"]')?.setAttribute('content', 'website');
    };
  }, [post]);
  const related = post.relatedServices.map(servicePageBySlug).filter((p): p is NonNullable<typeof p> => !!p);
  return (
    <article className="blog">
      <section className="phead art-head"><div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><ol>
          <li><Link href="/" data-testid="link-crumb-home">Home</Link></li>
          <li><Link href="/blog" data-testid="link-crumb-blog">Blog</Link></li>
          <li aria-current="page">{post.eyebrow}</li>
        </ol></nav>
        <div className="bar rise" /><p className="eyebrow rise">{post.eyebrow}</p>
        <h1 className="rise d1" data-testid="text-article-title">{post.title}</h1>
        <p className="lead rise d2">{post.excerpt}</p>
        <div className="blog-meta rise d3"><span>Kelowna &amp; Okanagan</span><span>{readingMinutes(post)} min read</span></div>
      </div></section>

      <figure className="art-hero"><img src={IMG(post.image.src)} alt={post.image.alt} /></figure>

      <div className="wrap art-grid">
        <aside className="art-toc" aria-label="In this guide">
          <div className="bar" /><p className="eyebrow">In this guide</p>
          <ol>{post.body.map((s, i) => (
            <li key={s.id}><a href={`#${s.id}`} data-testid={`link-toc-${s.id}`}><span>{String(i + 1).padStart(2, '0')}</span>{s.heading}</a></li>
          ))}</ol>
        </aside>
        <div>
          <div className="art-body" data-testid="text-article-body">
            {post.body.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>{s.heading}</h2>
                {s.blocks.map((b, i) => <Block key={i} b={b} />)}
              </section>
            ))}
            <div className="art-related">
              <p className="kicker">Related services</p>
              <h2 className="h">Planning a renovation of your own?</h2>
              <div className="sd-related">
                {related.map((p) => (
                  <Link key={p.slug} href={`/services/${p.slug}`} data-testid={`link-related-${p.slug}`}>
                    <span className="t">{p.name}</span><span className="d">{p.linkText}</span><ArrowRight size={16} />
                  </Link>
                ))}
                <QuoteBtn service="Home Renovation" className="textlink" testId="button-quote-article">Discuss your project goals <ArrowRight size={12} /></QuoteBtn>
              </div>
            </div>
            <Link href="/blog" className="textlink art-back" data-testid="link-back-blog"><ArrowLeft size={12} /> All planning notes</Link>
          </div>
        </div>
      </div>

      <CtaBand eyebrow="Home renovations in Kelowna" title="Plan it properly from the start." text="Share your priorities, a budget range and your preferred timing. We will give you a straight answer and an honest quote." label="Request a Quote" service="Home Renovation" />
    </article>
  );
}

export default function BlogArticle({ slug }: { slug?: string }) {
  const params = useParams<{ slug?: string }>();
  const post = blogPostBySlug(slug ?? params.slug ?? '');
  if (!post) return <NotFound />;
  return <Article post={post} />;
}

