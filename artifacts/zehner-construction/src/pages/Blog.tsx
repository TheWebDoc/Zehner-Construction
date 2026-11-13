import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';
import { CtaBand, QuoteBtn, useMeta } from '@/site/Layout';
import { IMG } from '@/site/data';
import { blogIndexSeo, blogPosts, readingMinutes } from '@/site/blog-posts';
import './blog.css';

const STEPS: [string, string][] = [
  ['Name the problem', 'Which rooms frustrate you, and what would make daily routines easier.'],
  ['Set a working budget', 'Including trades, approvals, disposal and a contingency for what sits behind the walls.'],
  ['Settle the layout', 'Plumbing, structure, storage and light, before anyone talks about tile.'],
  ['Choose materials for use', 'Surfaces that suit your household, the Okanagan climate and the way the room works.'],
];

export default function Blog() {
  useMeta(blogIndexSeo.title, blogIndexSeo.description);
  return (
    <div className="blog">
      <section className="phead"><div className="wrap">
        <div className="bar rise" /><p className="eyebrow rise">Planning notes</p>
        <h1 className="rise d1">Renovation planning for Kelowna homes</h1>
        <p className="lead rise d2">Practical guidance for homeowners in Kelowna and the Okanagan Valley who want to think a project through before construction starts. Straight answers about scope, budget, layout and materials to help you prepare for a conversation with your contractor.</p>
      </div></section>

      <section className="sec first"><div className="wrap blog-intro">
        <div><div className="bar" /><p className="eyebrow">Why plan first</p></div>
        <div>
          <div className="prose lead">
            <p>Most renovation stress does not come from the construction itself. It comes from decisions made too late: a fixture chosen before the plumbing was checked, a wall opened without a plan for what was behind it, or a budget that only accounted for the finishes you can see. Good planning moves those decisions to the start, when they are cheapest to change and easiest to think through.</p>
            <p>Homes in Kelowna vary a great deal. An older house in an established neighbourhood can hide outdated wiring or past water damage, while a newer build may have layout limits set by its structure and services. The Okanagan climate matters too, with hot, dry summers, cooler winters and a lifestyle that often spills out onto decks and patios. Each of these shapes which materials hold up, which upgrades are worth doing while walls are open, and how the work should be sequenced.</p>
            <p>This is where we share that thinking. The articles here are meant to help you arrive at a first conversation with a contractor already knowing your priorities, your rough budget range and the questions worth asking. That makes estimates easier to compare and keeps the project grounded in how your household actually lives.</p>
            <p>A sound renovation plan usually follows the same order, whatever the room:</p>
          </div>
          <ol className="blog-steps">
            {STEPS.map(([t, d]) => <li key={t}><div><strong>{t}</strong>{d}</div></li>)}
          </ol>
        </div>
      </div></section>

      <section className="sec card"><div className="wrap">
        <div className="sec-head">
          <div><div className="bar" /><p className="eyebrow">Read the guide</p></div>
          <QuoteBtn service="Home Renovation" className="textlink" testId="button-quote-blog">Talk through your project <ArrowRight size={12} /></QuoteBtn>
        </div>
        {blogPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-feature" data-testid={`card-post-${post.slug}`}>
            <div className="img"><img src={IMG(post.image.src)} alt={post.image.alt} loading="lazy" /></div>
            <div className="txt">
              <div className="blog-meta"><span>{post.eyebrow}</span><span>{readingMinutes(post)} min read</span></div>
              <h2>{post.title}</h2>
              <p className="lead">{post.excerpt}</p>
              <span className="go">Read the guide <ArrowRight size={13} /></span>
            </div>
          </Link>
        ))}
      </div></section>

      <CtaBand eyebrow="Start planning" title="Have a project in mind?" text="Tell us what is not working in your home and what you would like to change. We will help you shape it into a clear, buildable scope." label="Request a Quote" service="Home Renovation" />
    </div>
  );
}
