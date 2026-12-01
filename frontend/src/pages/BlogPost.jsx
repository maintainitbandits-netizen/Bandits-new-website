import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, User } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import CTASection from '../components/CTASection';
import BeforeAfterPhoto from '../components/BeforeAfterPhoto';
import { COMPANY } from '../mock';
import { srcSetFor, SIZES_CARD, SIZES_ARTICLE } from '../lib/responsiveImage';

// Inline markdown: **bold** and [link text](/path)
const mdInline = (t) => t
  .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white">$1</strong>')
  .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-green-400 hover:underline">$1</a>');

const renderBlock = (b, i) => {
  if (b.type === 'h2') return <h2 key={i} className="font-serif text-2xl md:text-3xl text-white mt-10 mb-3">{b.text}</h2>;
  if (b.type === 'h3') return <h3 key={i} className="text-xl font-semibold text-white mt-8 mb-3">{b.text}</h3>;
  if (b.type === 'table') return (
    <div key={i} className="my-6 overflow-x-auto rounded-2xl border border-[#1c1c1c]">
      <table className="w-full text-sm text-left border-collapse">
        <thead>
          <tr className="bg-[#141414]">{b.headers.map((h, j) => (<th key={j} className="border-b border-[#2a2a2a] px-3 py-2 text-white font-semibold whitespace-nowrap">{h}</th>))}</tr>
        </thead>
        <tbody>
          {b.rows.map((row, j) => (
            <tr key={j} className="border-b border-[#1c1c1c] last:border-b-0">
              {row.map((cell, k) => (<td key={k} className="px-3 py-2 text-neutral-300 leading-relaxed align-top" dangerouslySetInnerHTML={{ __html: mdInline(cell) }} />))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  if (b.type === 'orderedList') return (
    <ol key={i} className="list-decimal pl-6 space-y-3 my-4 marker:text-green-400">
      {b.items.map((it, j) => (
        <li key={j} className="text-neutral-300 leading-relaxed pl-1" dangerouslySetInnerHTML={{ __html: mdInline(it) }} />
      ))}
    </ol>
  );
  if (b.type === 'callout') return (
    <aside key={i} className="my-6 rounded-2xl border border-green-500/30 bg-neutral-900 p-5">
      <p className="text-neutral-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: mdInline(b.text) }} />
    </aside>
  );
  if (b.type === 'list') return (
    <ul key={i} className="space-y-2 my-4">
      {b.items.map((it, j) => (
        <li key={j} className="text-neutral-300 leading-relaxed flex gap-3">
          <span className="text-green-400 mt-1">•</span>
          <span dangerouslySetInnerHTML={{ __html: mdInline(it) }} />
        </li>
      ))}
    </ul>
  );
  return <p key={i} className="text-neutral-300 leading-relaxed my-4" dangerouslySetInnerHTML={{ __html: mdInline(b.text) }} />;
};

const BlogPost = () => {
  const { slug } = useParams();
  const post = BLOG_POSTS.find(p => p.slug === slug);
  if (!post) return <Navigate to="/blog" replace />;
  const rentalPost = post.category === 'Make Ready & Turnovers';

  // Related service page for this post, by category with per-post overrides.
  // Posts with no matching service (e.g. the Christmas-lights guide, which
  // is advice only) get no link rather than a forced one.
  const CATEGORY_SERVICE = {
    'Lawn Care': { path: '/services/lawn-mowing', label: 'Lawn Mowing Services' },
    'Landscaping': { path: '/services/landscaping', label: 'Landscaping Services' },
    'Make Ready & Turnovers': { path: '/make-ready-turnovers', label: 'Make-Ready & Turnover Services' },
    'Cleaning': { path: '/services/cleaning', label: 'Cleaning Services' },
    'Seasonal': { path: '/services/seasonal-cleanup', label: 'Seasonal Cleanup Services' },
    'Pricing': { path: '/services/lawn-mowing', label: 'Lawn Mowing Services' },
  };
  const POST_SERVICE = {
    'spring-lawn-care-guide-austin-texas': { path: '/services/lawn-mowing', label: 'Lawn Mowing Services' },
    'mulching-guide-austin-texas-when-how-much': { path: '/services/mulching', label: 'Mulching Services' },
    'holiday-rental-turnover-austin-december-january': { path: '/make-ready-turnovers', label: 'Make-Ready & Turnover Services' },
    'curb-appeal-before-listing-austin-tx': { path: '/services/landscaping', label: 'Landscaping Services' },
    'pressure-washing-austin-tx-what-to-know': { path: '/services/pressure-washing', label: 'Pressure Washing Services' },
    'rodent-feces-cleanup-austin-tx-what-to-know': { path: '/services/cleaning', label: 'Cleaning Services' },
    'christmas-light-installation-austin-tx-guide': null,
  };
  const relatedService = slug in POST_SERVICE ? POST_SERVICE[slug] : CATEGORY_SERVICE[post.category];
  // Second, city-specific link for the same service (e.g. lawn posts point
  // at the Austin lawn-mowing page). The Christmas-lights guide has no
  // matching service, so it gets neither link.
  const relatedServiceCity = !relatedService ? null
    : relatedService.path === '/make-ready-turnovers'
      ? { path: '/services/make-ready-services/austin', label: 'Make-Ready Services in Austin' }
      : { path: `${relatedService.path}/austin`, label: `${relatedService.label} in Austin` };
  const related = [...BLOG_POSTS.filter(p => p.slug !== slug && p.category === post.category), ...BLOG_POSTS.filter(p => p.slug !== slug && p.category !== post.category)].slice(0, 3);
  const quoteLink = rentalPost ? `/contact?service=${slug === 'tenant-turnover-timeline-austin-tx' ? 'tenant-turnover-services' : 'make-ready-services'}` : '/contact';
  const imageUrl = new URL(post.image, 'https://www.maintainitbandits.com').href;
  // Intrinsic dimensions for the two JSON-imported posts (their JSON files
  // carry no width/height fields); every inline post carries imageWidth /
  // imageHeight in blog.js. Measured with PIL from the gallery files.
  const JSON_POST_IMAGE_DIMS = {
    'room-cleanup-before-after-make-ready-guide': [1448, 1086],
    'fall-cleanup-austin-rental-properties': [574, 971],
  };
  const heroDims = post.imageWidth ? [post.imageWidth, post.imageHeight] : JSON_POST_IMAGE_DIMS[post.slug];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    image: imageUrl,
    datePublished: post.date,
    // dateModified is recorded in blog.js (or the JSON post file) only where
    // git history proves a later modification for that post; it is never
    // invented, and posts never edited after publication carry none.
    ...(post.dateModified ? { dateModified: post.dateModified } : {}),
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://www.maintainitbandits.com/blog/${slug}` },
    author: { '@type': 'Organization', name: COMPANY.name },
    publisher: { '@type': 'Organization', name: COMPANY.name },
    description: post.excerpt,
  };

  // FAQ structured data, derived from the post's own FAQ section (the h2
  // "Frequently Asked Questions" followed by h3/p question/answer pairs) —
  // single source of truth, no duplicated Q&A. Answers are stripped to
  // plain text (bold markers and link markup removed) for the schema.
  const stripMd = (t) => t.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[(.+?)\]\(.+?\)/g, '$1');
  const faqStart = post.content.findIndex(b => b.type === 'h2' && b.text === 'Frequently Asked Questions');
  let faqSchema = null;
  if (faqStart >= 0) {
    const mainEntity = [];
    for (let j = faqStart + 1; j + 1 < post.content.length; j += 2) {
      const q = post.content[j];
      const a = post.content[j + 1];
      if (q.type !== 'h3' || a.type !== 'p') break;
      mainEntity.push({ '@type': 'Question', name: stripMd(q.text), acceptedAnswer: { '@type': 'Answer', text: stripMd(a.text) } });
    }
    if (mainEntity.length) faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity };
  }
  const schemas = [schema, faqSchema].filter(Boolean);

  return (
    <div>
      <SEO
        title={post.metaTitle || `${post.title} | Maintain It Bandits LLC`}
        description={post.metaDescription || post.excerpt}
        keywords={post.keywords}
        path={`/blog/${slug}`}
        image={imageUrl}
        imageAlt={post.imageAlt}
        type="article"
        schema={schemas}
      />
      <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }, { name: post.title, path: `/blog/${slug}` }]} />

      <article className="max-w-3xl mx-auto px-5 lg:px-8 py-12">
        <Link to="/blog" className="text-green-400 text-sm inline-flex items-center gap-2 hover:underline"><ArrowLeft size={14}/> Back to Blog</Link>
        <h1 className="font-serif text-4xl md:text-5xl text-white mt-6 leading-tight">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 mt-6">
          <span className="flex items-center gap-2"><User size={12}/> {post.author}</span>
          <span className="flex items-center gap-2"><Calendar size={12}/> {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</span>
          <span className="flex items-center gap-2"><Clock size={12}/> {post.readTime}</span>
        </div>
        {post.imageLayout === 'before-after' ? (
          <BeforeAfterPhoto src={post.image} alt={post.imageAlt} caption={post.imageCaption} loading="eager" className="mt-8" width={heroDims?.[0]} height={heroDims?.[1]} sizes={SIZES_ARTICLE} />
        ) : (
          <img src={post.image} srcSet={srcSetFor(post.image)} sizes={SIZES_ARTICLE} alt={post.imageAlt || post.title} width={heroDims?.[0]} height={heroDims?.[1]} className="w-full rounded-2xl border border-[#1a1a1a] mt-8 aspect-[16/9] object-cover" />
        )}
        <div className="mt-8">
          {post.content.map(renderBlock)}
        </div>

        <div className="mt-12 p-6 bg-[#0f0f0f] border border-green-500/20 rounded-2xl">
          <h3 className="font-serif text-2xl text-white">{rentalPost ? 'Planning your next rental turn?' : 'Need help with your Austin property?'}</h3>
          <p className="text-neutral-400 mt-2 text-sm">{rentalPost ? 'Share your checklist, property location and desired date. We’ll respond within 24 hours.' : 'Tell us what your property needs and request an estimate.'}</p>
          <Link to={quoteLink} className="btn-green inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold mt-5 text-sm">Request a Quote</Link>
          {relatedService && (
            <div className="mt-4 flex flex-col gap-2 items-start">
              <Link to={relatedService.path} className="inline-flex items-center gap-2 text-green-400 font-medium hover:underline text-sm">Learn more about {relatedService.label}</Link>
              {relatedServiceCity && <Link to={relatedServiceCity.path} className="inline-flex items-center gap-2 text-green-400 font-medium hover:underline text-sm">See {relatedServiceCity.label}</Link>}
            </div>
          )}
        </div>
      </article>

      <section className="py-16 bg-[#080808] border-t border-[#161616]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl text-white text-center">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {related.map(p => (
              <Link to={`/blog/${p.slug}`} key={p.slug} className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl overflow-hidden group hover:border-green-500/30 transition-colors">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} srcSet={srcSetFor(p.image)} sizes={SIZES_CARD} alt={p.imageAlt || p.title} width={p.imageWidth} height={p.imageHeight} className={`w-full h-full transition-transform duration-700 ${p.imageLayout === 'before-after' ? 'object-contain bg-[#111]' : 'object-cover group-hover:scale-105'}`} loading="lazy"/>
                </div>
                <div className="p-5">
                  <h3 className="text-white font-semibold text-base group-hover:text-green-400 transition-colors">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default BlogPost;
