import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Award, Users, Sprout, Recycle, Zap, CheckCircle, ArrowRight, Phone } from 'lucide-react';
import { VALUES, STATS, TEAM_IMAGE, COMPANY } from '../mock';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import CTASection from '../components/CTASection';
import { srcSetFor, SIZES_FULL } from '../lib/responsiveImage';

const VALUE_ICONS = {
  'Reliability': Award,
  'Quality': Heart,
  'Customer Focus': Users,
  'Community': Sprout,
  'Sustainability': Recycle,
  'Efficiency': Zap,
};

const About = () => (
  <div>
    <SEO
      title="About Maintain It Bandits LLC | 3rd Generation Austin TX"
      description="Maintain It Bandits LLC is a 3rd generation family lawn care and home services company serving Austin TX. Locally owned and community driven."
      path="/about"
    />
    <Breadcrumbs items={[{ name: 'About', path: '/about' }]} />

    {/* HERO */}
    <section className="py-16 px-4 text-center border-b border-white/10">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block border border-green-500 text-green-400 text-sm font-semibold px-4 py-1 rounded-full mb-6 tracking-wide uppercase">
          3rd Generation Family Business
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
          About Maintain It Bandits
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          We are not a franchise. We are not a call center. We are a family that has been doing this work for three generations and we treat your property like our own. We are fully licensed and insured, and every estimate is free.
        </p>
        <p className="text-gray-400 mt-4">
          Open {COMPANY.hours}. Call {COMPANY.phone} to request an estimate.
        </p>
      </div>
    </section>

    {/* OUR STORY */}
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-green-400 font-semibold uppercase tracking-wide text-sm mb-3">Our Story</p>
          <h2 className="text-3xl font-bold text-white mb-6">Three Generations. One Standard.</h2>
          <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
            <p>
              Lawn care is not just a business to us - it is in our blood. The owner of Maintain It Bandits LLC grew up in this industry, learning the trade from his father, who learned it from his father before him. Three generations of showing up, doing the work right, and taking pride in every yard we touch.
            </p>
            <p>
              That history means something. It means we understand that your lawn is part of your home and your home is your biggest investment. It means we have seen what Austin summers do to lawns, what Central Texas clay does to landscapes, and exactly what it takes to fix it.
            </p>
            <p>
              When Maintain It Bandits LLC was founded in Austin, the mission was simple: bring the same care, consistency, and craftsmanship that has defined this family for decades to the homeowners of Central Texas. Austin is our community. These are our neighbors. And we take that seriously.
            </p>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden">
          <img
            src={TEAM_IMAGE} srcSet={srcSetFor(TEAM_IMAGE)} sizes={SIZES_FULL}
            alt="Maintain It Bandits LLC team - 3rd generation lawn care Austin TX"
            width={960} height={720}
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>

    {/* WHY CHOOSE US */}
    <section className="py-16 px-4 border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-green-400 font-semibold uppercase tracking-wide text-sm mb-3">Why Choose Us</p>
          <h2 className="text-3xl font-bold text-white mb-4">
            Why Homeowners Choose Us Over the Big Companies
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            There are plenty of lawn services in Austin. Here is why our customers stay with us year after year.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              title: 'We Are Part of This Community',
              body: 'We are not a national franchise that sends whoever is available. We live here. We work here. We know Austin neighborhoods, Austin soil, and Austin grass - and we are invested in making this community look its best.',
            },
            {
              title: 'Three Generations of Experience',
              body: 'Most lawn companies are started by someone who bought a truck and some equipment. Our knowledge goes back three generations. We have seen what works and what does not - and that experience shows in every job we do.',
            },
            {
              title: 'Clear Scheduling',
              body: 'Tell us if a consistent schedule or advance notice matters to you. We can discuss expectations and availability when you request service.',
            },
            {
              title: 'One Call for Everything',
              body: (<>Lawn mowing, landscaping, sod installation, pressure washing, junk haul-off, house cleaning, and <Link to="/services/property-maintenance" className="text-green-400 hover:underline">property maintenance</Link> — we handle it all. One company, one relationship, one call. No juggling multiple vendors.</>),
            },
            {
              title: 'We Treat Your Property Like Our Own',
              body: 'When our crew is on your property, they are careful, respectful, and thorough. We pick up what we knock over, close gates behind us, and leave every job cleaner than we found it.',
            },
            {
              title: 'No Long-Term Contracts',
              body: 'We earn your business every single visit. You are never locked in. Customers stay with us because the work is good and the service is reliable - not because of a contract that traps them.',
            },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 p-5 rounded-xl border border-white/10 bg-white/5">
              <CheckCircle className="text-green-400 mt-1 shrink-0" size={20} />
              <div>
                <h3 className="font-bold text-white mb-1">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* STATS */}
    <section className="py-16 px-4 border-t border-white/10">
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((s, i) => (
          <div key={i}>
            <div className="text-4xl font-bold text-green-400 mb-2">{s.value}</div>
            <div className="text-gray-400 font-medium text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>

    {/* VALUES */}
    <section className="py-16 px-4 border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-green-400 font-semibold uppercase tracking-wide text-sm mb-3">Our Values</p>
          <h2 className="text-3xl font-bold text-white mb-4">What We Stand For</h2>
          <p className="text-gray-400 text-lg">
            The principles that have guided this family business for three generations.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {VALUES.map(v => {
            const Icon = VALUE_ICONS[v.title] || Award;
            return (
              <div key={v.title} className="p-6 rounded-xl border border-white/10 bg-white/5 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-green-500/30 bg-green-500/10 mb-4">
                  <Icon className="text-green-400" size={20} />
                </div>
                <h3 className="font-bold text-white mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    {/* SERVICE AREAS */}
    <section className="py-16 px-4 border-t border-white/10">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-green-400 font-semibold uppercase tracking-wide text-sm mb-3">Where We Work</p>
        <h2 className="text-3xl font-bold text-white mb-4">
          Proudly Serving Greater Austin TX
        </h2>
        <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
          From Austin and Round Rock to Hutto, Taylor, and beyond — Maintain It Bandits LLC is your local, family-owned home services team, serving homes and rentals generally within about 50 miles of Austin.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {['Austin', 'Round Rock', 'Cedar Park', 'Georgetown', 'Pflugerville', 'Leander', 'Bee Cave', 'West Lake Hills', 'Lakeway', 'Dripping Springs', 'Hutto', 'Taylor'].map(city => (
            <span key={city} className="border border-white/20 text-gray-300 px-4 py-2 rounded-full text-sm">
              {city}, TX
            </span>
          ))}
        </div>
      </div>
    </section>

    <CTASection />
  </div>
);

export default About;
