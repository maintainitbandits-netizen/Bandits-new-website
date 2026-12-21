import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { SERVICES, COMPANY } from '../mock';
import { MAKE_READY_AREAS, MAKE_READY_CITY_CHECKLISTS } from '../data/makeReady';
import { SERVICE_SEO, SERVICE_CITY_FAQS } from '../seo';
import { SERVICE_CITY_NOTES, withCity } from '../data/serviceCity';
import { SERVICE_CITY_DESCRIPTIONS } from '../data/serviceCityDescriptions';
import { SERVICE_CITY_TITLE_OVERRIDES } from '../data/serviceCityTitleOverrides';
import { AUSTIN_CITY_H1 } from '../data/austinCityH1';
import { SERVICE_CITY_LONGFORM, MAKE_READY_CITY_INTRO } from '../data/serviceCityLongForm';
import { SITE_ORIGIN, BUSINESS_SCHEMA_ID } from '../config/site';
import { BLOG_POSTS } from '../data/blog';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import { srcSetFor, SIZES_CARD, SIZES_FULL } from '../lib/responsiveImage';
import { mdInline } from '../lib/mdInline';

// Dedicated rental copy prevents the lawn-specific city template from being
// shown to people looking for make-ready or tenant turnover work.
const RentalCityDetail = ({ service, cityMeta, citySlug }) => {
  const isTurnover = service.slug === 'tenant-turnover-services';
  const label = isTurnover ? 'Tenant Turnover Services' : 'Rental Make Ready Services';
  const path = `/services/${service.slug}/${citySlug}`;
  const quote = `/contact?service=${service.slug}&city=${citySlug}`;
  // A per-combo override wins when the title would run over 60 characters
  // (8 rental combos; see data/serviceCityTitleOverrides.js).
  const title = SERVICE_CITY_TITLE_OVERRIDES[`${service.slug}/${citySlug}`] || `${isTurnover ? 'Tenant Turnover' : 'Make Ready'} Services ${cityMeta.name}, TX | Maintain It Bandits`;
  const description = SERVICE_CITY_DESCRIPTIONS[`${service.slug}/${citySlug}`] || `Rental ${isTurnover ? 'turnover' : 'make-ready'} services in ${cityMeta.fullName} for property managers and landlords. Discuss your checklist, location and desired date.`;
  // Austin city pages would otherwise duplicate the service-page H1
  // (same label + "in Austin, TX"). Use the per-service override wording
  // (data/austinCityH1.js), split so the hero keeps its two-line look.
  // Every entry contains exactly one " for Austin "; without an override
  // the H1 falls back to the label + city name as before.
  const austinH1 = citySlug === 'austin' ? AUSTIN_CITY_H1[service.slug] : null;
  const [h1Main, h1Audience] = austinH1 ? austinH1.split(' for Austin ') : [null, null];
  const h1Line1 = h1Main || label;
  const h1Line2 = h1Main ? `for Austin ${h1Audience}` : `in ${cityMeta.fullName}`;

  const seo = SERVICE_SEO[service.slug] || {};
  // Unique long-form copy for this service/city; falls back to the shared
  // service text (city-swapped) only if a combo is missing from the map.
  const localLongForm = SERVICE_CITY_LONGFORM[`${service.slug}/${citySlug}`];
  const longForm = localLongForm || seo.longContent;
  // City-specific note for this service/city when one exists (e.g. the
  // make-ready content notes in SERVICE_CITY_NOTES). Renders only when
  // present, exactly like ServiceCityDetail.
  const cityNote = SERVICE_CITY_NOTES[`${service.slug}/${citySlug}`];
  // City-specific FAQs only (SERVICE_CITY_FAQS in seo.js): the generic
  // SERVICE_SEO faqs stay on the main service page, so same-service city
  // pages no longer share a verbatim FAQ block. No entry means no FAQ
  // section and no FAQPage schema on that city page.
  const renderedFaqs = SERVICE_CITY_FAQS[`${service.slug}/${citySlug}`] || null;
  // City-specific intro + checklist for this service/city, replacing the
  // shared paragraphs and 4-group checklist that were identical on every
  // rental city page. The full checklist lives on the make-ready hub.
  const cityIntro = MAKE_READY_CITY_INTRO[`${service.slug}/${citySlug}`] || null;
  const cityChecklist = MAKE_READY_CITY_CHECKLISTS[`${service.slug}/${citySlug}`] || null;

  const RELATED_GUIDES = {
    'make-ready-services': ['austin-rental-make-ready-checklist-landlords', 'how-much-does-a-make-ready-cost-austin-tx', 'holiday-rental-turnover-austin-december-january'],
    'tenant-turnover-services': ['tenant-turnover-timeline-austin-tx', 'holiday-rental-turnover-austin-december-january', 'austin-rental-make-ready-checklist-landlords'],
  };
  const relatedGuides = (RELATED_GUIDES[service.slug] || [])
    .map(blogSlug => BLOG_POSTS.find(post => post.slug === blogSlug))
    .filter(Boolean);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_ORIGIN}${path}#service`,
    name: `${label} in ${cityMeta.fullName}`,
    url: `${SITE_ORIGIN}${path}`,
    serviceType: label,
    provider: {
      '@type': 'LocalBusiness', '@id': BUSINESS_SCHEMA_ID, name: COMPANY.name, telephone: COMPANY.phone,
      address: { '@type': 'PostalAddress', addressLocality: 'Austin', addressRegion: 'TX', addressCountry: 'US' },
    },
    areaServed: { '@type': 'City', name: cityMeta.fullName },
    description,
  };

  // FAQPage schema built from the same city FAQs rendered below, so the
  // structured data always matches the visible page. Null when the city
  // has no city-specific FAQs (schema is optional).
  const faqSchema = renderedFaqs && renderedFaqs.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: renderedFaqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  return (
    <div>
      <SEO title={title} description={description} path={path} image={service.image} imageAlt={service.imageAlt} schema={[schema, faqSchema].filter(Boolean)} />
      <Breadcrumbs items={[
        { name: 'Make Readys & Turnovers', path: '/make-ready-turnovers' },
        { name: label, path: `/services/${service.slug}` },
        { name: cityMeta.fullName, path },
      ]} />
      <section className="py-16 md:py-20 bg-[#0a0f0b] border-b border-[#1b291e]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <span className="chip inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-widest font-medium uppercase"><MapPin size={14} /> Greater Austin rental services</span>
            <h1 className="font-serif text-4xl md:text-6xl text-white mt-6 leading-tight">{h1Line1} <span className="text-green-400 italic block text-3xl md:text-4xl mt-2">{h1Line2}</span></h1>
            <p className="text-neutral-300 mt-6 leading-relaxed text-lg">Have a rental in {cityMeta.name} that needs attention between tenants? Share your checklist, property type and desired date. We&apos;ll discuss the work and a quote with landlords and property managers.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-sm text-neutral-300">
              <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-green-400" /> Fully licensed &amp; insured</span>
              <span className="inline-flex items-center gap-2"><Clock size={16} className="text-green-400" /> Response within 24 hours</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Link to={quote} className="btn-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">Request a Quote <ArrowRight size={18} /></Link>
              <a href={`tel:${COMPANY.phoneRaw}`} className="btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold"><Phone size={18} className="text-green-400" /> {COMPANY.phone}</a>
            </div>
          </div>
          <img src={service.image} srcSet={srcSetFor(service.image)} sizes={SIZES_FULL} alt={service.imageAlt || `${label} in ${cityMeta.fullName}`} width={service.imageWidth} height={service.imageHeight} className="w-full aspect-[4/3] object-cover rounded-3xl border border-[#26392a]" />
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl md:text-4xl text-white">Plan your {cityMeta.name} rental turn</h2>
            {/* City-specific intro (MAKE_READY_CITY_INTRO) replaces the old
                shared paragraphs, which were identical on every rental city page. */}
            {cityIntro && <p className="text-neutral-400 mt-5 leading-relaxed">{cityIntro}</p>}
            {cityNote && (
              <>
                <h3 className="font-serif text-2xl md:text-3xl text-white mt-8">{cityNote.heading}</h3>
                <p className="text-neutral-400 mt-4 leading-relaxed">{cityNote.body}</p>
              </>
            )}
          </div>
          {/* City-specific checklist (MAKE_READY_CITY_CHECKLISTS) replaces the
              shared 4-group checklist, which was identical on every rental
              city page. The full checklist lives on the make-ready hub. */}
          {cityChecklist && (
            <div className="mt-10">
              <h3 className="font-serif text-2xl md:text-3xl text-white">What a {cityMeta.name} {isTurnover ? 'turnover' : 'make-ready'} usually needs</h3>
              <ul className="mt-5 space-y-3 max-w-3xl">
                {cityChecklist.map(item => <li key={item} className="flex gap-3 text-neutral-300 leading-relaxed"><Check size={18} className="text-green-400 mt-1 flex-shrink-0" />{item}</li>)}
              </ul>
              <p className="text-neutral-500 text-sm mt-5"><Link to="/make-ready-turnovers" className="text-green-400 hover:underline">See the full make-ready checklist</Link></p>
            </div>
          )}
        </div>
      </section>
      {/* SEO LONG-FORM CONTENT */}
      {longForm && (
        <section className="py-16 bg-[#080808]">
          <div className="max-w-4xl mx-auto px-5 lg:px-8 space-y-12">
            {longForm.map((block, i) => (
              <article key={i} className="prose-invert">
                <h2 className="font-serif text-3xl md:text-4xl text-white">{localLongForm ? block.heading : withCity(block.heading, cityMeta)}</h2>
                <p className="text-neutral-300 mt-4 leading-relaxed text-lg" dangerouslySetInnerHTML={{ __html: mdInline(localLongForm ? block.body : withCity(block.body, cityMeta)) }} />
              </article>
            ))}
          </div>
        </section>
      )}
      {/* FAQ — city-specific questions only (see SERVICE_CITY_FAQS) */}
      {renderedFaqs && (
      <section className="py-16 bg-[#080808] border-y border-[#161616]">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white">Questions about a {cityMeta.name} make-ready?</h2>
          <div className="space-y-3 mt-8">
            {renderedFaqs.map(f => <details key={f.q} className="bg-[#0f0f0f] border border-[#222] rounded-2xl p-6 group"><summary className="text-white font-semibold cursor-pointer flex justify-between gap-4 list-none">{f.q}<span className="text-green-400 text-xl group-open:rotate-45">+</span></summary><p className="text-neutral-400 mt-4 leading-relaxed">{f.a}</p></details>)}
          </div>
        </div>
      </section>
      )}
      {/* RELATED GUIDES */}
      {relatedGuides.length > 0 && (
        <section className="py-16 bg-[#080808]">
          <div className="max-w-6xl mx-auto px-5 lg:px-8">
            <h2 className="font-serif text-3xl md:text-4xl text-white text-center">Guides for {cityMeta.name} Landlords</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
              {relatedGuides.map(post => (
                <Link to={`/blog/${post.slug}`} key={post.slug} className="bg-[#0f0f0f] border border-[#222] rounded-2xl overflow-hidden group hover:border-green-500/30 transition-colors">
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
      {/* OTHER SERVICES IN THIS CITY */}
      <section className="py-16 bg-[#080808]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white text-center">Other Services in {cityMeta.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {SERVICES.filter(s => s.slug !== service.slug).map(s => (
              <Link to={['blinds-installation','commercial-cleaning'].includes(s.slug) ? `/services/${s.slug}` : `/services/${s.slug}/${citySlug}`} key={s.slug} className="svc-card bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-5 hover:border-green-500/30 transition-colors">
                <h3 className="text-white font-semibold">{s.title} in {cityMeta.name}</h3>
                <span className="mt-3 inline-flex items-center gap-2 text-green-400 text-sm">Learn More <ArrowRight size={14}/></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* THIS SERVICE IN NEARBY CITIES — one hop from any rental city page
          to its 11 siblings, so a crawl of one discovers the rest. */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white text-center">{label} in Nearby Cities</h2>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto text-center">We provide {label.toLowerCase()} across the Austin metro area — see this service in another city:</p>
          <div className="flex flex-wrap justify-center gap-3 mt-9">
            {MAKE_READY_AREAS.filter(a => a.hasPage && a.slug !== citySlug).map(a => (
              <Link key={a.slug} to={`/services/${service.slug}/${a.slug}`} className="px-5 py-2.5 rounded-full bg-[#0f0f0f] border border-[#1f1f1f] text-neutral-300 hover:text-green-400 hover:border-green-500/40 transition-colors text-sm inline-flex items-center gap-2"><MapPin size={14}/> {a.name}, TX</Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-white">Ready to discuss your rental?</h2>
          <p className="text-neutral-400 mt-4">Share your {cityMeta.name} property details and desired timeline.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
            <Link to={quote} className="btn-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">Request a Quote <ArrowRight size={18} /></Link>
            <Link to="/make-ready-turnovers" className="btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">Explore Make-Ready Services</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RentalCityDetail;
