import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Phone, Check, Package, ShieldCheck, Clock } from 'lucide-react';
import { BUNDLES } from '../data/bundles';
import { SERVICES, COMPANY } from '../mock';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import CTASection from '../components/CTASection';
import ServiceImageDisclosure from '../components/ServiceImageDisclosure';
import { SITE_ORIGIN, BUSINESS_SCHEMA_ID } from '../config/site';
import { srcSetFor, SIZES_CARD, SIZES_CARD_WIDE, SIZES_FULL } from '../lib/responsiveImage';

const BundleDetail = () => {
  const { slug } = useParams();
  const bundle = BUNDLES.find(b => b.slug === slug);
  if (!bundle) return <Navigate to="/bundles" replace />;

  const includedServices = bundle.services.map(s => SERVICES.find(svc => svc.slug === s)).filter(Boolean);
  const otherBundles = BUNDLES.filter(b => b.slug !== slug).slice(0, 2);
  // Bundle images live in bundles.js (no dimension fields), so intrinsic
  // sizes are mapped here from measured gallery files.
  const BUNDLE_IMAGE_DIMS = {
    'healthy-lawn': [960, 432],
    'complete-yard': [1320, 857],
    'full-yard-makeover': [1320, 861],
    'property-refresh': [1536, 2048],
    'spring-starter': [1200, 900],
    'rapid-turnover': [720, 960],
  };
  const quoteLink = bundle.quoteService ? `/contact?service=${bundle.quoteService}` : '/contact';
  const rentalBundle = ['make-ready-services', 'tenant-turnover-services'].includes(bundle.quoteService);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: bundle.name,
    description: bundle.description,
    image: new URL(bundle.image, SITE_ORIGIN).href,
    provider: { '@type': 'LocalBusiness', '@id': BUSINESS_SCHEMA_ID, name: COMPANY.name },
  };

  return (
    <div>
      <SEO
        title={`${bundle.name} | Custom Quote | Maintain It Bandits`}
        description={bundle.description.length > 155 ? `${bundle.description.slice(0, 155)}...` : bundle.description}
        keywords={`${bundle.name.toLowerCase()} Austin TX, property service bundle, custom quote`}
        path={`/bundles/${slug}`}
        image={bundle.image}
        imageAlt={bundle.imageAlt}
        schema={schema}
      />
      <Breadcrumbs items={[
        { name: 'Bundles', path: '/bundles' },
        { name: bundle.name, path: `/bundles/${slug}` },
      ]}/>

      {/* HERO */}
      <section className="py-16 bg-[#0a0a0a] border-b border-[#161616]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Link to="/bundles" className="text-green-400 text-sm inline-flex items-center gap-2 hover:underline"><ArrowLeft size={14}/> All Bundles</Link>
            <div className="flex items-center gap-2 mt-4">
              <span className="chip inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs tracking-widest font-medium uppercase"><Package size={12}/> Bundle</span>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl text-white mt-5 leading-tight">{bundle.name}</h1>
            <p className="text-green-400 italic text-lg mt-2">{bundle.tagline}</p>
            <p className="text-neutral-300 mt-5 leading-relaxed">{bundle.description}</p>

            <div className="mt-7 p-6 bg-[#0f0f0f] border border-green-500/30 rounded-2xl">
              <div className="text-green-400 font-bold text-3xl">Custom quote</div>
              <p className="text-neutral-400 text-sm mt-2">The work and schedule are confirmed for your property. Mention this combination and the work you need in your request.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <Link to={quoteLink} className="btn-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">Request a Quote <ArrowRight size={18}/></Link>
              <a href={`tel:${COMPANY.phoneRaw}`} className="btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold"><Phone size={18} className="text-green-400"/> {COMPANY.phone}</a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 bg-green-500/10 rounded-3xl blur-xl"/>
            <img src={bundle.image} srcSet={srcSetFor(bundle.image)} sizes={SIZES_FULL} alt={bundle.imageAlt || bundle.name} width={BUNDLE_IMAGE_DIMS[bundle.slug]?.[0]} height={BUNDLE_IMAGE_DIMS[bundle.slug]?.[1]} className="relative w-full aspect-[4/3] object-cover rounded-2xl border border-[#1a1a1a]"/>
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-7">
              <h2 className="font-serif text-2xl md:text-3xl text-white">Work to Discuss</h2>
              <p className="text-neutral-400 text-sm mt-3">Examples only; the work is confirmed for your property.</p>
              <ul className="mt-5 space-y-3">
                {bundle.includes.map((it, i) => (
                  <li key={i} className="flex items-start gap-3 text-neutral-200"><Check size={18} className="text-green-400 mt-1 flex-shrink-0"/> {it}</li>
                ))}
              </ul>
            </div>
            <div className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-7">
              <h2 className="font-serif text-2xl md:text-3xl text-white">Ideal For</h2>
              <p className="text-neutral-300 mt-4 leading-relaxed">{bundle.idealFor}</p>

              <h3 className="text-white font-semibold mt-7">Plan Your Project</h3>
              <p className="text-neutral-400 text-sm mt-3 leading-relaxed">Tell us the location, property type, work needed and desired date. We&apos;ll discuss the scope and availability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="py-20 bg-[#080808]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white text-center">Related Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
            {includedServices.map(s => (
              <Link to={`/services/${s.slug}`} key={s.slug} className="svc-card bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl overflow-hidden group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={s.image} srcSet={srcSetFor(s.image)} sizes={SIZES_CARD} alt={s.imageAlt || s.title} width={s.imageWidth} height={s.imageHeight} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy"/>
                  <ServiceImageDisclosure label={s.imageLabel} />
                </div>
                <div className="p-5">
                  <h3 className="text-white font-semibold">{s.title}</h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-green-400 text-sm">Learn More <ArrowRight size={14}/></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { icon: ShieldCheck, title: 'Licensed & Insured', text: 'Fully licensed and insured' },
            { icon: Clock, title: '24-Hour Response', text: 'Work timing depends on availability' },
            { icon: Package, title: 'Custom Quote', text: 'Based on your property and scope' },
          ].map((t, i) => (
            <div key={i} className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-6 text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-green-500/10 border border-green-500/30 grid place-items-center"><t.icon className="text-green-400" size={20}/></div>
              <div className="text-white font-semibold mt-4">{t.title}</div>
              <div className="text-neutral-400 text-sm mt-1">{t.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* OTHER BUNDLES */}
      <section className="py-16 bg-[#080808]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white text-center">Explore Other Bundles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {otherBundles.map(b => (
              <Link to={`/bundles/${b.slug}`} key={b.slug} className="svc-card bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl overflow-hidden group hover:border-green-500/30 transition-colors">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={b.image} srcSet={srcSetFor(b.image)} sizes={SIZES_CARD_WIDE} alt={b.imageAlt || b.name} width={BUNDLE_IMAGE_DIMS[b.slug]?.[0]} height={BUNDLE_IMAGE_DIMS[b.slug]?.[1]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy"/>
                </div>
                <div className="p-5">
                  <h3 className="text-white font-semibold">{b.name}</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-green-400 font-bold text-xl">Custom quote</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {rentalBundle ? <section className="py-20"><div className="max-w-4xl mx-auto px-5 lg:px-8 text-center"><h2 className="font-serif text-3xl text-white">Ready to discuss your rental?</h2><p className="text-neutral-400 mt-4">Tell us about the property, your checklist and desired date.</p><Link to={quoteLink} className="btn-green inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold mt-7">Request a Quote <ArrowRight size={16}/></Link></div></section> : <CTASection quoteLink={quoteLink} />}
    </div>
  );
};

export default BundleDetail;
