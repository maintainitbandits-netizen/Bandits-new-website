// CJS mirror of src/lib/responsiveImage.js for the hand-prerender scripts
// (scripts/prerender-*.cjs), which run in plain Node and cannot import the
// ESM lib. Same contract: a srcset is only emitted for variants that exist
// on disk under public/gallery/ — the -400/-800 files are probed with
// fs.existsSync, and the full-width descriptor comes from the image data
// (the caller's imageWidth), so a downscaled original keeps a truthful
// srcset. The sizes constants match the ESM lib exactly.
const fs = require('fs');
const path = require('path');

const GALLERY_DIR = path.join(__dirname, '..', 'public', 'gallery');

const SIZES_HERO = '(max-width: 1024px) 100vw, 560px';
const SIZES_FULL = '100vw';
const SIZES_CARD = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 368px';
const SIZES_CARD_WIDE = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 560px';
// Blog/guide articles are max-w-3xl (768px) with px-5 gutters: 728px slot.
const SIZES_ARTICLE = '(max-width: 768px) 100vw, 728px';

function srcsetFor(src, fullWidth) {
  if (typeof src !== 'string') return '';
  const m = src.match(/^\/gallery\/([\w-]+)\.webp(\?.*)?$/);
  if (!m || !fullWidth) return '';
  const query = m[3] || '';
  const parts = [];
  if (fs.existsSync(path.join(GALLERY_DIR, `${m[1]}-400.webp`))) parts.push(`/gallery/${m[1]}-400.webp${query} 400w`);
  // -800 only when the full file is wider than 800px (mirrors the ESM lib):
  // without this guard an 800px-wide original would emit two 800w
  // candidates (the "-800" variant and the full file), which is an invalid
  // srcset. (Phase 10: the four downscaled originals are exactly 800px.)
  if (fullWidth > 800 && fs.existsSync(path.join(GALLERY_DIR, `${m[1]}-800.webp`))) parts.push(`/gallery/${m[1]}-800.webp${query} 800w`);
  if (!parts.length) return '';
  parts.push(`${src} ${fullWidth}w`);
  return parts.join(', ');
}

// Returns the full ` srcset="..." sizes="..."` attribute string (empty when
// no variant exists on disk, so the <img> is left exactly as before).
function srcsetSizesAttrs(src, fullWidth, sizes) {
  const srcset = srcsetFor(src, fullWidth);
  return srcset ? ` srcset="${srcset}" sizes="${sizes}"` : '';
}

module.exports = { srcsetFor, srcsetSizesAttrs, SIZES_HERO, SIZES_FULL, SIZES_CARD, SIZES_CARD_WIDE, SIZES_ARTICLE };
