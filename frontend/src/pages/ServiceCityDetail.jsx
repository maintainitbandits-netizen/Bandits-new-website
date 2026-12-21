import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowRight, Phone, Check, MapPin } from 'lucide-react';
import { SERVICES, SERVICE_AREAS, COMPANY } from '../mock';
import { SERVICE_AREAS_DETAIL, SERVICE_SEO, SERVICE_CITY_FAQS } from '../seo';
import { serviceCityIntro, SERVICE_CITY_NOTES, withCity } from '../data/serviceCity';
import { SERVICE_CITY_DESCRIPTIONS } from '../data/serviceCityDescriptions';
import { SERVICE_CITY_TITLE_OVERRIDES } from '../data/serviceCityTitleOverrides';
import { AUSTIN_CITY_H1 } from '../data/austinCityH1';
import { SERVICE_CITY_LONGFORM } from '../data/serviceCityLongForm';
import { BLOG_POSTS } from '../data/blog';
import { SITE_ORIGIN, BUSINESS_SCHEMA_ID } from '../config/site';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import RentalCityDetail from './RentalCityDetail';
import CTASection from '../components/CTASection';
import ServiceImageDisclosure from '../components/ServiceImageDisclosure';
import { srcSetFor, SIZES_CARD, SIZES_FULL } from '../lib/responsiveImage';
import { mdInline } from '../lib/mdInline';

// Combined Service x City page — e.g. /services/lawn-mowing/round-rock
const ServiceCityDetail = () => {
  const { slug, city } = useParams();
  const svc = SERVICES.find(s => s.slug === slug);
  const cityMeta = SERVICE_AREAS_DETAIL[city];
  if (!svc || !cityMeta) return <Navigate to="/services" replace />;
  if (svc.slug === 'make-ready-services' || svc.slug === 'tenant-turnover-services') {
    return <RentalCityDetail service={svc} cityMeta={cityMeta} citySlug={city} />;
  }

  const seo = SERVICE_SEO[slug] || {};
  // Unique long-form copy for this service/city; falls back to the shared
  // service text (city-swapped) only if a combo is missing from the map.
  const localLongForm = SERVICE_CITY_LONGFORM[`${slug}/${city}`];
  const longForm = localLongForm || seo.longContent;
  const cityNote = SERVICE_CITY_NOTES[`${slug}/${city}`];
  // Austin city pages would otherwise duplicate the service-page H1
  // (same service title + "in Austin, TX"). Use the per-service override
  // wording (data/austinCityH1.js), split so the hero keeps its two-line
  // look: white service line, green "for Austin ..." line. Every entry
  // contains exactly one " for Austin "; without an override the H1 falls
  // back to the service title + city name as before.
  const austinH1 = city === 'austin' ? AUSTIN_CITY_H1[slug] : null;
  const [h1Main, h1Audience] = austinH1 ? austinH1.split(' for Austin ') : [null, null];
  const h1Line1 = h1Main || svc.title;
  const h1Line2 = h1Main ? `for Austin ${h1Audience}` : `in ${cityMeta.fullName}`;
  // Use the written SEO title/description for this service, with the city
  // name swapped in; fall back to the templated versions when absent.
  const baseTitle = withCity(seo.metaTitle, cityMeta) || `${svc.title} in ${cityMeta.fullName} | ${COMPANY.name}`;
  // Austin city pages would otherwise duplicate the service-page title:
  // withCity() is an identity operation for Austin, so the city title
  // equals the service metaTitle. Make it distinct ("in Austin, TX") while
  // keeping the service and city keywords first. Non-Austin cities differ
  // already because withCity swaps in their name.
  const distinctTitle = city === 'austin'
    ? baseTitle.replace(' Austin TX |', ' in Austin, TX |')
    : baseTitle;
  // Drop "LLC" from the brand suffix only when the title would otherwise
  // run over 60 characters in search results; the service and city stay
  // first, so truncation never cuts the keywords.
  // A per-combo override wins when the title would still run over 60 even
  // after the LLC drop (see data/serviceCityTitleOverrides.js).
  const title = SERVICE_CITY_TITLE_OVERRIDES[`${slug}/${city}`] || (distinctTitle.length > 60
    ? distinctTitle.replace(' | Maintain It Bandits LLC', ' | Maintain It Bandits')
    : distinctTitle);
  const description = SERVICE_CITY_DESCRIPTIONS[`${slug}/${city}`] || withCity(seo.metaDesc, cityMeta) || `Explore ${svc.title.toLowerCase()} in ${cityMeta.fullName}. Fully licensed and insured. Request an estimate and confirm availability for your property.`;
  const quoteLink = `/contact?service=${slug}&city=${city}`;

  // Blog guides genuinely related to this service — looked up by slug so
  // titles stay in sync with blog.js. Services with no matching post get
  // no section rather than a forced link.
  const RELATED_GUIDES = {
    'lawn-mowing': ['winter-lawn-care-austin-texas-dormant-grass', 'when-to-plant-st-augustine-grass-austin', 'bermuda-vs-st-augustine-vs-zoysia-austin'],
    'landscaping': ['best-native-texas-plants-low-maintenance-landscape', 'curb-appeal-before-listing-austin-tx'],
    'fertilization': ['fall-lawn-care-checklist-central-texas', 'spring-lawn-care-guide-austin-texas'],
    'sod-installation': ['when-to-plant-st-augustine-grass-austin', 'bermuda-vs-st-augustine-vs-zoysia-austin'],
    'property-maintenance': ['austin-rental-make-ready-checklist-landlords', 'curb-appeal-before-listing-austin-tx'],
    'cleaning': ['move-out-cleaning-checklist-austin-tx', 'deep-cleaning-vs-regular-cleaning-austin-tx', 'how-much-does-house-cleaning-cost-austin-tx'],
    'mulching': ['mulching-guide-austin-texas-when-how-much'],
    'mulch-rock-installation': ['mulching-guide-austin-texas-when-how-much', 'best-native-texas-plants-low-maintenance-landscape'],
    'seasonal-cleanup': ['fall-lawn-care-checklist-central-texas', 'winter-lawn-care-austin-texas-dormant-grass'],
    'pressure-washing': ['pressure-washing-austin-tx-what-to-know'],
    'junk-haul-off': ['move-out-cleaning-checklist-austin-tx'],
    'yard-work': ['spring-lawn-care-guide-austin-texas', 'fall-lawn-care-checklist-central-texas'],
    'shrub-trimming': ['best-native-texas-plants-low-maintenance-landscape'],
    'flower-bed-planting': ['best-native-texas-plants-low-maintenance-landscape', 'mulching-guide-austin-texas-when-how-much'],
  };
  const relatedGuides = (RELATED_GUIDES[slug] || [])
    .map(blogSlug => BLOG_POSTS.find(post => post.slug === blogSlug))
    .filter(Boolean);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_ORIGIN}/services/${slug}/${city}#service`,
    name: `${svc.title} in ${cityMeta.fullName}`,
    url: `${SITE_ORIGIN}/services/${slug}/${city}`,
    serviceType: svc.title,
    provider: {
      '@type': 'LocalBusiness',
      '@id': BUSINESS_SCHEMA_ID,
      name: COMPANY.name,
      telephone: COMPANY.phone,
    },
    areaServed: { '@type': 'City', name: cityMeta.fullName },
    description,
  };

  // City-specific FAQs only (SERVICE_CITY_FAQS in seo.js): the generic
  // SERVICE_SEO faqs stay on the main service page, so same-service city
  // pages no longer share a verbatim FAQ block. Written for the city, so
  // rendered raw — never through withCity. No entry means no FAQ section
  // and no FAQPage schema on that city page.
  const cityFaqs = SERVICE_CITY_FAQS[`${slug}/${city}`] || null;
  // FAQPage schema built from the same city FAQs rendered below,
  // so the structured data always matches the visible page.
  const faqSchema = cityFaqs && cityFaqs.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: cityFaqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  return (
    <div>
      <SEO
        title={title}
        description={description}
        keywords={`${svc.title.toLowerCase()} ${cityMeta.name} TX, ${svc.title.toLowerCase()} ${cityMeta.name}, ${svc.title.toLowerCase()} near ${cityMeta.name}`}
        path={`/services/${slug}/${city}`}
        image={svc.image}
        imageAlt={svc.imageAlt}
        schema={[schema, faqSchema].filter(Boolean)}
      />
      <Breadcrumbs items={[
        { name: 'Services', path: '/services' },
        { name: svc.title, path: `/services/${slug}` },
        { name: cityMeta.fullName, path: `/services/${slug}/${city}` },
      ]}/>

      {/* HERO */}
      <section className="py-16 bg-[#0a0a0a] border-b border-[#161616]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="font-serif text-4xl md:text-6xl text-white leading-tight">{h1Line1}<br/><span className="text-green-400 italic block text-3xl md:text-4xl mt-2">{h1Line2}</span></h1>
            <p className="text-neutral-300 mt-6 leading-relaxed text-lg">{serviceCityIntro(svc, cityMeta)}</p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link to={quoteLink} className="btn-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">Request an Estimate <ArrowRight size={18}/></Link>
              <a href={`tel:${COMPANY.phoneRaw}`} className="btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold"><Phone size={18} className="text-green-400"/> {COMPANY.phone}</a>
            </div>
          </div>
          <div className="relative">
            <img src={svc.image} srcSet={srcSetFor(svc.image)} sizes={SIZES_FULL} alt={svc.imageAlt || `${svc.title} in ${cityMeta.fullName}`} width={svc.imageWidth} height={svc.imageHeight} className="w-full aspect-[4/3] object-cover rounded-2xl border border-[#1a1a1a]"/>
            <ServiceImageDisclosure label={svc.imageLabel} />
          </div>
        </div>
      </section>

      {/* LOCAL CONTEXT */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white">{svc.title} — Done Right for {cityMeta.name}</h2>
          <p className="text-neutral-300 mt-5 leading-relaxed text-lg">{withCity(svc.description, cityMeta)}</p>
          {cityNote && (
            <>
              <h3 className="font-serif text-2xl md:text-3xl text-white mt-8">{cityNote.heading}</h3>
              <p className="text-neutral-300 mt-4 leading-relaxed text-lg">{cityNote.body}</p>
            </>
          )}
          <p className="text-neutral-300 mt-4 leading-relaxed text-lg">Share your property location in {cityMeta.name} and any scheduling needs so we can confirm availability and discuss your project.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            <div className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-6">
              <h3 className="font-serif text-xl text-white">Work to Discuss</h3>
              <p className="mt-3 text-neutral-400 text-sm">These are examples; the work is confirmed for your property.</p>
              <ul className="mt-4 space-y-2">
                {svc.included.map((it, i) => <li key={i} className="flex items-start gap-3 text-neutral-200 text-sm"><Check size={16} className="text-green-400 mt-1 flex-shrink-0"/> {it}</li>)}
              </ul>
            </div>
            <div className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-6">
              <h3 className="font-serif text-xl text-white">Working With Maintain It Bandits</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {[
                  'Fully licensed and insured',
                  'Response within 24 hours',
                  'Quotes based on your property and work',
                  'Scheduling depends on scope and availability',
                  `Ask us to confirm service in ${cityMeta.name}`,
                ].map((it, i) => <li key={i} className="flex items-start gap-3 text-neutral-200"><Check size={16} className="text-green-400 mt-1 flex-shrink-0"/> {it}</li>)}
              </ul>
            </div>
          </div>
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

      {/* NEIGHBORHOODS + ZIPS */}
      <section className="py-16 bg-[#080808]">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white text-center">{svc.title} Across {cityMeta.name}</h2>
          <p className="text-neutral-400 mt-4 text-center max-w-2xl mx-auto">Looking for {svc.title.toLowerCase()} in {cityMeta.fullName}? Share your property location so we can confirm availability, including for areas not listed.</p>

          {cityMeta.neighborhoods && (
            <div className="mt-8">
              <h3 className="text-neutral-300 text-sm uppercase tracking-widest text-center">Neighborhoods</h3>
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {cityMeta.neighborhoods.map(n => (
                  <span key={n} className="px-4 py-2 rounded-full bg-[#0f0f0f] border border-[#1f1f1f] text-neutral-300 text-sm">{n}</span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10">
            <h3 className="text-neutral-300 text-sm uppercase tracking-widest text-center">ZIP Codes in the Area</h3>
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 gap-2 mt-4">
              {cityMeta.zips.map(z => (
                <div key={z} className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-lg py-2 text-center text-neutral-400 font-mono text-xs">{z}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ — city-specific questions only (see SERVICE_CITY_FAQS) */}
      {cityFaqs && (
        <section className="py-16">
          <div className="max-w-3xl mx-auto px-5 lg:px-8">
            <h2 className="font-serif text-3xl md:text-4xl text-white text-center">FAQs about {svc.title} in {cityMeta.name}</h2>
            <div className="mt-8 space-y-3">
              {cityFaqs.map((f, i) => (
                <details key={i} className="bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-5 group">
                  <summary className="cursor-pointer text-white font-medium flex justify-between items-start gap-4 list-none">
                    <span>{f.q}</span>
                    <span className="text-green-400 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-neutral-300 leading-relaxed text-sm">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RELATED GUIDES */}
      {relatedGuides.length > 0 && (
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-5 lg:px-8">
            <h2 className="font-serif text-3xl md:text-4xl text-white text-center">Guides for {cityMeta.name} Homeowners</h2>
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

      {/* OTHER SERVICES IN THIS CITY */}
      <section className="py-16 bg-[#080808]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white text-center">Other Services in {cityMeta.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {SERVICES.filter(s => s.slug !== slug).map(s => (
              <Link to={['blinds-installation','commercial-cleaning'].includes(s.slug) ? `/services/${s.slug}` : `/services/${s.slug}/${city}`} key={s.slug} className="svc-card bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl p-5 hover:border-green-500/30 transition-colors">
                <h3 className="text-white font-semibold">{s.title} in {cityMeta.name}</h3>
                <span className="mt-3 inline-flex items-center gap-2 text-green-400 text-sm">Learn More <ArrowRight size={14}/></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* THIS SERVICE IN NEARBY CITIES — one hop from any city page to its
          11 siblings, so a crawl of one city page discovers the rest. */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white text-center">{svc.title} in Nearby Cities</h2>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto text-center">We provide {svc.title.toLowerCase()} across the Austin metro area — see this service in another city:</p>
          <div className="flex flex-wrap justify-center gap-3 mt-9">
            {SERVICE_AREAS.filter(a => a.slug !== city).map(a => (
              <Link key={a.slug} to={`/services/${slug}/${a.slug}`} className="px-5 py-2.5 rounded-full bg-[#0f0f0f] border border-[#1f1f1f] text-neutral-300 hover:text-green-400 hover:border-green-500/40 transition-colors text-sm inline-flex items-center gap-2"><MapPin size={14}/> {a.name}, TX</Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection quoteLink={quoteLink} />
    </div>
  );
};

export default ServiceCityDetail;
