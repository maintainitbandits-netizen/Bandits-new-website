// Responsive srcset for gallery WebP images.
//
// Only the basenames listed in RESPONSIVE_WIDTHS have a "-800.webp" variant
// on disk under frontend/public/gallery/. srcSetFor() returns undefined for
// anything else, so passing it straight into <img srcSet={...}> safely omits
// the attribute when no smaller variant exists — a srcset is never emitted
// for a file that does not exist. Widths are the real pixel widths measured
// from the files on disk; every "-800" variant is exactly 800px wide.
// A "?v=..." cache-buster on the source URL is carried onto the variant URL.

const RESPONSIVE_WIDTHS = {
  'atlanta-lawn-striped': 960,
  'atlanta-yard-cleanup-pines': 960,
  'charlotte-bathroom': 960,
  'charlotte-deck-new': 960,
  'charlotte-drywall-room': 960,
  'charlotte-fence-gate': 960,
  'charlotte-fence-picket': 960,
  'crepe-myrtle-landscaping': 900,
  'decorative-rock-bed': 1320,
  'exterior-painting-brick-home': 1320,
  'exterior-painting-porch-home': 1320,
  'exterior-painting-two-story': 1320,
  'flower-bed-planting': 1320,
  'fresh-mow-stripes-after': 1200,
  'garage-cleanout-junk-hauloff': 1320,
  'house-exterior-fresh-mulch-beds': 1189,
  'interior-painting-bathroom': 1320,
  'interior-painting-bedroom': 1320,
  'interior-painting-hallway': 1320,
  'interior-painting-kitchen-living': 1320,
  'interior-painting-living-room': 1320,
  'interior-painting-living-view': 1320,
  'interior-room-cleanup-before-after': 1448,
  'kitchen-remodel-white-cabinets': 1320,
  'longwood-lawn-mow-1': 960,
  'lush-lawn-after': 960,
  'mower-action': 900,
  'mulch-after': 1400,
  'mulch-before': 1400,
  'nashville-hedge-row-1': 960,
  'nashville-shrub-trimming-1': 960,
  'orlando-house-cleaning-1': 960,
  'pressure-washing-austin-tx-what-to-know': 1063,
  'rodent-feces-cleanup-austin-tx-what-to-know': 1600,
  'service-cleaning': 1536,
  'service-junk-haul-off': 1400,
  'service-make-ready': 1408,
  'service-mulching-agave': 1320,
  'service-shrub-trimming': 1200,
  'side-yard-landscaping': 900,
  'sod-install-after': 1320,
  'sod-install-before': 1320,
};

// Full-width images (hero, before/after sliders, single-column figures):
// the browser picks by viewport width.
export const SIZES_FULL = '100vw';

// Card / grid images: full width on mobile, about half the viewport on tablet,
// about a third on desktop (the grids are 3-col inside a max-w-6xl container,
// so cards render ~368px wide at desktop — claiming 50vw made browsers fetch
// the 1320px file for a 368px slot. 33vw lets them pick the 800px variant).
// PERF (speed round): the old value was '(max-width: 768px) 100vw, 50vw'.
export const SIZES_CARD = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw';

export function srcSetFor(src) {
  if (typeof src !== 'string') return undefined;
  const m = src.match(/^(\/gallery\/)([\w-]+)\.webp(\?.*)?$/);
  if (!m) return undefined;
  const fullWidth = RESPONSIVE_WIDTHS[m[2]];
  if (!fullWidth) return undefined;
  const query = m[3] || '';
  return `${m[1]}${m[2]}-800.webp${query} 800w, ${src} ${fullWidth}w`;
}
