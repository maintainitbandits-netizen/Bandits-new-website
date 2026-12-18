// Unit test for the Edge Middleware route matching (soft-404 fix).
//
// Usage (from frontend/):
//   node scripts/test-middleware-routes.mjs
//
// Imports the generated middleware.js, stubs global fetch, and checks that
// bogus URLs get HTTP 404 while real routes, redirect sources, assets,
// /api/* and /_/backend/* pass through. Exit 0 = all pass.
// The middleware file is ESM (`export default`) but lives at the repo root
// with no package.json `type: module`, so it is imported via a .mjs copy.
'use strict';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');

const targets = [
  path.join(repoRoot, 'middleware.js'),
  path.join(repoRoot, 'frontend', 'middleware.js'),
];

// The two middleware files must be byte-identical (same generator output).
const contents = targets.map(t => fs.readFileSync(t, 'utf8'));
if (contents[0] !== contents[1]) {
  console.error('FAIL: middleware.js and frontend/middleware.js differ — re-run the generator');
  process.exit(1);
}

// Import the middleware via a .mjs copy (same bytes, ESM-resolvable).
const tmpPath = path.join('/tmp', `middleware-under-test-${Date.now()}.mjs`);
fs.writeFileSync(tmpPath, contents[0]);
const { default: middleware } = await import(tmpPath);
fs.unlinkSync(tmpPath);

// Stub fetch: pass-through returns a marker 200; /404.html returns fake 404 body.
const PASSTHROUGH = new Response('pass-through', { status: 200 });
const NOT_FOUND_BODY = '<html><body><h1>Page Not Found</h1></body></html>';
globalThis.fetch = async (input) => {
  if (input instanceof Request) return PASSTHROUGH;
  const raw = typeof input === 'string' ? input : (input.href || input.url);
  const url = new URL(raw);
  if (url.pathname === '/404.html') return new Response(NOT_FOUND_BODY, { status: 200 });
  return PASSTHROUGH;
};

const SITE = 'https://www.maintainitbandits.com';
const cases = [
  // [url, expect404, label]
  // --- the 6 bogus URLs from the diagnosis (must 404) ---
  ['/definitely-not-a-page', true, 'bogus top-level'],
  ['/services/lawn-mowing/notacity', true, 'bogus city'],
  ['/services/notaservice', true, 'bogus service'],
  ['/services/notaservice/austin', true, 'bogus service + city'],
  ['/blog/nonexistent-post', true, 'bogus blog post'],
  ['/service-areas/notacity', true, 'bogus service area'],
  ['/About', true, 'wrong case is not a route'],
  ['/services', false, 'services index (placeholder, real route)'],
  // --- real routes (must pass) ---
  ['/', false, 'homepage'],
  ['/services', false, 'services index'],
  ['/services/lawn-mowing', false, 'service page'],
  ['/services/lawn-mowing/austin', false, 'city page'],
  ['/services/tenant-turnover-services/dripping-springs', false, 'rental city page'],
  ['/services/make-ready-services/west-lake-hills', false, 'rental city page 2'],
  ['/services/interior-painting', false, 'hand-prerendered service'],
  ['/services/exterior-painting', false, 'hand-prerendered service 2'],
  ['/make-ready-turnovers', false, 'hand-prerendered hub'],
  ['/blog/fall-cleanup-austin-rental-properties', false, 'hand-prerendered blog'],
  ['/blog/room-cleanup-before-after-make-ready-guide', false, 'hand-prerendered blog 2'],
  ['/service-areas', false, 'service areas index'],
  ['/service-areas/austin', false, 'service area page'],
  ['/blog', false, 'blog index'],
  ['/blog/best-native-texas-plants-low-maintenance-landscape', false, 'blog post'],
  ['/bundles', false, 'bundles index'],
  ['/about', false, 'about'],
  ['/contact', false, 'contact'],
  ['/pricing', false, 'pricing'],
  ['/faq', false, 'faq'],
  ['/reviews', false, 'reviews'],
  ['/gallery', false, 'gallery'],
  // --- trailing slash 308s to non-slash; query variants pass ---
  ['/services/lawn-mowing/austin/', 308, 'trailing slash city page'],
  ['/about/', 308, 'trailing slash static page'],
  ['/contact/', 308, 'trailing slash contact'],
  ['/index.html', 308, 'index.html to root'],
  ['/anything.html', true, 'unknown html 404'],
  ['/services/lawn-mowing.html', true, 'service html soft-duplicate 404'],
  ['/_prerendered/make-ready-turnovers.html', false, 'prerendered html allowlisted'],
  ['/_prerendered/bogus.html', true, 'unknown prerendered html 404'],
  ['/services/lawn-mowing?city=austin', false, 'query variant'],
  ['/services?service=lawn-mowing', false, 'query variant 2'],
  // --- redirect sources (must pass so vercel.json redirects fire) ---
  ['/austin-lawn-care', false, 'vanity redirect source'],
  ['/round-rock-pressure-washing', false, 'vanity redirect source 2'],
  ['/leander-make-ready', false, 'vanity redirect source 3'],
  ['/hutto-tenant-turnover-services', false, 'vanity redirect source 4'],
  ['/services/gutter-cleaning', false, 'gutter redirect source'],
  ['/services/gutter-cleaning/austin', false, 'gutter city redirect source'],
  // --- blinds service page (19th service, no city pages) ---
  ['/services/blinds-installation', false, 'blinds service page'],
  ['/blinds-installation-austin-tx', false, 'blinds vanity redirect source'],
  ['/blinds-installation-austin-tx/', 308, 'blinds vanity trailing slash 308'],
  ['/services/blinds-installation/austin', true, 'blinds city page does not exist'],
  // --- assets (must pass) ---
  ['/logo-168.webp', false, 'logo webp'],
  ['/logo.png', false, 'logo png'],
  ['/sitemap.xml', false, 'sitemap'],
  ['/robots.txt', false, 'robots'],
  ['/llms.txt', false, 'llms.txt'],
  ['/llms-full.txt', false, 'llms-full.txt'],
  ['/favicon.ico', false, 'favicon'],
  ['/static/js/main.abc123.js', false, 'js bundle'],
  ['/static/css/main.abc123.css', false, 'css bundle'],
  ['/gallery/mulch-after.webp', false, 'gallery image'],
  ['/guides/austin-lawn-care-calendar.html', false, 'static guide html'],
  ['/guides/austin-lawn-care-calendar.pdf', false, 'static guide pdf'],
  ['/404.html', false, 'the 404 page itself'],
  // --- api / backend (must pass) ---
  ['/_/backend/health', false, 'python backend'],
  // --- removed crm (must 404) ---
  ['/crm', true, 'crm page removed'],
  ['/crm/', 308, 'crm trailing slash 308s then 404s'],
];

let failures = 0;
for (const [url, expect404, label] of cases) {
  const res = await middleware(new Request(SITE + url));
  if (typeof expect404 === 'number') {
    if (res.status !== expect404) {
      console.error(`FAIL ${label}: ${url} -> status ${res.status} (expected ${expect404})`);
      failures += 1;
    }
    continue;
  }
  const is404 = res.status === 404;
  if (is404 !== expect404) {
    console.error(`FAIL ${label}: ${url} -> status ${res.status} (expected ${expect404 ? 404 : 'pass-through'})`);
    failures += 1;
    continue;
  }
  if (expect404) {
    const body = await res.text();
    const tag = res.headers.get('x-robots-tag');
    if (!body.includes('Page Not Found')) {
      console.error(`FAIL ${label}: ${url} -> 404 body is not the 404 page`);
      failures += 1;
    } else if (tag !== 'noindex, follow') {
      console.error(`FAIL ${label}: ${url} -> missing x-robots-tag (got ${tag})`);
      failures += 1;
    }
  }
  // pass-through cases must have hit the stubbed fetch (status 200 marker)
  if (!expect404 && res !== PASSTHROUGH) {
    console.error(`FAIL ${label}: ${url} -> did not pass through (status ${res.status})`);
    failures += 1;
  }
}

console.log(`[test-middleware-routes] ${cases.length - failures}/${cases.length} cases passed`);
process.exit(failures ? 1 : 0);
