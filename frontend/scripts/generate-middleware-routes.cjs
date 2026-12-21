// Generate the Edge Middleware route list from the sitemap.
//
// Usage (from the repo root, after any sitemap change):
//   node frontend/scripts/generate-middleware-routes.cjs
//
// Writes the SAME middleware file to both places Vercel might look for it:
//   - middleware.js            (repo root — for projects whose root is the repo)
//   - frontend/middleware.js   (for projects whose root is frontend/ — this is
//                                the live deployment: frontend/vercel.json is
//                                the effective config, verified live 2026-11-29
//                                because the root vercel.json's security
//                                headers are absent from responses)
//
// The middleware itself is NOT regenerated at build time: Vercel collects
// middleware from the committed source, so a build-time file would never be
// picked up. Re-run this script whenever routes are added/removed.
'use strict';

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..', '..');
const sitemapPath = path.join(repoRoot, 'frontend', 'public', 'sitemap.xml');
const SITE = 'https://www.maintainitbandits.com';

function routesFromSitemap() {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
  const routes = new Set();
  for (const url of urls) {
    if (!url.startsWith(SITE)) continue;
    const route = url.slice(SITE.length) || '/';
    if (/\.(html|pdf|xml|txt)$/i.test(route)) continue; // static files pass via the extension rule
    routes.add(route);
  }
  return [...routes].sort();
}

const MIDDLEWARE_TEMPLATE = `// Edge Middleware — real HTTP 404s for unknown paths (soft-404 fix).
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

const ROUTES = new Set(__ROUTES_JSON__);

// Vanity-URL redirect sources from vercel.json (must pass through so the
// redirects still fire — middleware runs before redirects).
const REDIRECT_SOURCE_RE = /^\\/(austin|round-rock|cedar-park|georgetown|leander|pflugerville|taylor|hutto)-(lawn-care|landscaping|sod-installation|weed-control|pressure-washing|gutter-cleaning|junk-removal|mulching|yard-cleanup|shrub-trimming|flower-bed-planting|yard-work|house-cleaning|make-ready-services|make-ready|make-ready-cleaning|tenant-turnover-services|turnover-services|turnover-cleaning)$/;
const BLINDS_RE = /^\\/blinds-installation-austin-tx$/;
const GUTTER_RE = /^\\/services\\/gutter-cleaning(\\/.*)?$/;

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
  if (/\\.html$/i.test(path)) return STATIC_HTML.has(path); // real static html only
  if (/\\.[a-z0-9]+$/i.test(path)) return true; // static asset (js/css/img/xml/txt/...)
  if (path === '/api' || path.startsWith('/api/')) return true; // serverless functions
  if (path.startsWith('/_/backend/')) return true;
  if (path === '/ps' || path.startsWith('/ps/')) return true; // private game proxy (Render) // python backend (root config)
  if (ROUTES.has(path)) return true; // known page route
  if (REDIRECT_SOURCE_RE.test(path) || BLINDS_RE.test(path) || GUTTER_RE.test(path)) return true; // redirect sources
  return false;
}

const FALLBACK_404 = '<!doctype html><html><head><title>Page Not Found | Maintain It Bandits LLC</title><meta name="robots" content="noindex, follow"></head><body style="font-family:sans-serif;text-align:center;padding:10vh 5vw"><h1>Page Not Found</h1><p>Sorry, the page you were looking for doesn&rsquo;t exist or has been moved.</p><p><a href="/">Go Home</a> &middot; <a href="/services">Browse Services</a></p></body></html>';

export default async function middleware(request) {
  const url = new URL(request.url);
  // Canonical URL form: no /index.html, no trailing slash (except root).
  if (url.pathname === '/index.html' || (url.pathname.length > 1 && url.pathname.endsWith('/'))) {
    const target = new URL(request.url);
    target.pathname = url.pathname === '/index.html' ? '/' : url.pathname.replace(/\\/+$/, '') || '/';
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
`;

function main() {
  const routes = routesFromSitemap();
  const json = JSON.stringify(routes, null, 2);
  const content = MIDDLEWARE_TEMPLATE.replace('__ROUTES_JSON__', json);
  const targets = [
    path.join(repoRoot, 'middleware.js'),
    path.join(repoRoot, 'frontend', 'middleware.js'),
  ];
  for (const target of targets) {
    fs.writeFileSync(target, content);
    console.log(`[generate-middleware-routes] wrote ${target} (${routes.length} routes)`);
  }
}

main();
