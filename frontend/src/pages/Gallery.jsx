import React, { useState } from 'react';
import { MapPin, Camera } from 'lucide-react';
import { GALLERY, GALLERY_CATEGORIES } from '../data/gallery';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import CTASection from '../components/CTASection';
import BeforeAfterPhoto from '../components/BeforeAfterPhoto';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { srcSetFor, SIZES_CARD_WIDE } from '../lib/responsiveImage';

const Showcase = ({ image, alt, fullFrame, badge = 'Recent Job', width, height }) => (
  <div className={`relative overflow-hidden rounded-xl bg-[#0a0a0a] ${fullFrame ? '' : 'aspect-[4/5]'}`}>
    <img
      src={image} srcSet={srcSetFor(image)} sizes={SIZES_CARD_WIDE}
      alt={alt}
      width={width}
      height={height}
      className={fullFrame ? 'block w-full h-auto' : 'absolute inset-0 w-full h-full object-contain transition-transform duration-700 hover:scale-105'}
      loading="lazy"
    />
    <span className="absolute top-3 right-3 bg-green-500 text-[#0a0a0a] text-[10px] px-2 py-1 rounded-full tracking-widest uppercase font-bold z-10">
      {badge}
    </span>
  </div>
);

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? GALLERY : GALLERY.filter(g => g.category === filter || g.tags?.includes(filter));

  return (
    <div>
      <SEO
        title="Before & After Gallery Austin TX | Maintain It Bandits LLC"
        description="Browse interior and exterior painting project photos, before-and-after comparisons and examples of cleaning, lawn care and landscaping work."
        keywords="interior painting project photos, exterior painting photos, painting Austin, make ready before and after, landscaping photos Austin"
        path="/gallery"
      />
      <Breadcrumbs items={[{ name: 'Gallery', path: '/gallery' }]} />

      <section className="py-16 bg-[#0a0a0a] border-b border-[#161616]">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <span className="chip inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-widest font-medium uppercase"><Camera size={14}/> Project Gallery</span>
          {/* CLS reserve (Phase 10, measured): on phones the H1 grows 96px to
              144px when Playfair swaps in (2 lines in the fallback serif, 3 in
              Playfair), pushing the filter bar down ~58px for a 0.149 CLS shift.
              Reserve the 3-line height below 430px; at 430px and up the H1 renders
              2 lines in both fonts, so the floor lifts. */}
          <h1 className="font-serif text-5xl md:text-6xl text-white mt-5 min-h-[144px] min-[430px]:min-h-0">See the Difference <span className="text-green-400 italic">for Yourself</span></h1>
          {/* CLS reserve: the intro paragraph grows a line when Inter swaps in
              (the fallback renders fewer lines); reserve its 4-line phone height,
              lifted at sm where it renders 2 lines. */}
          <p className="text-neutral-400 mt-6 max-w-2xl mx-auto leading-relaxed min-h-[104px] sm:min-h-0">Explore before-and-after comparisons and project photos from our property services. Some comparisons have a slider you can drag to see the change.</p>
        </div>
      </section>

      {/* Filter — min-height floor is the bar's single-row height (py-8 + h-9
          buttons); it keeps the sticky bar's own box stable while fonts and
          images settle. The 0.149 CLS shift itself came from the hero above
          growing on the Playfair swap, fixed by the reserves on the H1 and
          intro paragraph, not by this floor. */}
      <section className="py-8 md:sticky top-20 bg-[#0a0a0a]/90 backdrop-blur z-30 border-b border-[#161616] min-h-[101px]">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 flex flex-wrap gap-2 justify-center">
          {GALLERY_CATEGORIES.map(c => (
            <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c} className={`h-9 inline-flex items-center px-4 rounded-full text-sm transition-colors ${filter === c ? 'btn-green' : 'bg-[#111] border border-[#222] text-neutral-300 hover:text-green-400 hover:border-green-500/40'}`}>
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map(g => (
            <div key={g.id} className={`bg-[#0f0f0f] border ${g.featured ? 'border-green-500/40 shadow-xl shadow-green-500/10' : 'border-[#1c1c1c]'} rounded-2xl overflow-hidden`}>
              {g.type === 'combined' ? (
                <BeforeAfterPhoto src={g.image} alt={g.imageAlt} caption={g.imageCaption} className="p-3 pb-0" width={g.imageWidth} height={g.imageHeight} />
              ) : g.type === 'showcase' ? (
                <Showcase image={g.image} alt={g.imageAlt || g.title} fullFrame={g.fullFrame} badge={g.badge} width={g.imageWidth} height={g.imageHeight} />
              ) : (
                <BeforeAfterSlider before={g.before} after={g.after} alt={g.title} beforeAlt={g.beforeAlt} afterAlt={g.afterAlt} aspectRatio={g.imageAspect} imageFit={g.imageFit} beforeWidth={g.beforeWidth} beforeHeight={g.beforeHeight} afterWidth={g.afterWidth} afterHeight={g.afterHeight} />
              )}
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-neutral-400 flex-wrap">
                  {g.featured && <span className="chip px-2 py-0.5 rounded-full text-green-400 font-semibold">★ Featured Project</span>}
                  <span className="chip px-2 py-0.5 rounded-full">{g.category}</span>
                  {g.location && <span className="flex items-center gap-1"><MapPin size={11}/> {g.location}</span>}
                </div>
                <h2 className="text-white font-semibold text-lg mt-3">{g.title}</h2>
                <p className="text-neutral-400 text-sm mt-2 leading-relaxed">{g.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default Gallery;
