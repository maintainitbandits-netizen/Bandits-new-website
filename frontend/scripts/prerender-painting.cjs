// Create crawlable snapshots of the two painting service pages after the CRA
// build. Text, FAQs and photos are shared with the React pages; the browser
// replaces the fallback with the interactive app when JavaScript loads.
const fs = require('fs');
const path = require('path');

const appRoot = path.resolve(__dirname, '..');
const buildDir = path.resolve(process.env.PAINTING_BUILD_DIR || path.join(appRoot, 'build'));
const content = JSON.parse(fs.readFileSync(path.join(appRoot, 'src/data/paintingServices.json'), 'utf8'));
const { srcsetSizesAttrs, SIZES_HERO, SIZES_CARD } = require('./responsiveImage.cjs');
const projectsByService = {
  'interior-painting': JSON.parse(fs.readFileSync(path.join(appRoot, 'src/data/paintingProjects.json'), 'utf8')),
  'exterior-painting': JSON.parse(fs.readFileSync(path.join(appRoot, 'src/data/exteriorPaintingProjects.json'), 'utf8')),
};
const areas = JSON.parse(fs.readFileSync(path.join(appRoot, 'src/data/makeReadyContent.json'), 'utf8')).areas;
// Towns in the service area (src/config/site.js SERVICE_AREA_TOWNS) that
// makeReadyContent.json does not list yet. Manor + Jarrell are already in
// content.areas; these 5 are the remainder.
const EXTRA_TOWNS = ['Buda', 'Kyle', 'Liberty Hill', 'Elgin', 'San Marcos'];
const fullAreas = [...areas.map(area => area.name), ...EXTRA_TOWNS];
const site = 'https://www.maintainitbandits.com';
const company = 'Maintain It Bandits LLC';
// The postbuild jsdom prerender (scripts/prerender.js) overwrites
// build/index.html with the rendered homepage, so the pristine shell is
// preserved at .prerender-shell.html for this script. Fall back to
// build/index.html when run standalone after a plain build.
const shellPath = path.join(appRoot, '.prerender-shell.html');
const original = fs.readFileSync(fs.existsSync(shellPath) ? shellPath : path.join(buildDir, 'index.html'), 'utf8');
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const relatedTitles = {
  'interior-painting': 'Interior Painting', 'exterior-painting': 'Exterior Painting',
  'make-ready-services': 'Rental Make Ready Services', cleaning: 'Cleaning Services',
  'property-maintenance': 'Property Maintenance', 'pressure-washing': 'Pressure Washing',
};

for (const slug of ['interior-painting', 'exterior-painting']) {
  const { title, service, seo } = content[slug];
  const url = `${site}/services/${slug}`;
  const image = new URL(service.image, site).href;
  const quote = `/contact?service=${slug}`;
  let html = original;

  function replaceMeta(attribute, key, value) {
    const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matcher = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}="${escapedKey}")[^>]*>`, 'g');
    const matches = html.match(matcher) || [];
    if (matches.length !== 1) throw new Error(`Expected one ${attribute}=${key} tag, found ${matches.length}`);
    html = html.replace(matcher, () => value === null ? '' : `<meta data-rh="true" ${attribute}="${key}" content="${esc(value)}"/>`);
  }
  replaceMeta('name', 'description', seo.metaDesc);
  replaceMeta('property', 'og:type', 'website');
  replaceMeta('property', 'og:title', seo.metaTitle);
  replaceMeta('property', 'og:description', seo.metaDesc);
  replaceMeta('property', 'og:url', url);
  replaceMeta('property', 'og:image', image);
  replaceMeta('property', 'og:image:width', null);
  replaceMeta('property', 'og:image:height', null);
  replaceMeta('property', 'og:image:alt', service.imageAlt);
  replaceMeta('name', 'twitter:title', seo.metaTitle);
  replaceMeta('name', 'twitter:description', seo.metaDesc);
  replaceMeta('name', 'twitter:image', image);
  replaceMeta('name', 'twitter:image:alt', service.imageAlt);

  const schemas = [
    {
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`,
      name: title, url, serviceType: title,
      provider: { '@type': 'LocalBusiness', name: company, telephone: '(512) 518-1558', email: 'maintainitbandits@gmail.com', areaServed: fullAreas },
      description: service.description, areaServed: fullAreas,
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: seo.faqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${site}/services` },
        { '@type': 'ListItem', position: 3, name: title, item: url },
      ],
    },
  ];
  const head = [
    `<meta data-rh="true" name="keywords" content="${esc(seo.keywords)}"/>`,
    `<link data-rh="true" rel="canonical" href="${esc(url)}"/>`,
    ...schemas.map(schema => `<script data-rh="true" type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`),
  ].join('');
  if ((html.match(/<title>[^<]*<\/title>/g) || []).length !== 1 || !html.includes('</head>')) {
    throw new Error('Built index.html is missing its expected head or title');
  }
  html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(seo.metaTitle)}</title>`).replace('</head>', `${head}</head>`);

  const action = `<a href="${esc(quote)}" class="btn-green inline-flex items-center justify-center px-7 py-3.5 rounded-full font-semibold">Get Free Estimate</a>`;
  const list = items => `<ul class="mt-5 space-y-3">${items.map(item => `<li class="text-neutral-200">${esc(item)}</li>`).join('')}</ul>`;
  const label = service.imageLabel ? `<figcaption class="absolute bottom-3 right-3 rounded-full bg-black/90 px-3 py-1.5 text-xs text-white">${esc(service.imageLabel)}</figcaption>` : '';
  const paintingType = slug === 'interior-painting' ? 'interior' : 'exterior';
  const photos = [
    `<section id="${esc(slug)}-photos" class="py-16 bg-[#080808]"><div class="max-w-6xl mx-auto px-5"><p class="text-green-400 text-sm">Our Project Photos</p><h2 class="font-serif text-3xl text-white mt-5">See our ${paintingType} painting work</h2><p class="text-neutral-300 mt-4">These photos show completed ${paintingType} painting work by Maintain It Bandits. Every property is different; tell us what you would like painted.</p>`,
    `<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">${projectsByService[slug].map(project => `<figure class="overflow-hidden rounded-2xl border border-[#252525] bg-[#0f0f0f]"><div class="aspect-[4/3] bg-[#111]"><img src="${esc(project.image)}"${srcsetSizesAttrs(project.image, project.imageWidth, SIZES_CARD)} alt="${esc(project.imageAlt)}" width="${project.imageWidth}" height="${project.imageHeight}" loading="lazy" class="w-full h-full object-contain"/></div><figcaption class="px-5 py-4 text-neutral-200">${esc(project.title.replace(`${title}: `, ''))}</figcaption></figure>`).join('')}</div>`,
    '<p class="mt-7"><a href="/gallery" class="text-green-400">Explore the project gallery</a></p></div></section>',
  ].join('');
  const page = [
    `<header class="max-w-6xl mx-auto px-5 py-6"><a href="/" class="text-green-400 font-semibold">${esc(company)}</a> <span class="text-neutral-500"> / </span> <a href="/services" class="text-neutral-300">Services</a> <span class="text-neutral-500"> / </span> <span class="text-white">${esc(title)}</span></header>`,
    '<main><section class="py-16 bg-[#0a0a0a] border-b border-[#161616]"><div class="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-10 items-center">',
    `<div><h1 class="font-serif text-4xl md:text-6xl text-white">${esc(title)} <span class="text-green-400 italic block text-3xl mt-2">in Austin, TX</span></h1><p class="text-neutral-300 mt-5 leading-relaxed">${esc(service.short)}</p><div class="mt-8">${action} <a href="tel:5125181558" class="text-green-400 ml-3">(512) 518-1558</a></div></div>`,
    `<figure class="relative"><img src="${esc(service.image)}"${srcsetSizesAttrs(service.image, service.imageWidth, SIZES_HERO)} alt="${esc(service.imageAlt)}" width="${service.imageWidth}" height="${service.imageHeight}" fetchpriority="high" class="w-full rounded-2xl ${slug === 'exterior-painting' ? 'h-auto' : 'aspect-[4/3] object-cover'}"/>${label}</figure></div></section>`,
    photos,
    `<section class="py-16"><div class="max-w-5xl mx-auto px-5"><h2 class="font-serif text-3xl text-white">About This Service</h2><p class="text-neutral-300 mt-5">${esc(service.description)}</p><div class="grid md:grid-cols-2 gap-8 mt-10"><div class="bg-[#0f0f0f] rounded-2xl p-7"><h3 class="font-serif text-2xl text-white">Work to Discuss</h3><p class="text-neutral-400 mt-3">Examples only; the work is confirmed for your property.</p>${list(service.included)}</div><div class="bg-[#0f0f0f] rounded-2xl p-7"><h3 class="font-serif text-2xl text-white">Benefits</h3>${list(service.benefits)}</div></div></div></section>`,
    `<section class="py-16 bg-[#080808]"><div class="max-w-4xl mx-auto px-5 space-y-12">${seo.longContent.map(block => `<article><h2 class="font-serif text-3xl text-white">${esc(block.heading)}</h2><p class="text-neutral-300 mt-4 leading-relaxed">${esc(block.body)}</p></article>`).join('')}</div></section>`,
    `<section class="py-16"><div class="max-w-5xl mx-auto px-5"><h2 class="font-serif text-3xl text-white">${esc(title)} Across Greater Austin</h2><p class="text-neutral-300 mt-4">${esc(content.areaIntro)}</p><div class="flex flex-wrap gap-3 mt-8">${areas.map(area => area.hasPage ? `<a href="/services/${esc(slug)}/${esc(area.slug)}" class="text-green-400">${esc(area.name)}, TX</a>` : `<span class="text-neutral-300">${esc(area.name)}, TX</span>`).join(' · ')}</div></div></section>`,
    `<section class="py-16 bg-[#080808]"><div class="max-w-4xl mx-auto px-5"><h2 class="font-serif text-3xl text-white">Frequently Asked Questions</h2>${seo.faqs.map(faq => `<details class="bg-[#0f0f0f] rounded-2xl p-6 mt-4"><summary class="text-white font-semibold cursor-pointer">${esc(faq.q)}</summary><p class="text-neutral-300 mt-4">${esc(faq.a)}</p></details>`).join('')}</div></section>`,
    `<section class="py-16"><div class="max-w-5xl mx-auto px-5"><h2 class="font-serif text-3xl text-white">Explore Our Other Services</h2><div class="flex flex-wrap gap-5 mt-7">${service.related.map(related => `<a href="/services/${esc(related)}" class="text-green-400">${esc(relatedTitles[related])}</a>`).join('')}</div></div></section>`,
    `<section class="py-16 bg-[#080808]"><div class="max-w-4xl mx-auto px-5 text-center"><h2 class="font-serif text-3xl text-white">Ready to discuss your painting project?</h2><p class="text-neutral-300 mt-4">Estimates are free. Service pricing and timing depend on your property and requested work.</p><div class="mt-8">${action}</div></div></section></main>`,
  ].join('');
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error('Built index.html is missing the expected React root');
  html = html.replace(root, `<div id="root">${page}</div>`).replace('<noscript>You need to enable JavaScript to run this app.</noscript>', '<noscript>Some navigation and forms require JavaScript.</noscript>');
  const output = path.join(buildDir, '_prerendered', `${slug}.html`);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, html);
  console.log(`Prerendered /services/${slug} for search and social crawlers.`);
}
