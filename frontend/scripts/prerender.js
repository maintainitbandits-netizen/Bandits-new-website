// Prerender the CRA app into static HTML for search crawlers.
//
// WHY: the app is a client-rendered SPA (CRACO / react-scripts 5, React 18).
// Without JS a crawler sees an empty <div id="root">. This script runs after
// `npm run build` (wired as the "postbuild" script) and renders every route
// from public/sitemap.xml in jsdom, writing the rendered DOM to
// build/<route>/index.html. Vercel serves an existing static file before the
// SPA catch-all rewrite, so each prerendered file is what crawlers (and
// first-paint users) get; the <script> tags are kept, so the React app still
// boots and takes over exactly as before.
//
// APPROACH: jsdom (already in the tree via react-scripts' jest), NOT
// react-snap / Playwright / puppeteer — those need a Chromium download, which
// has failed repeatedly on this VM. jsdom 16 needs two polyfills for this
// bundle: TextEncoder/TextDecoder (used at bundle load) and matchMedia
// (used by ExitIntent). IntersectionObserver / ResizeObserver are stubbed for
// safety. External subresources (Google Fonts, analytics) are
// blocked so prerendering never touches the network and never hangs on a
// third party; images/fonts/CSS are skipped because they do not affect the
// rendered text.
//
// ROUTES SKIPPED (deliberately):
// - /guides/austin-lawn-care-calendar.html — already plain static HTML.
// - /services/interior-painting, /services/exterior-painting,
//   /make-ready-turnovers, /blog/fall-cleanup-austin-rental-properties,
//   /blog/room-cleanup-before-after-make-ready-guide — already handled by
//   the hand-written scripts/prerender-*.cjs + vercel.json rewrites that run
//   after this script. Writing build/<route>/index.html for them would
//   shadow those rewrites and create two sources of truth.
//
// BUILD SAFETY: this script NEVER fails the build. A route that fails to
// render is logged loudly and left as the SPA shell (today's behaviour),
// so a prerender regression can never block the rest of the site from
// deploying. Only a missing build dir / sitemap (script run in the wrong
// place) exits non-zero, and in that case the build already failed upstream.
'use strict';

const fs = require('fs');
const http = require('http');
const path = require('path');
const { TextEncoder, TextDecoder } = require('util');
const { JSDOM, ResourceLoader, VirtualConsole } = require('jsdom');

const appRoot = path.resolve(__dirname, '..');
const buildDir = path.join(appRoot, 'build');
const sitemapPath = path.join(appRoot, 'public', 'sitemap.xml');
const SITE = 'https://www.maintainitbandits.com';

// Routes already covered by the hand-written prerender-*.cjs scripts.
const HAND_PRERENDERED = new Set([
  '/services/interior-painting',
  '/services/exterior-painting',
  '/make-ready-turnovers',
  '/blog/fall-cleanup-austin-rental-properties',
  '/blog/room-cleanup-before-after-make-ready-guide',
]);

const CONCURRENCY = 6; // jsdom windows are heavy; 6 keeps Vercel build RAM sane.
const ROUTE_TIMEOUT_MS = 20000;
const SETTLE_MS = 300; // let Helmet + trailing effects land after first content.
const POLL_MS = 100;

function routeList() {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
  const routes = [];
  for (const url of urls) {
    if (!url.startsWith(SITE)) continue;
    const route = url.slice(SITE.length) || '/';
    if (/\.(html|pdf|xml|txt)$/i.test(route)) continue; // static files already in build/
    if (HAND_PRERENDERED.has(route)) continue;
    routes.push(route);
  }
  return [...new Set(routes)];
}

// --- Static server for the build output -------------------------------------
// The ORIGINAL shell (build/index.html as craco wrote it) is read once and
// served from memory for every route. This matters: the "/" prerender
// overwrites build/index.html on disk, so serving from disk would hand later
// routes a shell that already contains the homepage's <h1> — the
// render-complete check would then pass before React rendered the route.
// SPA fallback (shell) only for extensionless paths; real 404s for missing
// asset paths so jsdom never executes the shell as JavaScript.
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.txt': 'text/plain', '.xml': 'application/xml', '.pdf': 'application/pdf',
};

function serveBuild(shellHtml) {
  const server = http.createServer((req, res) => {
    try {
      const urlPath = decodeURIComponent(req.url.split('?')[0]);
      const isAssetPath = /\.[a-z0-9]+$/i.test(urlPath);
      if (!isAssetPath) {
        // Any extensionless path is an SPA route: serve the pristine shell
        // and let the router (in jsdom) render the route client-side.
        res.writeHead(200, { 'content-type': 'text/html' });
        res.end(shellHtml);
        return;
      }
      const file = path.join(buildDir, urlPath);
      if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404); res.end(); return;
      }
      res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(res);
    } catch (err) {
      res.writeHead(500); res.end();
    }
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

// --- jsdom resource loading ---------------------------------------------------
// Only the local build server, only HTML/JS. Everything else (
// Google Fonts, analytics, images, fonts, CSS) returns an empty buffer:
// it cannot change the rendered text and must never reach the network.
class LocalOnlyLoader extends ResourceLoader {
  constructor(port) { super(); this.port = port; }
  fetch(url, options) {
    const u = new URL(url);
    const isLocal = (u.hostname === '127.0.0.1' || u.hostname === 'localhost') && Number(u.port) === this.port;
    if (!isLocal) return blocked();
    if (/\.(png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|eot|mp4|webm|css)$/i.test(u.pathname)) {
      return blocked();
    }
    return super.fetch(url, options);
  }
}

// jsdom's RequestManager calls .abort() on every tracked request when a
// window closes. A bare Promise.resolve() has no .abort, so blocked fetches
// MUST return an abortable promise or close() throws
// "openedRequest.abort is not a function" and fails the route.
function blocked() {
  const p = Promise.resolve(Buffer.alloc(0));
  p.abort = () => {};
  return p;
}

function polyfills(window) {
  // jsdom 16 does not expose these; the webpack bundle uses TextEncoder at load.
  if (typeof window.TextEncoder !== 'function') window.TextEncoder = TextEncoder;
  if (typeof window.TextDecoder !== 'function') window.TextDecoder = TextDecoder;
  if (typeof window.matchMedia !== 'function') {
    window.matchMedia = () => ({
      matches: false, media: '',
      addListener() {}, removeListener() {},
      addEventListener() {}, removeEventListener() {},
      dispatchEvent() { return false; },
    });
  }
  if (typeof window.IntersectionObserver !== 'function') {
    window.IntersectionObserver = class {
      constructor(cb) { this.cb = cb; }
      observe(target) { this.cb([{ isIntersecting: true, target }], this); }
      unobserve() {} disconnect() {}
    };
  }
  if (typeof window.ResizeObserver !== 'function') {
    window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
  }
  window.scrollTo = () => {}; // jsdom logs "not implemented" otherwise; ScrollToTop calls it.
}

// --- One route ----------------------------------------------------------------
async function renderRoute(route, port, loader) {
  const virtualConsole = new VirtualConsole();
  const errors = [];
  // Blocked externals (Google Fonts) surface as "Could not load"
  // jsdomErrors — expected, we block them on purpose. Only real page errors
  // are recorded.
  const BENIGN = /could not load (link|script|image)|could not parse css stylesheet|is not a function/i;
  virtualConsole.on('jsdomError', e => {
    const msg = e && e.message ? e.message : String(e);
    if (!BENIGN.test(msg)) errors.push(msg);
  });
  virtualConsole.on('error', (...args) => {
    const msg = args.join(' ');
    if (!BENIGN.test(msg)) errors.push(msg);
  });
  const dom = await JSDOM.fromURL(`http://127.0.0.1:${port}${route}`, {
    runScripts: 'dangerously',
    resources: loader,
    pretendToBeVisual: true,
    virtualConsole,
    beforeParse(window) { polyfills(window); },
  });
  try {
    const { document } = dom.window;
    const deadline = Date.now() + ROUTE_TIMEOUT_MS;
    let rendered = false;
    let lastHtml = '';
    let stablePolls = 0;
    let firstContentAt = 0;
    while (Date.now() < deadline) {
      await new Promise(r => setTimeout(r, POLL_MS));
      const root = document.querySelector('#root');
      if (!root) continue;
      const html = root.innerHTML;
      // The App layout shell alone is >2000 chars, so length must NOT count
      // as content: require the page's h1, otherwise a slow lazy chunk
      // leaves a shell-only file that looks "rendered" (seen on this VM:
      // 2-3 routes per run written without any page content).
      const hasContent = !!root.querySelector('h1');
      if (!hasContent) { lastHtml = html; continue; }
      if (!firstContentAt) firstContentAt = Date.now();
      if (html === lastHtml) {
        stablePolls += 1;
        if (stablePolls >= 2) { rendered = true; break; }
      } else {
        stablePolls = 0;
      }
      lastHtml = html;
      // Grace bound: a page whose DOM keeps ticking (timers, carousels)
      // still counts once its first content has been visible for ~1.2s.
      if (Date.now() - firstContentAt > 1200) { rendered = true; break; }
    }
    if (!rendered) throw new Error('timed out waiting for #root to render');
    await new Promise(r => setTimeout(r, SETTLE_MS));
    const root = document.querySelector('#root');
    if (!root || root.innerHTML.length < 1000) {
      throw new Error(`rendered #root too small (${root ? root.innerHTML.length : 0} chars)`);
    }
    let html = dom.serialize();
    // PERF (Phase 3): the homepage-hero preloads live ONLY in the prerendered
    // homepage HTML. They used to sit in public/index.html (the shared shell),
    // so every route fetched the hero at high priority even though only "/"
    // displays it. Media-matched — mobile (<=768px) preloads the 480w hero
    // (35 KiB); the emulated Moto G DPR (~2.6x) would otherwise pick the
    // 1189w file (251 KiB) out of the srcset for a 412 CSS-px slot.
    if (route === '/' && !html.includes('house-exterior-fresh-mulch-beds-480.webp" fetchpriority')) {
      const heroPreloads = '<link rel="preload" as="image" media="(max-width: 768px)" href="/gallery/house-exterior-fresh-mulch-beds-480.webp" fetchpriority="high" />'
        + '<link rel="preload" as="image" media="(min-width: 769px)" href="/gallery/house-exterior-fresh-mulch-beds.webp" imagesrcset="/gallery/house-exterior-fresh-mulch-beds-800.webp 800w, /gallery/house-exterior-fresh-mulch-beds.webp 1189w" imagesizes="100vw" fetchpriority="high" />';
      html = html.replace('</head>', `${heroPreloads}</head>`);
    }
    // The shell's noscript line is wrong once content is prerendered.
    html = html.replace(
      '<noscript>You need to enable JavaScript to run this app.</noscript>',
      '<noscript>Some navigation and forms require JavaScript.</noscript>',
    );
    const outPath = route === '/'
      ? path.join(buildDir, 'index.html')
      : path.join(buildDir, ...route.split('/').filter(Boolean), 'index.html');
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html);
    return { route, chars: html.length, title: document.title, errors };
  } finally {
    // Cleanup must never fail a route whose file is already written.
    try { dom.window.close(); } catch (err) { /* ignore jsdom close errors */ }
  }
}

// --- Main ---------------------------------------------------------------------
async function main() {
  if (!fs.existsSync(buildDir)) {
    console.error('[prerender] build dir missing — run the CRA build first.');
    process.exit(1);
  }
  if (!fs.existsSync(sitemapPath)) {
    console.error('[prerender] sitemap not found at public/sitemap.xml.');
    process.exit(1);
  }
  const routes = routeList();
  // Read the pristine shell BEFORE any route writes it over: the "/"
  // prerender replaces build/index.html with rendered homepage HTML, and
  // every later route must still start from the empty shell.
  const shellHtml = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');
  // Preserve the pristine shell for the hand-written prerender-*.cjs scripts
  // (frontend/vercel.json buildCommand runs them AFTER this postbuild step).
  // They expect build/index.html to be the empty shell; without this file
  // they throw and fail the whole Vercel build. Not deployed (lives outside
  // build/) and gitignored; the scripts fall back to build/index.html when
  // run standalone after a plain build.
  fs.writeFileSync(path.join(appRoot, '.prerender-shell.html'), shellHtml);
  const { server, port } = await serveBuild(shellHtml);
  const loader = new LocalOnlyLoader(port);
  const started = Date.now();
  const failures = [];
  let done = 0;
  try {
    for (let i = 0; i < routes.length; i += CONCURRENCY) {
      const batch = routes.slice(i, i + CONCURRENCY);
      const results = await Promise.all(batch.map(async route => {
        try {
          const r = await renderRoute(route, port, loader);
          done += 1;
          if (r.errors.length) {
            console.log(`[prerender] ${route} (rendered with ${r.errors.length} suppressed page error(s))`);
          }
          return r;
        } catch (err) {
          failures.push(`${route}: ${err.message}`);
          return null;
        }
      }));
      void results;
      if ((i / CONCURRENCY + 1) % 10 === 0 || i + CONCURRENCY >= routes.length) {
        console.log(`[prerender] ${done}/${routes.length} routes done in ${((Date.now() - started) / 1000).toFixed(0)}s`);
      }
    }
    // --- 404 page ---------------------------------------------------------
    // Render the NotFound page (path `*` in App.js) for a bogus route and
    // write it as build/404.html. Vercel serves 404.html with a 404 status
    // for unmatched paths, and the Edge Middleware fetches it for the 404
    // response body. A failure here only warns — the middleware falls back
    // to its inline 404 page, and the build is not failed.
    try {
      const r404 = await renderRoute('/__404__', port, loader);
      const from = path.join(buildDir, '__404__', 'index.html');
      const to = path.join(buildDir, '404.html');
      fs.renameSync(from, to);
      fs.rmdirSync(path.join(buildDir, '__404__'));
      console.log(`[prerender] 404 page emitted (${r404.chars} chars)`);
    } catch (err) {
      console.log(`[prerender] WARNING: 404 page NOT emitted (${err.message})`);
    }
  } finally {
    server.close();
  }
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  if (failures.length) {
    console.log(`[prerender] WARNING: ${failures.length}/${routes.length} route(s) NOT prerendered (left as SPA shell):`);
    for (const f of failures) console.log(`[prerender]   FAILED ${f}`);
  }
  console.log(`[prerender] done: ${done}/${routes.length} routes prerendered in ${secs}s.`);
  // Deliberately exit 0 even with per-route failures: a prerender miss must
  // never fail the build or block the rest of the site from deploying.
}

main().catch(err => {
  console.error(`[prerender] unexpected error (build NOT failed): ${err && err.stack ? err.stack : err}`);
  process.exit(0);
});
