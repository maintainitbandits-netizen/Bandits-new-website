import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import CTASection from '../components/CTASection';
import { srcSetFor, SIZES_CARD } from '../lib/responsiveImage';

const Blog = () => (
  <div>
    <SEO
      title="Property Care & Make-Ready Guides | Maintain It Bandits LLC"
      description="Practical guides to cleaning, rental make-readys, lawn care and landscaping for Austin-area property owners and managers."
      keywords="Austin property care guides, rental make ready tips, landscaping tips Austin, lawn care guides Texas"
      path="/blog"
    />
    <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }]} />

    <section className="py-16 bg-[#0a0a0a] border-b border-[#161616]">
      <div className="max-w-5xl mx-auto px-5 lg:px-8 text-center">
        <span className="chip inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-widest font-medium uppercase">Blog</span>
        <h1 className="font-serif text-5xl md:text-6xl text-white mt-5">Property Care Tips &amp; Local Guides</h1>
        <p className="text-neutral-400 mt-6 max-w-2xl mx-auto leading-relaxed">Practical ideas for rental make-ready work, cleaning, landscaping and lawn care in the Austin area.</p>
      </div>
    </section>

    <section className="py-16">
      <div className="max-w-6xl mx-auto px-5 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BLOG_POSTS.map(p => (
          <Link to={`/blog/${p.slug}`} key={p.slug} className="svc-card bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl overflow-hidden group">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={p.image} srcSet={srcSetFor(p.image)} sizes={SIZES_CARD} alt={p.imageAlt || p.title} width={p.imageWidth} height={p.imageHeight} className={`w-full h-full transition-transform duration-700 ${p.imageLayout === 'before-after' ? 'object-contain bg-[#111]' : 'object-cover group-hover:scale-105'}`} loading="lazy" />
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                <span className="chip px-2 py-0.5 rounded-full flex items-center gap-1"><Tag size={11}/> {p.category}</span>
                <span className="flex items-center gap-1"><Calendar size={12}/> {new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</span>
                <span className="flex items-center gap-1"><Clock size={12}/> {p.readTime}</span>
              </div>
              <h2 className="text-white font-semibold text-lg mt-3 group-hover:text-green-400 transition-colors">{p.title}</h2>
              <p className="text-neutral-400 text-sm mt-3 leading-relaxed line-clamp-3">{p.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-green-400 font-medium text-sm">Read More <ArrowRight size={14}/></span>
            </div>
          </Link>
        ))}
      </div>
    </section>

    {/* RELATED SERVICES */}
    <section className="py-16 bg-[#080808] border-t border-[#161616]">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <h2 className="font-serif text-3xl md:text-4xl text-white text-center">Related Services</h2>
        <p className="text-neutral-400 mt-4 text-center max-w-2xl mx-auto">Need help with the work in these guides? Explore the services behind them.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-9">
          {[
            { label: 'Lawn Mowing & Maintenance', to: '/services/lawn-mowing' },
            { label: 'Landscaping & Design', to: '/services/landscaping' },
            { label: 'Cleaning Services', to: '/services/cleaning' },
            { label: 'Rental Make Ready Services', to: '/services/make-ready-services' },
            { label: 'Interior Painting', to: '/services/interior-painting' },
            { label: 'Pressure Washing', to: '/services/pressure-washing' },
          ].map(s => (
            <Link key={s.to} to={s.to} className="px-5 py-2.5 rounded-full bg-[#0f0f0f] border border-[#1f1f1f] text-neutral-300 hover:text-green-400 hover:border-green-500/40 transition-colors text-sm inline-flex items-center gap-2">{s.label} <ArrowRight size={14}/></Link>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </div>
);

export default Blog;
