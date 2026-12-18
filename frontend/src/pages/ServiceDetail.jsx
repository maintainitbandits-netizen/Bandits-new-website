import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowRight, Phone, Check, ShieldCheck, Clock, DollarSign, MapPin } from 'lucide-react';
import { SERVICES, COMPANY, SERVICE_AREAS } from '../mock';
import { SERVICE_SEO, SERVICE_AREAS_DETAIL } from '../seo';
import { withCity } from '../data/serviceCity';
import { MAKE_READY_AREAS, MAKE_READY_AREA_INTRO } from '../data/makeReady';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import CTASection from '../components/CTASection';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import ServiceImageDisclosure from '../components/ServiceImageDisclosure';
import { GALLERY } from '../data/gallery';
import { BLOG_POSTS } from '../data/blog';
import { BUNDLES } from '../data/bundles';
import { SITE_ORIGIN, BUSINESS_SCHEMA_ID, SERVICE_AREA_TOWNS } from '../config/site';
import paintingServices from '../data/paintingServices.json';
import interiorPaintingProjects from '../data/paintingProjects.json';
import exteriorPaintingProjects from '../data/exteriorPaintingProjects.json';
import { srcSetFor, SIZES_CARD, SIZES_HERO } from '../lib/responsiveImage';
import { mdInline } from '../lib/mdInline';

const ServiceDetail = () => {
  const { slug } = useParams();
  const svc = SERVICES.find(s => s.slug === slug);
  if (!svc) return <Navigate to="/services" replace />;
  const seo = SERVICE_SEO[slug] || {};
  const austinMeta = SERVICE_AREAS_DETAIL['austin'];
  const isRental = slug === 'make-ready-services' || slug === 'tenant-turnover-services';
  const isPainting = slug === 'interior-painting' || slug === 'exterior-painting';
  // Blinds is a new service line: the H1 names the service directly instead
  // of the template's "{title} in Austin, TX" form.
  const isBlinds = slug === 'blinds-installation';
  // Commercial cleaning is one Austin/Central Texas page (no city pages);
  // its area chips go to the area hubs like blinds.
  const hasNoCityPages = isBlinds || slug === 'commercial-cleaning';
  const paintingProjects = slug === 'interior-painting' ? interiorPaintingProjects : slug === 'exterior-painting' ? exteriorPaintingProjects : null;
  const paintingType = slug === 'interior-painting' ? 'interior' : 'exterior';
  // Every service CTA preselects that service on the contact form
  // (initialQuote matches ?service= by slug) — rental and painting
  // also open the expanded quote details there.
  const quoteLink = `/contact?service=${slug}`;
  const sodProject = slug === 'sod-installation' ? GALLERY.find(project => project.id === 213) : null;

  // Full service area for schema: the 12 cities (SERVICE_AREAS) or the
  // make-ready areas, plus the 7 added towns not already listed there.
  // Towns are formatted to match the base list's style ("Manor TX" vs
  // "Manor"); no dedicated city pages exist for them.
  const baseAreaNames = (isRental || isPainting ? MAKE_READY_AREAS : SERVICE_AREAS).map(a => a.name);
  const townsSuffix = (baseAreaNames[0] || '').endsWith(' TX') ? ' TX' : '';
  const fullAreaServed = [
    ...baseAreaNames,
    ...SERVICE_AREA_TOWNS.filter(t => !baseAreaNames.some(n => n.replace(/ TX$/, '') === t))
      .map(t => `${t}${townsSuffix}`),
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_ORIGIN}/services/${slug}#service`,
    'name': svc.title,
    'url': `${SITE_ORIGIN}/services/${slug}`,
    'serviceType': svc.title,
    'provider': {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_SCHEMA_ID,
      'name': COMPANY.name,
      'telephone': COMPANY.phone,
      'email': COMPANY.email,
      'areaServed': fullAreaServed,
    },
    'description': svc.description,
    'areaServed': fullAreaServed,
  };

  // FAQ structured data → rich results in Google
  const faqSchema = seo.faqs && seo.faqs.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: seo.faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  // Breadcrumb structured data comes from the shared Breadcrumbs component
  // (single emitter) — no per-page BreadcrumbList here.
  const schemas = [serviceSchema, faqSchema].filter(Boolean);

  // Prefer editorially-chosen related services when available
  const relatedServices = svc.related
    ? svc.related
        .map(r => SERVICES.find(s => s.slug === r))
        .filter(Boolean)
        .slice(0, 3)
    : SERVICES.filter(s => s.slug !== slug).slice(0, 3);

  // Blog guides genuinely related to this service — same map as the city
  // pages, plus the rental services (which the city pages divert elsewhere).
  const RELATED_GUIDES = {
    'lawn-mowing': ['when-to-mow-st-augustine-grass-austin', 'when-to-plant-st-augustine-grass-austin', 'bermuda-vs-st-augustine-vs-zoysia-austin', 'austin-lawn-watering-schedule-monthly-guide', 'how-much-does-lawn-care-cost-austin-tx'],
    'landscaping': ['best-native-texas-plants-low-maintenance-landscape', 'curb-appeal-before-listing-austin-tx'],
    'fertilization': ['fall-lawn-care-checklist-central-texas', 'spring-lawn-care-guide-austin-texas', 'austin-lawn-watering-schedule-monthly-guide', 'how-much-does-lawn-care-cost-austin-tx', 'when-to-plant-st-augustine-grass-austin'],
    'sod-installation': ['when-to-plant-st-augustine-grass-austin', 'bermuda-vs-st-augustine-vs-zoysia-austin'],
    'property-maintenance': ['austin-rental-make-ready-checklist-landlords', 'curb-appeal-before-listing-austin-tx'],
    'commercial-cleaning': ['deep-cleaning-vs-regular-cleaning-austin-tx', 'how-much-does-house-cleaning-cost-austin-tx'],
    'cleaning': ['move-out-cleaning-checklist-austin-tx', 'move-in-cleaning-service-austin-tx', 'deep-cleaning-vs-regular-cleaning-austin-tx', 'how-much-does-house-cleaning-cost-austin-tx'],
    'mulching': ['mulching-guide-austin-texas-when-how-much'],
    'mulch-rock-installation': ['mulching-guide-austin-texas-when-how-much', 'best-native-texas-plants-low-maintenance-landscape'],
    'seasonal-cleanup': ['fall-lawn-care-checklist-central-texas', 'winter-lawn-care-austin-texas-dormant-grass'],
    'pressure-washing': ['pressure-washing-austin-tx-what-to-know'],
    'junk-haul-off': ['move-out-cleaning-checklist-austin-tx'],
    'yard-work': ['spring-lawn-care-guide-austin-texas', 'fall-lawn-care-checklist-central-texas'],
    'shrub-trimming': ['best-native-texas-plants-low-maintenance-landscape'],
    'flower-bed-planting': ['best-native-texas-plants-low-maintenance-landscape', 'mulching-guide-austin-texas-when-how-much'],
    'make-ready-services': ['austin-rental-make-ready-checklist-landlords', 'how-much-does-a-make-ready-cost-austin-tx', 'holiday-rental-turnover-austin-december-january'],
    'tenant-turnover-services': ['tenant-turnover-timeline-austin-tx', 'holiday-rental-turnover-austin-december-january', 'austin-rental-make-ready-checklist-landlords'],
  };
  const relatedGuides = (RELATED_GUIDES[slug] || [])
    .map(blogSlug => BLOG_POSTS.find(post => post.slug === blogSlug))
    .filter(Boolean);

  // Bundles that genuinely include this service, from data/bundles.js.
  const relatedBundles = BUNDLES.filter(b => b.services.includes(slug));

  return (
    <div>
      <SEO
        title={seo.metaTitle}
        description={seo.metaDesc}
        keywords={seo.keywords}
        path={`/services/${slug}`}
        image={svc.image}
        imageAlt={svc.imageAlt}
        schema={schemas}
      />
      <Breadcrumbs items={[
        { name: 'Services', path: '/services' },
        { name: svc.title, path: `/services/${slug}` },
      ]} />

      {/* HERO */}
      <section className="py-20 bg-[#0a0a0a] border-b border-[#161616]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Link to="/services" className="text-green-400 text-sm hover:underline">← All Services</Link>
            {isBlinds ? (
              <h1 className="font-serif text-4xl md:text-6xl text-white mt-4 leading-tight">Professional Blinds Installation <span className="text-green-400 italic block text-3xl md:text-4xl mt-2">in Austin &amp; Central Texas</span></h1>
            ) : (
              <h1 className="font-serif text-4xl md:text-6xl text-white mt-4 leading-tight">{svc.title} <span className="text-green-400 italic block text-3xl md:text-4xl mt-2">in Austin, TX</span></h1>
            )}
            <p className="text-neutral-400 mt-5 leading-relaxed text-lg">{svc.short}</p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link to={quoteLink} className="btn-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">{isRental ? 'Request a Make Ready Quote' : 'Get Free Estimate'} <ArrowRight size={18}/></Link>
              <a href={`tel:${COMPANY.phoneRaw}`} className="btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold"><Phone size={18} className="text-green-400"/> {COMPANY.phone}</a>
            </div>
          </div>
          {svc.image ? (
            <div className="relative">
              <img src={svc.image} srcSet={srcSetFor(svc.image)} sizes={SIZES_HERO} alt={svc.imageAlt || `${svc.title} in Austin TX`} width={svc.imageWidth} height={svc.imageHeight} className={`w-full rounded-2xl border border-[#1a1a1a] ${slug === 'exterior-painting' ? 'h-auto' : 'aspect-[4/3] object-cover'}`} />
              <ServiceImageDisclosure label={svc.imageLabel} />
            </div>
          ) : (
            <div className="rounded-2xl border border-[#1a1a1a] bg-[#0f0f0f] p-8">
              <span className="chip inline-flex px-4 py-1.5 rounded-full text-xs tracking-widest font-medium uppercase">Installation-only service</span>
              <h2 className="font-serif text-2xl md:text-3xl text-white mt-5">What we install</h2>
              <ul className="mt-5 space-y-3">
                {svc.included.slice(0, 5).map(item => (
                  <li key={item} className="flex items-start gap-3 text-neutral-300">
                    <Check size={18} className="text-green-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {sodProject && (
        <section className="py-16 bg-[#080808] border-b border-[#161616]">
          <div className="max-w-6xl mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <BeforeAfterSlider before={sodProject.before} after={sodProject.after} alt={sodProject.title} beforeAlt={sodProject.beforeAlt} afterAlt={sodProject.afterAlt} aspectRatio={sodProject.imageAspect} imageFit={sodProject.imageFit} beforeWidth={sodProject.beforeWidth} beforeHeight={sodProject.beforeHeight} afterWidth={sodProject.afterWidth} afterHeight={sodProject.afterHeight} />
            <div>
              <span className="chip inline-flex px-4 py-1.5 rounded-full text-xs tracking-widest font-medium uppercase">Project Photos</span>
              <h2 className="font-serif text-3xl md:text-4xl text-white mt-5">See the Sod Transformation</h2>
              <p className="text-neutral-300 mt-4 leading-relaxed">See the front yard before and after sod installation. Move the slider to compare the two views, or use the arrow keys when the slider is focused.</p>
              <Link to="/gallery" className="mt-6 inline-flex items-center gap-2 text-green-400 font-medium hover:underline">Explore the project gallery <ArrowRight size={18}/></Link>
            </div>
          </div>
        </section>
      )}

      {paintingProjects && (
        <section id={`${slug}-photos`} className="py-20 bg-[#080808] border-b border-[#161616]">
          <div className="max-w-6xl mx-auto px-5 lg:px-8">
            <div className="max-w-2xl">
              <span className="chip inline-flex px-4 py-1.5 rounded-full text-xs tracking-widest font-medium uppercase">Our Project Photos</span>
              <h2 className="font-serif text-3xl md:text-4xl text-white mt-5">See our {paintingType} painting work</h2>
              <p className="text-neutral-300 mt-4 leading-relaxed">These photos show completed {paintingType} painting work by Maintain It Bandits. Every property is different; tell us what you would like painted.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
              {paintingProjects.map(project => (
                <figure key={project.id} className="overflow-hidden rounded-2xl border border-[#252525] bg-[#0f0f0f]">
                  <div className="aspect-[4/3] bg-[#111]">
                    <img src={project.image} srcSet={srcSetFor(project.image)} sizes={SIZES_CARD} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} loading="lazy" className="w-full h-full object-contain" />
                  </div>
                  <figcaption className="px-5 py-4 text-sm font-medium text-neutral-200">{project.title.replace(`${svc.title}: `, '')}</figcaption>
                </figure>
              ))}
            </div>
            <Link to="/gallery" className="mt-7 inline-flex items-center gap-2 text-green-400 font-medium hover:underline">Explore the project gallery <ArrowRight size={18}/></Link>
          </div>
        </section>
      )}

      {/* OVERVIEW */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white">About This Service</h2>
          <p className="text-neutral-300 mt-5 leading-relaxed text-lg">{svc.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
            <div className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-7">
              <h3 className="font-serif text-2xl text-white">Work to Discuss</h3>
              <p className="text-neutral-400 text-sm mt-3">Examples only; the work is confirmed for your property.</p>
              <ul className="mt-5 space-y-3">
                {svc.included.map((it, i) => (
                  <li key={i} className="flex items-start gap-3 text-neutral-200"><Check size={18} className="text-green-400 mt-1 flex-shrink-0" /> {it}</li>
                ))}
              </ul>
            </div>
            <div className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-7">
              <h3 className="font-serif text-2xl text-white">Benefits</h3>
              <ul className="mt-5 space-y-3">
                {svc.benefits.map((it, i) => (
                  <li key={i} className="flex items-start gap-3 text-neutral-200"><Check size={18} className="text-green-400 mt-1 flex-shrink-0" /> {it}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

            {/* STARTING-AT PRICING (services that publish prices) */}
      {svc.pricing && (
        <section id="pricing" className="py-20 bg-[#080808] border-y border-[#161616]">
          <div className="max-w-4xl mx-auto px-5 lg:px-8">
            <h2 className="font-serif text-3xl md:text-4xl text-white">{svc.pricing.heading}</h2>
            <p className="text-neutral-300 mt-4 leading-relaxed text-lg">{svc.pricing.intro}</p>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-[#1c1c1c]">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#0f0f0f]">
                    {svc.pricing.columns.map(col => (
                      <th key={col} className="px-6 py-4 text-white font-semibold">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {svc.pricing.rows.map(row => (
                    <tr key={row[0]} className="border-t border-[#1c1c1c]">
                      <td className="px-6 py-4 text-neutral-200">{row[0]}</td>
                      <td className="px-6 py-4 text-green-400 font-semibold whitespace-nowrap">{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-neutral-400 text-sm mt-5 leading-relaxed">{svc.pricing.footnote}</p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              {svc.pricing.ctaHref.startsWith('sms:') || svc.pricing.ctaHref.startsWith('tel:') ? (
                <a href={svc.pricing.ctaHref} className="btn-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">{svc.pricing.ctaLabel} <ArrowRight size={18}/></a>
              ) : (
                <Link to={svc.pricing.ctaHref} className="btn-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">{svc.pricing.ctaLabel} <ArrowRight size={18}/></Link>
              )}
              <a href={`tel:${COMPANY.phoneRaw}`} className="btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold"><Phone size={18} className="text-green-400"/> {COMPANY.phone}</a>
            </div>
          </div>
        </section>
      )}

      {/* SEO LONG-FORM CONTENT */}
      {seo.longContent && (
        <section className="py-20 bg-[#080808]">
          <div className="max-w-4xl mx-auto px-5 lg:px-8 space-y-12">
            {seo.longContent.map((block, i) => (
              <article key={i} className="prose-invert">
                <h2 className="font-serif text-3xl md:text-4xl text-white">{withCity(block.heading, austinMeta)}</h2>
                <p className="text-neutral-300 mt-4 leading-relaxed text-lg" dangerouslySetInnerHTML={{ __html: mdInline(withCity(block.body, austinMeta)) }} />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* SERVICE AREA CHIPS — each chip goes to this service in that city
          (blinds has no city pages, so its chips go to the area hubs). */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white text-center">{svc.title} Across Greater Austin</h2>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto text-center">{isRental ? MAKE_READY_AREA_INTRO : isPainting ? paintingServices.areaIntro : `We provide ${svc.title.toLowerCase()} services throughout the Austin metro area:`}</p>
          <div className="flex flex-wrap justify-center gap-3 mt-9">
            {isRental || isPainting ? MAKE_READY_AREAS.map(a => a.hasPage ? (
              <Link key={a.slug} to={`/services/${slug}/${a.slug}`} className="px-5 py-2.5 rounded-full bg-[#0f0f0f] border border-[#1f1f1f] text-neutral-300 hover:text-green-400 hover:border-green-500/40 transition-colors text-sm inline-flex items-center gap-2"><MapPin size={14}/> {a.name}, TX</Link>
            ) : <span key={a.slug} className="px-5 py-2.5 rounded-full bg-[#0f0f0f] border border-[#1f1f1f] text-neutral-300 text-sm inline-flex items-center gap-2"><MapPin size={14}/> {a.name}, TX</span>) : hasNoCityPages ? SERVICE_AREAS.map(a => (
              <Link key={a.slug} to={`/service-areas/${a.slug}`} className="px-5 py-2.5 rounded-full bg-[#0f0f0f] border border-[#1f1f1f] text-neutral-300 hover:text-green-400 hover:border-green-500/40 transition-colors text-sm inline-flex items-center gap-2">
                <MapPin size={14}/> {a.name}
              </Link>
            )) : SERVICE_AREAS.map(a => (
              <Link key={a.slug} to={`/services/${slug}/${a.slug}`} className="px-5 py-2.5 rounded-full bg-[#0f0f0f] border border-[#1f1f1f] text-neutral-300 hover:text-green-400 hover:border-green-500/40 transition-colors text-sm inline-flex items-center gap-2">
                <MapPin size={14}/> {a.name}, TX
              </Link>
            ))}
          </div>
          <p className="text-neutral-400 text-sm mt-7 text-center">
            <Link to="/service-areas" className="text-green-400 hover:underline">View all services by area</Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      {seo.faqs && (
        <section className="py-20 bg-[#080808]">
          <div className="max-w-4xl mx-auto px-5 lg:px-8">
            <h2 className="font-serif text-3xl md:text-4xl text-white text-center">Frequently Asked Questions</h2>
            <div className="mt-10 space-y-4">
              {seo.faqs.map((f, i) => (
                <details key={i} className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-6 group">
                  <summary className="cursor-pointer text-white font-semibold flex justify-between items-center list-none">
                    <span>{withCity(f.q, austinMeta)}</span>
                    <span className="text-green-400 group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
                  </summary>
                  <p className="mt-4 text-neutral-300 leading-relaxed">{withCity(f.a, austinMeta)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RELATED GUIDES */}
      {relatedGuides.length > 0 && (
        <section className="py-20 bg-[#080808]">
          <div className="max-w-6xl mx-auto px-5 lg:px-8">
            <h2 className="font-serif text-3xl md:text-4xl text-white text-center">Related Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
              {relatedGuides.map(post => (
                <Link to={`/blog/${post.slug}`} key={post.slug} className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl overflow-hidden group hover:border-green-500/30 transition-colors">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={post.image} srcSet={srcSetFor(post.image)} sizes={SIZES_CARD} alt={post.imageAlt || post.title} width={post.imageWidth} height={post.imageHeight} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy"/>
                  </div>
                  <div className="p-5">
                    <h3 className="text-white font-semibold group-hover:text-green-400 transition-colors">{post.title}</h3>
                    <span className="mt-3 inline-flex items-center gap-2 text-green-400 text-sm">Read Guide <ArrowRight size={14}/></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WHY CHOOSE */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-white">Why Choose Maintain It Bandits?</h2>
            <p className="text-neutral-400 mt-4 max-w-2xl mx-auto">{isRental || isPainting ? 'A clear conversation about your property, scope and timing.' : 'Experience the difference of working with Austin’s trusted lawn care and home services company.'}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(isRental ? [
              { icon: ShieldCheck, title: 'Licensed & Insured', text: 'Fully licensed and insured' },
              { icon: Clock, title: '24-Hour Response', text: 'Work timing depends on availability' },
              { icon: MapPin, title: 'Greater Austin', text: 'Ask us to confirm your location' },
              { icon: DollarSign, title: 'Custom Quotes', text: 'Based on your property and scope' },
            ] : [
              { icon: ShieldCheck, title: 'Licensed & Insured', text: 'Fully licensed and insured' },
              { icon: Clock, title: '24-Hour Response', text: 'Work timing depends on availability' },
              { icon: MapPin, title: 'Greater Austin', text: 'Ask us to confirm your location' },
              { icon: DollarSign, title: 'Estimates', text: 'Discuss the work for your property' },
            ]).map((b, i) => (
              <div key={i} className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-6 text-center hover:border-green-500/30 transition-colors">
                <div className="mx-auto h-12 w-12 rounded-full bg-green-500/10 border border-green-500/30 grid place-items-center"><b.icon className="text-green-400" size={20} /></div>
                <div className="text-white font-semibold mt-4">{b.title}</div>
                <div className="text-neutral-400 text-sm mt-2">{b.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="py-20 bg-[#080808]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white text-center">Explore Our Other Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {relatedServices.map(s => (
              <Link to={`/services/${s.slug}`} key={s.slug} className="svc-card bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl overflow-hidden group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {s.image ? (
                    <img src={s.image} srcSet={srcSetFor(s.image)} sizes={SIZES_CARD} alt={s.imageAlt || s.title} width={s.imageWidth} height={s.imageHeight} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <div className="w-full h-full bg-[#111] grid place-items-center p-6">
                      <span className="font-serif text-2xl text-white text-center">{s.title}</span>
                    </div>
                  )}
                  <ServiceImageDisclosure label={s.imageLabel} />
                </div>
                <div className="p-6">
                  <h3 className="text-white font-semibold text-lg">{s.title}</h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-green-400 font-medium text-sm">Learn More <ArrowRight size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE BUNDLES */}
      {relatedBundles.length > 0 && (
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-5 lg:px-8">
            <h2 className="font-serif text-3xl md:text-4xl text-white text-center">Ways to Combine This Service</h2>
            <p className="text-neutral-400 mt-4 max-w-2xl mx-auto text-center">Combine {svc.title.toLowerCase()} with other work for your property and request one custom quote.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
              {relatedBundles.map(b => (
                <Link to={`/bundles/${b.slug}`} key={b.slug} className="svc-card bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl overflow-hidden group">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img src={b.image} srcSet={srcSetFor(b.image)} sizes={SIZES_CARD} alt={b.imageAlt || b.name} width={b.imageWidth} height={b.imageHeight} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-white font-semibold text-lg">{b.name}</h3>
                    <p className="text-neutral-400 text-sm mt-2 leading-relaxed">{b.tagline}</p>
                    <span className="mt-3 inline-flex items-center gap-2 text-green-400 font-medium text-sm">View Bundle <ArrowRight size={16} /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {isRental ? (
        <section className="py-20 bg-[#0a0a0a]"><div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-white">Have a rental ready for its next turn?</h2>
          <p className="text-neutral-400 mt-4">Tell us the property location, work needed and your desired date.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
            <Link to={quoteLink} className="btn-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">Request a Quote <ArrowRight size={18}/></Link>
            <Link to="/make-ready-turnovers" className="btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">Explore Make-Ready Services</Link>
          </div>
        </div></section>
      ) : <CTASection quoteLink={quoteLink} />}
    </div>
  );
};

export default ServiceDetail;
