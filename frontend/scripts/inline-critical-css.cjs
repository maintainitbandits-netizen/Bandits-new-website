'use strict';
// Inline critical (used) CSS per prerendered page and defer the main stylesheet.
//
// WHY: the site ships one 77 KiB Tailwind bundle as a render-blocking
// <link rel="stylesheet"> on every page (PageSpeed: 1,120ms render-blocking).
// A build-time critters pass cannot work here: at webpack time build/index.html
// is an empty SPA shell, so there is no above-the-fold content to extract
// critical CSS from. This script runs AFTER all prerender steps instead, when
// every page is real HTML with real content, and inlines each page's *used*
// rules (critters keeps rules whose selectors match elements in that page).
//
// PIPELINE POSITION (important): this must run LAST, after craco build,
// scripts/prerender.js, and the four hand-written prerender-*.cjs scripts.
// It is wired as the final step of vercel.json buildCommand. Running it
// earlier would process pages the later prerender steps overwrite.
//
// WHAT IT DOES per HTML file under build/:
//   - inlines that page's used CSS into one <style> in <head>
//   - converts the main stylesheet <link> to <link rel="preload" as="style">
//     in <head> and moves the stylesheet link to the end of <body>, so the
//     full sheet loads without blocking first paint. Above-the-fold is styled
//     by the inlined CSS from the first paint, so there is no unstyled flash
//     and no layout shift; the deferred sheet only adds rules this page
//     doesn't use (other routes' components, modals, etc.).
//   - the external stylesheet file itself is NOT touched (pruneSource: false):
//     it is shared by all 282 pages, so per-page pruning would break other
//     pages. PostHog is untouched. No images are touched.
//
// SAFETY: per-file failures are logged loudly and the file is left unchanged;
// the script never fails the build (mirrors prerender.js). Shell-only pages
// (no <h1> — a prerender miss) are skipped, so a failed prerender keeps the
// blocking stylesheet and renders styled, exactly as today.

const fs = require('fs');
const path = require('path');
const Critters = require('critters');

const appRoot = path.resolve(__dirname, '..');
const buildDir = path.join(appRoot, 'build');
// DO NOT parallelise this: critters 0.0.23 keeps its class/id lookup caches
// (classCache/idCache) as MODULE-LEVEL globals, rebuilt by createDocument()
// for each HTML file. Concurrent process() calls reset each other's caches
// mid-evaluation, so rule matching uses the WRONG document's classes and
// silently drops ~90 rules per page (verified: 331 rules serial vs 244
// concurrent for the homepage, with rules missing in both directions).
// Serial processing is ~1s/file (~5 min for 289 files) but correct.
const CONCURRENCY = 1;

function htmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...htmlFiles(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

// A prerendered page always has an <h1> (the build's own content check).
// A shell-only page has an empty #root and no <h1>: skip it so it keeps
// the render-blocking stylesheet and renders styled, as today.
function isShell(html) {
  return !/<h1[\s>]/.test(html);
}

async function main() {
  if (!fs.existsSync(buildDir)) {
    console.error('[critical-css] build dir not found at ' + buildDir);
    process.exit(1);
  }
  const files = htmlFiles(buildDir);
  const critters = new Critters({
    path: buildDir,
    pruneSource: false,
    compress: true,
    logLevel: 'warn',
  });
  const started = Date.now();
  let done = 0;
  let skipped = 0;
  let failed = 0;
  let inlinedTotal = 0;
  for (let i = 0; i < files.length; i += CONCURRENCY) {
    const batch = files.slice(i, i + CONCURRENCY);
    await Promise.all(batch.map(async (file) => {
      const rel = path.relative(buildDir, file);
      try {
        const html = fs.readFileSync(file, 'utf8');
        if (isShell(html)) {
          skipped += 1;
          return;
        }
        if (!/\.css"/.test(html)) {
          skipped += 1;
          return;
        }
        const out = await critters.process(html);
        const inlined = (out.match(/<style[^>]*>([\s\S]*?)<\/style>/g) || [])
          .reduce((n, s) => n + s.length, 0);
        if (out !== html) {
          fs.writeFileSync(file, out);
          inlinedTotal += inlined;
        }
        done += 1;
      } catch (err) {
        failed += 1;
        console.log(`[critical-css] FAILED ${rel}: ${err && err.message ? err.message : err} (left unchanged)`);
      }
    }));
    if ((i / CONCURRENCY + 1) % 10 === 0 || i + CONCURRENCY >= files.length) {
      console.log(`[critical-css] ${Math.min(i + CONCURRENCY, files.length)}/${files.length} files done in ${((Date.now() - started) / 1000).toFixed(0)}s`);
    }
  }
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`[critical-css] done: ${done} processed, ${skipped} skipped, ${failed} failed in ${secs}s. Inlined ${inlinedTotal} bytes of critical CSS total.`);
  // Deliberately exit 0 even with per-file failures: a missed page keeps the
  // blocking stylesheet (today's behaviour) and must never block the deploy.
}

main().catch((err) => {
  console.error(`[critical-css] unexpected error (build NOT failed): ${err && err.stack ? err.stack : err}`);
  process.exit(0);
});
