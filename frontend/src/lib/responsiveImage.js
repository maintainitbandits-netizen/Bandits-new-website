// Responsive srcset for gallery WebP images.
//
// Only the basenames listed in RESPONSIVE_WIDTHS have a "-800.webp" variant
// on disk under frontend/public/gallery/. srcSetFor() returns undefined for
// anything else, so passing it straight into <img srcSet={...}> safely omits
// the attribute when no smaller variant exists — a srcset is never emitted
// for a file that does not exist. Widths are the real pixel widths measured
// from the files on disk; every "-800" variant is exactly 800px wide.
// (Phase 10: mulch-before/mulch-after/service-junk-haul-off/
// service-shrub-trimming were downscaled to 800px wide originals, so their
// widths here are 800 and srcSetFor() no longer emits an "-800" candidate
// for them — the "-800" files stay on disk, unreferenced, until cleanup.)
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
  'hedge-row-finished': 574,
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
  'mulch-after': 800,
  'mulch-before': 800,
  'nashville-hedge-row-1': 960,
  'nashville-shrub-trimming-1': 960,
  'orlando-house-cleaning-1': 960,
  'orlando-junk-removal-1': 723,
  'nashville-shrub-trimming-2': 720,
  'riverview-junk-removal-1': 554,
  'pressure-washing-austin-tx-what-to-know': 1063,
  'rodent-feces-cleanup-austin-tx-what-to-know': 1600,
  'service-cleaning': 1536,
  'service-junk-haul-off': 800,
  'service-make-ready': 1408,
  'service-mulching-agave': 1320,
  'service-shrub-trimming': 800,
  'side-yard-landscaping': 900,
  'sod-install-after': 1120,
  'sod-install-before': 1120,
};

// Basenames with a "-400.webp" variant on disk (speed round 5). Card slots
// render ~368px wide on desktop, so a 400w candidate lets desktop browsers
// pick ~400px instead of the 800w file; mobile (412px @ ~2.6 DPR) still picks
// the 800w candidate. Only the homepage card images carry one (the services
// grid + the two homepage feature cards), plus hedge-row-finished (Phase 10b:
// the fall-cleanup blog post renders as a card in Blog.jsx / BlogPost.jsx).
const SMALL_400 = new Set([
  'atlanta-lawn-striped',
  'atlanta-yard-cleanup-pines',
  'crepe-myrtle-landscaping',
  'decorative-rock-bed',
  'exterior-painting-brick-home',
  'exterior-painting-porch-home',
  'exterior-painting-two-story',
  'flower-bed-planting',
  'fresh-mow-stripes-after',
  'hedge-row-finished',
  'interior-painting-kitchen-living',
  'longwood-lawn-mow-1',
  'nashville-shrub-trimming-2',
  'orlando-junk-removal-1',
  'pressure-washing-austin-tx-what-to-know',
  'riverview-junk-removal-1',
  'service-cleaning',
  'service-make-ready',
  'service-mulching-agave',
  'side-yard-landscaping',
  'sod-install-after',
]);

// Two-column hero images (ServiceDetail): full width below lg, then the
// right-hand column of the max-w-6xl 2-col grid — (1152px - 48px gap) / 2
// = 552px, claimed as 560px. The old SIZES_FULL ('100vw') made desktop
// browsers fetch the 1320w file for a ~552px slot; 560px lets them pick
// the 800w file (desktop DPR 1), while DPR 2 still picks the 1320w file
// and mobile (100vw below lg) is unchanged. (speed round 6.)
export const SIZES_HERO = '(max-width: 1024px) 100vw, 560px';

// Full-width images (hero, before/after sliders, single-column figures):
// the browser picks by viewport width.
export const SIZES_FULL = '100vw';

// Card / grid images: full width on mobile, about half the viewport on tablet,
// 368px on desktop — the grids are 3-col inside a max-w-6xl container
// (1152px - 2x24px gaps) / 3 = 368px per card. The old value claimed 33vw
// (445px at a 1350px viewport), which made browsers fetch the 800px variant
// for a 368px slot; the 368px claim lets them pick the 400px variant.
// (speed round 5: 33vw -> 368px, and the -400 variants were added.)
export const SIZES_CARD = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 368px';

// Two-column card grids (Gallery page, Bundles list, "other bundles"): the
// same max-w-6xl container at 2 cols is (1152px - 24px) / 2 = 564px per card,
// so the desktop claim is 560px — the 400px variant is too small there and
// the browser correctly picks the 800px file.
export const SIZES_CARD_WIDE = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 560px';

// Blog/guide articles are max-w-3xl (768px) with px-5 gutters: the image
// slot is 728px on desktop, full width below that. (Phase 3: the article
// images used SIZES_FULL, which made browsers fetch the full-width file
// for a 728px slot.)
export const SIZES_ARTICLE = '(max-width: 768px) 100vw, 728px';

export function srcSetFor(src) {
  if (typeof src !== 'string') return undefined;
  const m = src.match(/^(\/gallery\/)([\w-]+)\.webp(\?.*)?$/);
  if (!m) return undefined;
  const fullWidth = RESPONSIVE_WIDTHS[m[2]];
  if (!fullWidth) return undefined;
  const query = m[3] || '';
  // 400w only where the variant exists on disk; 800w only when the full
  // file is wider than 800px (narrower files have no -800 variant).
  const parts = [];
  if (SMALL_400.has(m[2])) parts.push(`${m[1]}${m[2]}-400.webp${query} 400w`);
  if (fullWidth > 800) parts.push(`${m[1]}${m[2]}-800.webp${query} 800w`);
  parts.push(`${src} ${fullWidth}w`);
  return parts.join(', ');
}
