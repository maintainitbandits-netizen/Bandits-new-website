// Edge Middleware — real HTTP 404s for unknown paths (soft-404 fix).
//
// GENERATED FILE — do not edit by hand. Regenerate with:
//   node frontend/scripts/generate-middleware-routes.cjs
// (run from the repo root after any sitemap change.) The route list below is
// derived from frontend/public/sitemap.xml. This file is duplicated
// at the repo root AND frontend/ because the live deployment's project root
// is frontend/ (frontend/vercel.json is the effective config — verified live
// 2026-11-29: the root vercel.json's security headers are absent from
// responses), while other Vercel projects from this repo use the root config.
//
// Behaviour:
// - Known page routes, redirect sources (vanity URLs), static assets,
//   /api/* serverless functions and /_/backend/* pass through.
// - Anything else gets HTTP 404 with the prerendered /404.html body
//   (emitted by scripts/prerender.js). If /404.html cannot be fetched, a
//   minimal inline 404 page is returned instead (still status 404).
// - /index.html 308-redirects to / and any trailing slash (except root)
//   308-redirects to the non-slash URL, preserving the query string.
// - Unknown *.html paths 404 (they used to soft-duplicate the homepage);
//   only allowlisted real static .html files pass through.

const ROUTES = new Set([
  "/",
  "/about",
  "/blog",
  "/blog/austin-lawn-watering-schedule-monthly-guide",
  "/blog/austin-rental-make-ready-checklist-landlords",
  "/blog/bermuda-vs-st-augustine-vs-zoysia-austin",
  "/blog/best-native-texas-plants-low-maintenance-landscape",
  "/blog/christmas-light-installation-austin-tx-guide",
  "/blog/curb-appeal-before-listing-austin-tx",
  "/blog/deep-cleaning-vs-regular-cleaning-austin-tx",
  "/blog/fall-cleanup-austin-rental-properties",
  "/blog/fall-lawn-care-checklist-central-texas",
  "/blog/holiday-rental-turnover-austin-december-january",
  "/blog/how-much-does-a-make-ready-cost-austin-tx",
  "/blog/how-much-does-house-cleaning-cost-austin-tx",
  "/blog/how-much-does-lawn-care-cost-austin-tx",
  "/blog/how-to-clean-up-overgrown-rental-property",
  "/blog/how-to-prepare-rental-property-for-new-tenants",
  "/blog/move-in-cleaning-service-austin-tx",
  "/blog/move-out-cleaning-checklist-austin",
  "/blog/move-out-cleaning-checklist-austin-tx",
  "/blog/mulching-guide-austin-texas-when-how-much",
  "/blog/pressure-washing-austin-tx-what-to-know",
  "/blog/rodent-feces-cleanup-austin-tx-what-to-know",
  "/blog/room-cleanup-before-after-make-ready-guide",
  "/blog/spring-cleanup-prep-austin",
  "/blog/spring-lawn-care-guide-austin-texas",
  "/blog/tenant-turnover-timeline-austin-tx",
  "/blog/what-landlords-should-inspect-between-tenants",
  "/blog/what-property-managers-expect-make-ready-clean",
  "/blog/when-to-mow-st-augustine-grass-austin",
  "/blog/when-to-plant-st-augustine-grass-austin",
  "/blog/winter-lawn-care-austin-texas-dormant-grass",
  "/blog/winter-yard-cleanup-austin",
  "/bundles",
  "/bundles/complete-yard",
  "/bundles/full-yard-makeover",
  "/bundles/healthy-lawn",
  "/bundles/property-refresh",
  "/bundles/rapid-turnover",
  "/bundles/spring-starter",
  "/contact",
  "/faq",
  "/gallery",
  "/make-ready-turnovers",
  "/pricing",
  "/reviews",
  "/service-areas",
  "/service-areas/austin",
  "/service-areas/bee-cave",
  "/service-areas/cedar-park",
  "/service-areas/dripping-springs",
  "/service-areas/georgetown",
  "/service-areas/hutto",
  "/service-areas/lakeway",
  "/service-areas/leander",
  "/service-areas/pflugerville",
  "/service-areas/round-rock",
  "/service-areas/taylor",
  "/service-areas/west-lake-hills",
  "/services",
  "/services/blinds-installation",
  "/services/cleaning",
  "/services/cleaning/austin",
  "/services/cleaning/bee-cave",
  "/services/cleaning/cedar-park",
  "/services/cleaning/dripping-springs",
  "/services/cleaning/georgetown",
  "/services/cleaning/hutto",
  "/services/cleaning/lakeway",
  "/services/cleaning/leander",
  "/services/cleaning/pflugerville",
  "/services/cleaning/round-rock",
  "/services/cleaning/taylor",
  "/services/cleaning/west-lake-hills",
  "/services/commercial-cleaning",
  "/services/exterior-painting",
  "/services/exterior-painting/austin",
  "/services/exterior-painting/bee-cave",
  "/services/exterior-painting/cedar-park",
  "/services/exterior-painting/dripping-springs",
  "/services/exterior-painting/georgetown",
  "/services/exterior-painting/hutto",
  "/services/exterior-painting/lakeway",
  "/services/exterior-painting/leander",
  "/services/exterior-painting/pflugerville",
  "/services/exterior-painting/round-rock",
  "/services/exterior-painting/taylor",
  "/services/exterior-painting/west-lake-hills",
  "/services/fertilization",
  "/services/fertilization/austin",
  "/services/fertilization/bee-cave",
  "/services/fertilization/cedar-park",
  "/services/fertilization/dripping-springs",
  "/services/fertilization/georgetown",
  "/services/fertilization/hutto",
  "/services/fertilization/lakeway",
  "/services/fertilization/leander",
  "/services/fertilization/pflugerville",
  "/services/fertilization/round-rock",
  "/services/fertilization/taylor",
  "/services/fertilization/west-lake-hills",
  "/services/flower-bed-planting",
  "/services/flower-bed-planting/austin",
  "/services/flower-bed-planting/bee-cave",
  "/services/flower-bed-planting/cedar-park",
  "/services/flower-bed-planting/dripping-springs",
  "/services/flower-bed-planting/georgetown",
  "/services/flower-bed-planting/hutto",
  "/services/flower-bed-planting/lakeway",
  "/services/flower-bed-planting/leander",
  "/services/flower-bed-planting/pflugerville",
  "/services/flower-bed-planting/round-rock",
  "/services/flower-bed-planting/taylor",
  "/services/flower-bed-planting/west-lake-hills",
  "/services/interior-painting",
  "/services/interior-painting/austin",
  "/services/interior-painting/bee-cave",
  "/services/interior-painting/cedar-park",
  "/services/interior-painting/dripping-springs",
  "/services/interior-painting/georgetown",
  "/services/interior-painting/hutto",
  "/services/interior-painting/lakeway",
  "/services/interior-painting/leander",
  "/services/interior-painting/pflugerville",
  "/services/interior-painting/round-rock",
  "/services/interior-painting/taylor",
  "/services/interior-painting/west-lake-hills",
  "/services/junk-haul-off",
  "/services/junk-haul-off/austin",
  "/services/junk-haul-off/bee-cave",
  "/services/junk-haul-off/cedar-park",
  "/services/junk-haul-off/dripping-springs",
  "/services/junk-haul-off/georgetown",
  "/services/junk-haul-off/hutto",
  "/services/junk-haul-off/lakeway",
  "/services/junk-haul-off/leander",
  "/services/junk-haul-off/pflugerville",
  "/services/junk-haul-off/round-rock",
  "/services/junk-haul-off/taylor",
  "/services/junk-haul-off/west-lake-hills",
  "/services/landscaping",
  "/services/landscaping/austin",
  "/services/landscaping/bee-cave",
  "/services/landscaping/cedar-park",
  "/services/landscaping/dripping-springs",
  "/services/landscaping/georgetown",
  "/services/landscaping/hutto",
  "/services/landscaping/lakeway",
  "/services/landscaping/leander",
  "/services/landscaping/pflugerville",
  "/services/landscaping/round-rock",
  "/services/landscaping/taylor",
  "/services/landscaping/west-lake-hills",
  "/services/lawn-mowing",
  "/services/lawn-mowing/austin",
  "/services/lawn-mowing/bee-cave",
  "/services/lawn-mowing/cedar-park",
  "/services/lawn-mowing/dripping-springs",
  "/services/lawn-mowing/georgetown",
  "/services/lawn-mowing/hutto",
  "/services/lawn-mowing/lakeway",
  "/services/lawn-mowing/leander",
  "/services/lawn-mowing/pflugerville",
  "/services/lawn-mowing/round-rock",
  "/services/lawn-mowing/taylor",
  "/services/lawn-mowing/west-lake-hills",
  "/services/make-ready-services",
  "/services/make-ready-services/austin",
  "/services/make-ready-services/bee-cave",
  "/services/make-ready-services/cedar-park",
  "/services/make-ready-services/dripping-springs",
  "/services/make-ready-services/georgetown",
  "/services/make-ready-services/hutto",
  "/services/make-ready-services/lakeway",
  "/services/make-ready-services/leander",
  "/services/make-ready-services/pflugerville",
  "/services/make-ready-services/round-rock",
  "/services/make-ready-services/taylor",
  "/services/make-ready-services/west-lake-hills",
  "/services/mulch-rock-installation",
  "/services/mulch-rock-installation/austin",
  "/services/mulch-rock-installation/bee-cave",
  "/services/mulch-rock-installation/cedar-park",
  "/services/mulch-rock-installation/dripping-springs",
  "/services/mulch-rock-installation/georgetown",
  "/services/mulch-rock-installation/hutto",
  "/services/mulch-rock-installation/lakeway",
  "/services/mulch-rock-installation/leander",
  "/services/mulch-rock-installation/pflugerville",
  "/services/mulch-rock-installation/round-rock",
  "/services/mulch-rock-installation/taylor",
  "/services/mulch-rock-installation/west-lake-hills",
  "/services/mulching",
  "/services/mulching/austin",
  "/services/mulching/bee-cave",
  "/services/mulching/cedar-park",
  "/services/mulching/dripping-springs",
  "/services/mulching/georgetown",
  "/services/mulching/hutto",
  "/services/mulching/lakeway",
  "/services/mulching/leander",
  "/services/mulching/pflugerville",
  "/services/mulching/round-rock",
  "/services/mulching/taylor",
  "/services/mulching/west-lake-hills",
  "/services/pressure-washing",
  "/services/pressure-washing/austin",
  "/services/pressure-washing/bee-cave",
  "/services/pressure-washing/cedar-park",
  "/services/pressure-washing/dripping-springs",
  "/services/pressure-washing/georgetown",
  "/services/pressure-washing/hutto",
  "/services/pressure-washing/lakeway",
  "/services/pressure-washing/leander",
  "/services/pressure-washing/pflugerville",
  "/services/pressure-washing/round-rock",
  "/services/pressure-washing/taylor",
  "/services/pressure-washing/west-lake-hills",
  "/services/property-maintenance",
  "/services/property-maintenance/austin",
  "/services/property-maintenance/bee-cave",
  "/services/property-maintenance/cedar-park",
  "/services/property-maintenance/dripping-springs",
  "/services/property-maintenance/georgetown",
  "/services/property-maintenance/hutto",
  "/services/property-maintenance/lakeway",
  "/services/property-maintenance/leander",
  "/services/property-maintenance/pflugerville",
  "/services/property-maintenance/round-rock",
  "/services/property-maintenance/taylor",
  "/services/property-maintenance/west-lake-hills",
  "/services/seasonal-cleanup",
  "/services/seasonal-cleanup/austin",
  "/services/seasonal-cleanup/bee-cave",
  "/services/seasonal-cleanup/cedar-park",
  "/services/seasonal-cleanup/dripping-springs",
  "/services/seasonal-cleanup/georgetown",
  "/services/seasonal-cleanup/hutto",
  "/services/seasonal-cleanup/lakeway",
  "/services/seasonal-cleanup/leander",
  "/services/seasonal-cleanup/pflugerville",
  "/services/seasonal-cleanup/round-rock",
  "/services/seasonal-cleanup/taylor",
  "/services/seasonal-cleanup/west-lake-hills",
  "/services/shrub-trimming",
  "/services/shrub-trimming/austin",
  "/services/shrub-trimming/bee-cave",
  "/services/shrub-trimming/cedar-park",
  "/services/shrub-trimming/dripping-springs",
  "/services/shrub-trimming/georgetown",
  "/services/shrub-trimming/hutto",
  "/services/shrub-trimming/lakeway",
  "/services/shrub-trimming/leander",
  "/services/shrub-trimming/pflugerville",
  "/services/shrub-trimming/round-rock",
  "/services/shrub-trimming/taylor",
  "/services/shrub-trimming/west-lake-hills",
  "/services/sod-installation",
  "/services/sod-installation/austin",
  "/services/sod-installation/bee-cave",
  "/services/sod-installation/cedar-park",
  "/services/sod-installation/dripping-springs",
  "/services/sod-installation/georgetown",
  "/services/sod-installation/hutto",
  "/services/sod-installation/lakeway",
  "/services/sod-installation/leander",
  "/services/sod-installation/pflugerville",
  "/services/sod-installation/round-rock",
  "/services/sod-installation/taylor",
  "/services/sod-installation/west-lake-hills",
  "/services/tenant-turnover-services",
  "/services/tenant-turnover-services/austin",
  "/services/tenant-turnover-services/bee-cave",
  "/services/tenant-turnover-services/cedar-park",
  "/services/tenant-turnover-services/dripping-springs",
  "/services/tenant-turnover-services/georgetown",
  "/services/tenant-turnover-services/hutto",
  "/services/tenant-turnover-services/lakeway",
  "/services/tenant-turnover-services/leander",
  "/services/tenant-turnover-services/pflugerville",
  "/services/tenant-turnover-services/round-rock",
  "/services/tenant-turnover-services/taylor",
  "/services/tenant-turnover-services/west-lake-hills",
  "/services/yard-work",
  "/services/yard-work/austin",
  "/services/yard-work/bee-cave",
  "/services/yard-work/cedar-park",
  "/services/yard-work/dripping-springs",
  "/services/yard-work/georgetown",
  "/services/yard-work/hutto",
  "/services/yard-work/lakeway",
  "/services/yard-work/leander",
  "/services/yard-work/pflugerville",
  "/services/yard-work/round-rock",
  "/services/yard-work/taylor",
  "/services/yard-work/west-lake-hills"
]);

// Vanity-URL redirect sources from vercel.json (must pass through so the
// redirects still fire — middleware runs before redirects).
const REDIRECT_SOURCE_RE = /^\/(austin|round-rock|cedar-park|georgetown|leander|pflugerville|taylor|hutto)-(lawn-care|landscaping|sod-installation|weed-control|pressure-washing|gutter-cleaning|junk-removal|mulching|yard-cleanup|shrub-trimming|flower-bed-planting|yard-work|house-cleaning|make-ready-services|make-ready|make-ready-cleaning|tenant-turnover-services|turnover-services|turnover-cleaning)$/;
const MAKE_READY_RE = /^\/make-ready-services$/;
const BLINDS_RE = /^\/blinds-installation-austin-tx$/;
const GUTTER_RE = /^\/services\/gutter-cleaning(\/.*)?$/;

// Real static .html files (public/ + build-time _prerendered/ outputs).
// Any other .html path is unknown and 404s.
const STATIC_HTML = new Set([
  '/404.html',
  '/guides/austin-lawn-care-calendar.html',
  '/_prerendered/fall-cleanup-austin-rental-properties.html',
  '/_prerendered/interior-painting.html',
  '/_prerendered/exterior-painting.html',
  '/_prerendered/make-ready-turnovers.html',
  '/_prerendered/room-cleanup-before-after-make-ready-guide.html',
]);

function normalize(pathname) {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1);
  return pathname;
}

function isPassThrough(pathname) {
  const path = normalize(pathname);
  if (/\.html$/i.test(path)) return STATIC_HTML.has(path); // real static html only
  if (/\.[a-z0-9]+$/i.test(path)) return true; // static asset (js/css/img/xml/txt/...)
  if (path === '/api' || path.startsWith('/api/')) return true; // serverless functions
  if (path.startsWith('/_/backend/')) return true;
  if (path === '/ps' || path.startsWith('/ps/')) return true; // private game proxy (Render) // python backend (root config)
  if (ROUTES.has(path)) return true; // known page route
  if (REDIRECT_SOURCE_RE.test(path) || MAKE_READY_RE.test(path) || BLINDS_RE.test(path) || GUTTER_RE.test(path)) return true; // redirect sources
  return false;
}

const FALLBACK_404 = '<!doctype html><html><head><title>Page Not Found | Maintain It Bandits LLC</title><meta name="robots" content="noindex, follow"></head><body style="font-family:sans-serif;text-align:center;padding:10vh 5vw"><h1>Page Not Found</h1><p>Sorry, the page you were looking for doesn&rsquo;t exist or has been moved.</p><p><a href="/">Go Home</a> &middot; <a href="/services">Browse Services</a></p></body></html>';

export default async function middleware(request) {
  const url = new URL(request.url);
  // Canonical URL form: no /index.html, no trailing slash (except root).
  if (url.pathname === '/index.html' || (url.pathname.length > 1 && url.pathname.endsWith('/'))) {
    const target = new URL(request.url);
    target.pathname = url.pathname === '/index.html' ? '/' : url.pathname.replace(/\/+$/, '') || '/';
    return Response.redirect(target, 308);
  }
  if (isPassThrough(url.pathname)) {
    return fetch(request);
  }
  try {
    const res = await fetch(new URL('/404.html', request.url));
    if (res.ok) {
      const html = await res.text();
      return new Response(html, {
        status: 404,
        headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex, follow' },
      });
    }
  } catch (err) {
    // fall through to the inline fallback below
  }
  return new Response(FALLBACK_404, {
    status: 404,
    headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex, follow' },
  });
}
