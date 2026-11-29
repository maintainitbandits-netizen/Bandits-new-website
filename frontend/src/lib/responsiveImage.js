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
  'mulch-after': 1400,
  'mulch-before': 1400,
  'pressure-washing-austin-tx-what-to-know': 1063,
  'rodent-feces-cleanup-austin-tx-what-to-know': 1600,
  'service-cleaning': 1536,
  'service-junk-haul-off': 1400,
  'service-make-ready': 1408,
  'service-mulching-agave': 1320,
  'service-shrub-trimming': 1200,
  'sod-install-after': 1320,
  'sod-install-before': 1320,
};

// Full-width images (hero, before/after sliders, single-column figures):
// the browser picks by viewport width.
export const SIZES_FULL = '100vw';

// Card / grid images: full width on mobile, about half the viewport on desktop.
export const SIZES_CARD = '(max-width: 768px) 100vw, 50vw';

export function srcSetFor(src) {
  if (typeof src !== 'string') return undefined;
  const m = src.match(/^(\/gallery\/)([\w-]+)\.webp(\?.*)?$/);
  if (!m) return undefined;
  const fullWidth = RESPONSIVE_WIDTHS[m[2]];
  if (!fullWidth) return undefined;
  const query = m[3] || '';
  return `${m[1]}${m[2]}-800.webp${query} 800w, ${src} ${fullWidth}w`;
}
