import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight, Link as LinkIcon, ShieldCheck, Clock, Star, DollarSign, Check, MapPin } from 'lucide-react';
import { HERO_IMAGE, SERVICES, SERVICE_AREAS, WHY_CHOOSE, COMPANY } from '../mock';
import { SOCIAL } from '../config/social';
import SEO from '../components/SEO';
import TrustBar from '../components/TrustBar';
import QuoteCalculator from '../components/QuoteCalculator';
import HowItWorks from '../components/HowItWorks';
import ZipChecker from '../components/ZipChecker';
import ComparisonTable from '../components/ComparisonTable';
import LeadMagnet from '../components/LeadMagnet';
import CredibilityStats from '../components/CredibilityStats';
import ServiceImageDisclosure from '../components/ServiceImageDisclosure';
import { srcSetFor, SIZES_CARD, SIZES_FULL } from '../lib/responsiveImage';

const Badge = ({ children, icon: Icon }) => (
  <span className="chip inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-widest font-medium uppercase">
    {Icon && <Icon size={14} />} {children}
  </span>
);

const Home = () => {
  return (
    <div>
      <SEO
        title="Lawn Care & Home Services Austin TX | Maintain It Bandits"
        description="Property maintenance, lawn care, landscaping, cleaning and make-ready services in greater Austin. Free estimates. Licensed and insured."
        keywords="property maintenance Austin TX, lawn care Austin TX, landscaping Austin, make ready services Austin TX, tenant turnover Austin, apartment make ready Austin, interior painting Austin TX"
        path="/"
        image={HERO_IMAGE}
      />
      {/* HERO */}
      <section className="relative overflow-hidden hero-gradient">
        <div className="absolute inset-0">
          {/* PERF (speed round 4): mobile gets a dedicated 480w hero (35 KiB)
              via <picture> — at the emulated Moto G DPR (~2.6x) the srcset
              alone would pick the 1189w file (251 KiB) for a 412 CSS-px slot.
              The 480w file is the same image at 480x348; the hero sits under
              a dark gradient at opacity-70, so the upscale is not visible.
              The preload in public/index.html is media-matched to this. */}
          <picture>
            <source media="(max-width: 768px)" srcSet="/gallery/house-exterior-fresh-mulch-beds-480.webp" />
            <img src={HERO_IMAGE} srcSet={srcSetFor(HERO_IMAGE)} sizes={SIZES_FULL} alt="Professional lawn care Austin TX" fetchpriority="high" width={1189} height={862} decoding="async" className="w-full h-full object-cover opacity-70" />
          </picture>
        </div>
        <div className="relative max-w-6xl mx-auto px-5 lg:px-8 py-32 md:py-44 z-10">
          <div className="flex flex-col items-center text-center fade-in">
            <Badge icon={LinkIcon}>Austin TX&apos;s One-Stop Home Service Shop</Badge>
            <h1 className="font-serif text-5xl md:text-7xl text-white mt-7 leading-[1.05]">
              Property Maintenance,<br />
              <span className="text-green-400 italic">Lawn Care &amp; Home Services</span><br />
              in Austin, TX
            </h1>
            <p className="text-neutral-300 max-w-2xl mt-7 text-base md:text-lg leading-relaxed">
              One crew for property maintenance, lawn care, landscaping, painting, make-readys, tenant turnovers, and deep cleaning — serving Austin-area homeowners, landlords, and property managers. Licensed, insured, and ready to discuss your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <Link to="/contact" className="btn-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">
                Request an Estimate <ArrowRight size={18} />
              </Link>
              <a href={`tel:${COMPANY.phoneRaw}`} className="btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">
                <Phone size={18} className="text-green-400" /> {COMPANY.phone}
              </a>
            </div>
            {/* HOMEOWNER / PM SPLIT — two quote paths above the fold */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-9 max-w-3xl mx-auto text-left">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-white font-semibold text-lg">Homeowners</div>
                <p className="text-neutral-300 text-sm mt-2 leading-relaxed">Lawn care, painting, cleaning and more for your home — one crew, one call.</p>
                <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-green-400 font-medium text-sm">Request an estimate <ArrowRight size={16} /></Link>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-white font-semibold text-lg">Landlords &amp; Property Managers</div>
                <p className="text-neutral-300 text-sm mt-2 leading-relaxed">Unit turns, make-readys, and <Link to="/services/property-maintenance" className="text-green-400 hover:underline">recurring property maintenance</Link> for your rentals — photo-documented, per-unit pricing.</p>
                <Link to="/contact?service=make-ready-services" className="mt-4 inline-flex items-center gap-2 text-green-400 font-medium text-sm">Request a make-ready quote <ArrowRight size={16} /></Link>
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="relative z-10 max-w-6xl mx-auto px-5 lg:px-8 pb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { icon: ShieldCheck, label: 'Licensed & Insured' },
              { icon: Clock, label: '24-Hour Response' },
              { icon: MapPin, label: 'Greater Austin' },
              { icon: DollarSign, label: 'Project-Based Quotes' },
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3">
                <div className="h-10 w-10 rounded-full bg-green-500/10 border border-green-500/30 grid place-items-center">
                  <t.icon size={18} className="text-green-400" />
                </div>
                <span className="text-neutral-200 text-sm md:text-base font-medium">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <TrustBar />

      {/* CREDIBILITY STATS */}
      <CredibilityStats />

      {/* PAINTING FEATURE */}
      <section className="py-20 bg-[#080808] border-y border-[#161616]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative">
            <img src="/gallery/interior-painting-kitchen-living.webp" srcSet={srcSetFor("/gallery/interior-painting-kitchen-living.webp")} sizes={SIZES_CARD} alt="Completed interior painting work in an open kitchen and living area" width={1320} height={711} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover rounded-2xl border border-[#242a24]" />
            <span className="absolute bottom-4 left-4 rounded-full bg-black/90 px-4 py-2 text-xs font-semibold text-white">Our interior painting work</span>
          </div>
          <div>
            <Badge>Interior &amp; Exterior Painting</Badge>
            <h2 className="font-serif text-3xl md:text-5xl text-white mt-5 leading-tight">A fresh look for your home or rental</h2>
            <p className="text-neutral-300 mt-5 leading-relaxed">From an interior room refresh to exterior painting, tell us which surfaces need attention. We&apos;ll discuss the work, timing and a free estimate for your property.</p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Link to="/services/interior-painting" className="btn-green inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold">Interior Painting <ArrowRight size={17}/></Link>
              <Link to="/services/exterior-painting" className="btn-dark inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold">Exterior Painting <ArrowRight size={17}/></Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-14">
            <Badge>Our Services</Badge>
            <h2 className="font-serif text-4xl md:text-5xl text-white mt-5">Your One-Stop Shop for Home Services</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto mt-5">
              Explore lawn care, painting, cleaning and more. Tell us about your home or rental and the work you need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <Link to={`/services/${s.slug}`} key={s.slug} className="svc-card group bg-[#0f0f0f] border border-[#1c1c1c] rounded-2xl overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#111]">
                  {s.image ? (
                    <img src={s.image} srcSet={srcSetFor(s.image)} sizes={SIZES_CARD} alt={s.imageAlt || s.title} width={s.imageWidth} height={s.imageHeight} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <div className="w-full h-full grid place-items-center p-6">
                      <span className="font-serif text-2xl text-white text-center">{s.title}</span>
                    </div>
                  )}
                  <ServiceImageDisclosure label={s.imageLabel} />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-white font-semibold text-xl">{s.title}</h3>
                  <p className="text-neutral-400 text-sm mt-3 flex-1 leading-relaxed">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-green-400 font-medium text-sm group-hover:gap-3 transition-all">
                    Learn More <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MAKE READY & TURNOVER FEATURE */}
      <section className="py-24 bg-[#080808] border-y border-[#141414]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="bg-gradient-to-br from-[#0f1d12] to-[#0a0a0a] border border-green-500/25 rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-10 md:p-14">
                <Badge>Landlords & Property Managers</Badge>
                <h2 className="font-serif text-3xl md:text-5xl text-white mt-5 leading-tight">Make Readys &amp; Tenant Turnovers for Your Rental</h2>
                <p className="text-neutral-400 mt-5 leading-relaxed">
                  Preparing a property for its next tenant? Landlords and property managers can tell us about cleaning, touch-ups, haul-off and exterior work. We’ll discuss a custom scope and schedule for your rental.
                </p>
                <ul className="mt-7 space-y-3">
                  {[
                    'Requests for single rentals and multiple units',
                    'Share your checklist and requested date',
                    'Fully licensed and insured',
                    'Response within 24 hours',
                  ].map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-neutral-200 text-sm">
                      <span className="mt-0.5 h-5 w-5 rounded-full bg-green-500/15 border border-green-500/30 grid place-items-center flex-shrink-0"><Check size={12} className="text-green-400" /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-4 mt-9">
                  <Link to="/make-ready-turnovers" className="btn-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">Explore Make Ready Services <ArrowRight size={18} /></Link>
                  <a href={`tel:${COMPANY.phoneRaw}`} className="btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold"><Phone size={18} className="text-green-400" /> {COMPANY.phone}</a>
                </div>
              </div>
              <div className="relative min-h-[320px]">
                <img src="/gallery/service-make-ready.webp" srcSet={srcSetFor("/gallery/service-make-ready.webp")} sizes={SIZES_CARD} alt="Rental home refreshed with make ready and turnover services in Austin TX" width={1408} height={768} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute bottom-5 right-5 bg-[#0c0c0c]/95 border border-green-500/30 rounded-2xl px-5 py-3 shadow-xl">
                  <div className="text-green-400 font-bold text-xl">Your property, your scope</div>
                  <div className="text-neutral-400 text-[10px] uppercase tracking-wider">Ask about a custom quote</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE-SPECIFIC QUOTE REQUEST */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <Badge>Custom Quotes</Badge>
            <h2 className="font-serif text-4xl md:text-5xl text-white mt-5">Tell Us About Your Project</h2>
            <p className="text-neutral-400 mt-4 max-w-2xl mx-auto">Select a service to start your request. We&apos;ll discuss the work, pricing and timing for your property.</p>
          </div>
          <QuoteCalculator />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <HowItWorks />

      {/* ZIP CHECKER */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <ZipChecker />
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <ComparisonTable />


      {/* WHY CHOOSE US */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge>Why Choose Us</Badge>
            <h2 className="font-serif text-4xl md:text-5xl text-white mt-5 leading-tight">Austin TX&apos;s One-Stop Home Service Company</h2>
            <p className="text-neutral-400 mt-5 leading-relaxed">
              Maintain It Bandits LLC is not just another lawn service — we are your one-stop shop for everything your Austin TX home or rental property needs. Lawn care, landscaping, make readys, turnovers, cleaning, and property maintenance all under one roof.
            </p>
            <ul className="mt-8 space-y-3">
              {WHY_CHOOSE.map((w, i) => (
                <li key={i} className="flex items-start gap-3 text-neutral-200">
                  <span className="mt-0.5 h-6 w-6 rounded-full bg-green-500/15 border border-green-500/30 grid place-items-center flex-shrink-0"><Check size={14} className="text-green-400" /></span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 bg-green-500/10 rounded-3xl blur-xl" />
            <img src="/gallery/longwood-lawn-mow-1.webp" srcSet={srcSetFor("/gallery/longwood-lawn-mow-1.webp")} sizes={SIZES_CARD} alt="Maintain It Bandits crew mowing a lawn in Austin TX" width={960} height={720} loading="lazy" decoding="async" className="relative w-full rounded-2xl border border-[#1a1a1a]" />
            <div className="absolute -bottom-6 -right-6 bg-[#0c0c0c] border border-green-500/30 rounded-2xl px-6 py-4 shadow-xl">
              <div className="text-green-400 font-bold text-xl">Greater Austin</div>
              <div className="text-neutral-400 text-xs uppercase tracking-wider">Home &amp; rental services</div>
            </div>
          </div>
        </div>
      </section>

      {/* GOOGLE REVIEWS */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <Badge icon={Star}>Customer Reviews</Badge>
          <h2 className="font-serif text-3xl md:text-5xl text-white mt-5">See What Customers Say</h2>
          <p className="text-neutral-400 mt-4">Read current reviews directly on our Google Business Profile.</p>
          <a href={SOCIAL.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="btn-dark inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold mt-7">Read Google Reviews <ArrowRight size={16} /></a>
          <div className="mt-5">
            <Link to="/reviews" className="text-green-400 font-medium hover:underline text-sm">See what customers say on our reviews page <ArrowRight size={14} className="inline" /></Link>
          </div>
        </div>
      </section>

      {/* LEAD MAGNET */}
      <LeadMagnet />

      {/* SERVICE AREAS */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 text-center">
          <Badge icon={MapPin}>Service Areas</Badge>          <h2 className="font-serif text-4xl md:text-5xl text-white mt-5">Serving Greater Austin TX</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mt-5">
            Maintain It Bandits LLC provides lawn care, landscaping, cleaning, and home services throughout the Austin metro area — and in nearby communities including Manor, Buda, Kyle, Jarrell, Liberty Hill, Elgin, and San Marcos.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-9">
            {SERVICE_AREAS.map(a => (
              <Link key={a.slug} to={`/service-areas/${a.slug}`} className="px-5 py-2.5 rounded-full bg-[#0f0f0f] border border-[#1f1f1f] text-neutral-300 hover:text-green-400 hover:border-green-500/40 transition-colors text-sm">{a.name}</Link>
            ))}
          </div>
          <p className="text-neutral-400 text-sm mt-7">
            Also serving Manor, Buda, Kyle, Jarrell, Liberty Hill, Elgin, and San Marcos — all within about 50 miles of Austin.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <div className="bg-gradient-to-br from-[#0f1d12] to-[#0a0a0a] border border-green-500/20 rounded-3xl p-10 md:p-14 text-center">
            <h2 className="font-serif text-3xl md:text-5xl text-white">Ready for the Best Home Services in Austin TX?</h2>
            <p className="text-neutral-400 mt-5 max-w-2xl mx-auto">Tell us about your property and request an estimate. Maintain It Bandits LLC is your one-stop shop for lawn care, landscaping, cleaning, and more in Austin TX.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link to="/contact" className="btn-green inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold">Request an Estimate <ArrowRight size={18}/></Link>
              <a href={`tel:${COMPANY.phoneRaw}`} className="btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold"><Phone size={18} className="text-green-400"/> {COMPANY.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
