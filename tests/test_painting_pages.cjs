// Browser regressions against an isolated local build. External traffic is
// blocked, and fictional Formspree requests are fulfilled locally, never sent.
// Set NODE_PATH and SITE_BUILD_DIR to external browser dependencies and build.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
let playwright, chromium;
try {
  playwright = require('playwright-core');
  const packaged = require('@sparticuz/chromium');
  chromium = packaged.default || packaged;
} catch (_) {}
const build = process.env.SITE_BUILD_DIR && path.resolve(process.env.SITE_BUILD_DIR);
const skip = { skip: !(playwright && chromium && build && fs.existsSync(path.join(build, 'index.html'))) && 'Set NODE_PATH and SITE_BUILD_DIR for a local frontend build' };
const origin = 'https://www.maintainitbandits.com';
const content = require('../frontend/src/data/paintingServices.json');
const projects = require('../frontend/src/data/paintingProjects.json');
const exteriorProjects = require('../frontend/src/data/exteriorPaintingProjects.json');
const slugs = ['interior-painting', 'exterior-painting'];

async function makeBrowser() {
  process.env.AWS_LAMBDA_JS_RUNTIME ||= 'nodejs22.x';
  const executablePath = await chromium.executablePath();
  process.env.LD_LIBRARY_PATH = `/tmp/al2023/lib:${process.env.LD_LIBRARY_PATH || ''}`;
  for (let attempt = 0;; attempt++) {
    try { return await playwright.chromium.launch({ executablePath, args: chromium.args.filter(arg => arg !== '--single-process'), headless: true }); }
    catch (error) { if (attempt >= 2 || !String(error).includes('SIGSEGV')) throw error; }
  }
}

async function setup(browser, width = 390, javascript = true) {
  const context = await browser.newContext({ viewport: { width, height: 760 }, isMobile: width < 600, hasTouch: width < 600, javaScriptEnabled: javascript });
  const page = await context.newPage(), calls = [], forbidden = [], errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.method() === 'POST' && url.origin === 'https://formspree.io') {
      calls.push({ url: url.href, method: request.method(), body: request.postDataJSON() });
      return route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
    }
    if (!['GET', 'HEAD'].includes(request.method())) {
      forbidden.push(`${request.method()} ${url.href}`);
      return route.abort();
    }
    if (url.origin !== 'https://site.test') return route.abort();
    if (/^\/(?:crm|api(?:\/|$)|_\/backend)/.test(url.pathname)) {
      forbidden.push(url.pathname);
      return route.abort();
    }
    if (url.pathname.startsWith('/_vercel/')) return route.fulfill({ status: 200, contentType: 'application/javascript', body: '// Local analytics stub' });
    let pathname = decodeURIComponent(url.pathname);
    const painting = pathname.match(/^\/services\/(interior-painting|exterior-painting)\/?$/);
    if (painting) pathname = `/_prerendered/${painting[1]}.html`;
    else if (pathname === '/make-ready-turnovers' || pathname === '/make-ready-turnovers/') pathname = '/_prerendered/make-ready-turnovers.html';
    let file = path.resolve(build, '.' + pathname);
    if (!file.startsWith(build + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(build, 'index.html');
    const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp' }[path.extname(file)] || 'application/octet-stream';
    return route.fulfill({ status: 200, contentType: mime, body: request.method() === 'HEAD' ? '' : fs.readFileSync(file) });
  });
  return { context, page, calls, forbidden, errors };
}
async function goto(page, url) {
  await page.goto('https://site.test' + url, { waitUntil: 'domcontentloaded' });
  await page.locator('.App h1').waitFor();
}
async function canonical(page, expected) {
  await page.waitForFunction(url => document.querySelector('link[rel="canonical"]')?.href === url, expected);
  assert.equal(await page.locator('link[rel="canonical"]').count(), 1);
}
async function noOverflow(page, label) {
  const dimensions = await page.evaluate(() => ({ viewport: innerWidth, width: document.documentElement.scrollWidth }));
  assert.ok(dimensions.width <= dimensions.viewport, `${label}: ${JSON.stringify(dimensions)}`);
}
async function schemas(page) {
  return page.locator('script[type="application/ld+json"]').evaluateAll(tags => tags.map(tag => JSON.parse(tag.textContent)));
}
async function next(page) { await page.getByRole('button', { name: 'Continue', exact: true }).click(); }
async function assertClean(state) {
  assert.deepEqual(state.forbidden, []);
  assert.deepEqual(state.errors, []);
}

test('both painting pages are responsive, truthful, indexable and route to preselected estimates', { ...skip, timeout: 120000 }, async () => {
  const browser = await makeBrowser();
  try {
    for (const width of [320, 390, 768, 1280]) {
      const state = await setup(browser, width);
      const { context, page } = state;
      try {
        for (const slug of slugs) {
          await goto(page, `/services/${slug}`);
          const { title, service, seo } = content[slug];
          await canonical(page, `${origin}/services/${slug}`);
          assert.match(await page.locator('h1').innerText(), new RegExp(title));
          assert.equal(await page.title(), seo.metaTitle);
          assert.equal(await page.locator('meta[name="description"]').getAttribute('content'), seo.metaDesc);
          assert.equal(await page.locator('meta[property="og:image"]').getAttribute('content'), origin + service.image);
          assert.equal(await page.locator('meta[property="og:image:alt"]').getAttribute('content'), service.imageAlt);
          const types = await schemas(page);
          assert.ok(types.some(schema => schema['@type'] === 'Service' && schema.serviceType === title));
          assert.ok(types.some(schema => schema['@type'] === 'FAQPage' && schema.mainEntity.length === seo.faqs.length));
          assert.equal(types.filter(schema => schema['@type'] === 'BreadcrumbList').length, 1);
          const hero = page.locator('section').filter({ has: page.locator('h1') }).first();
          assert.equal(await hero.locator('img').getAttribute('src'), service.image);
          assert.equal(await hero.locator('img').getAttribute('alt'), service.imageAlt);
          const ownProjects = slug === 'interior-painting' ? projects : exteriorProjects;
          const photoSection = page.locator(`#${slug}-photos`);
          assert.equal(await photoSection.locator('img').count(), ownProjects.length);
          const paths = await photoSection.locator('img').evaluateAll(images => images.map(image => image.getAttribute('src')));
          assert.deepEqual(paths, ownProjects.map(project => project.image));
          assert.match(await photoSection.innerText(), new RegExp(`completed ${slug.split('-')[0]} painting work`, 'i'));
          const otherSlug = slug === 'interior-painting' ? 'exterior-painting' : 'interior-painting';
          assert.equal(await page.locator(`#${otherSlug}-photos`).count(), 0);
          assert.doesNotMatch(await hero.innerText(), /Illustration, not a project photo/i);
          for (const image of await photoSection.locator('img').all()) {
            await image.scrollIntoViewIfNeeded();
            await image.evaluate(element => element.decode());
            assert.equal(await image.evaluate(element => element.naturalWidth), 1320);
          }
          if (slug === 'exterior-painting') {
            const aspect = await hero.locator('img').evaluate(img => ({ rendered: img.clientWidth / img.clientHeight, original: img.naturalWidth / img.naturalHeight }));
            assert.ok(Math.abs(aspect.rendered - aspect.original) < 0.03, 'Exterior hero shows the full photo without cropping');
          }
          assert.match(await page.locator('body').innerText(), /free estimate/i);
          assert.doesNotMatch(await page.locator('body').innerText(), /\$\s*\d|\b\d+\s*%\s*(?:off|savings)/i);
          await noOverflow(page, `${slug} ${width}`);
          const quote = hero.locator(`a[href="/contact?service=${slug}"]`);
          assert.equal(await quote.count(), 1);
          await quote.click();
          assert.equal(await page.getByRole('button', { name: title, exact: true }).getAttribute('aria-pressed'), 'true');
          await noOverflow(page, `quote ${slug} ${width}`);
        }
        assert.deepEqual(state.calls, []);
        await assertClean(state);
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
});

test('the no-JavaScript snapshots expose correct content, metadata, images and quote links', skip, async () => {
  const browser = await makeBrowser();
  const state = await setup(browser, 390, false);
  const { context, page } = state;
  try {
    for (const slug of slugs) {
      await page.goto(`https://site.test/services/${slug}/`, { waitUntil: 'domcontentloaded' });
      const { title, service, seo } = content[slug];
      assert.match(await page.locator('h1').innerText(), new RegExp(title));
      assert.equal(await page.title(), seo.metaTitle);
      await canonical(page, `${origin}/services/${slug}`);
      assert.equal(await page.locator('meta[property="og:image"]').getAttribute('content'), origin + service.image);
      assert.ok(await page.locator(`a[href="/contact?service=${slug}"]`).count() >= 1);
      assert.equal((await schemas(page)).filter(schema => schema['@type'] === 'FAQPage').length, 1);
      const ownProjects = slug === 'interior-painting' ? projects : exteriorProjects;
      const otherProjects = slug === 'interior-painting' ? exteriorProjects : projects;
      for (const project of ownProjects) assert.ok(await page.locator(`img[src="${project.image}"]`).count() >= 1);
      for (const project of otherProjects) assert.equal(await page.locator(`img[src="${project.image}"]`).count(), 0);
      assert.doesNotMatch(await page.locator('body').innerText(), /Illustration, not a project photo/i);
      await noOverflow(page, `snapshot ${slug}`);
    }
    assert.deepEqual(state.calls, []);
    await assertClean(state);
  } finally { await context.close(); await browser.close(); }
});

test('painting is discoverable in navigation, services, gallery, pricing, areas, rental hub and blog', { ...skip, timeout: 120000 }, async () => {
  const browser = await makeBrowser();
  try {
    for (const width of [320, 1280]) {
      const state = await setup(browser, width);
      const { context, page } = state;
      try {
        await goto(page, '/');
        const feature = page.locator('section').filter({ hasText: 'A fresh look for your home or rental' });
        for (const slug of slugs) assert.equal(await feature.locator(`a[href="/services/${slug}"]`).count(), 1);
        assert.match(await feature.innerText(), /free estimate/i);
        if (width < 1280) {
          await page.getByRole('button', { name: 'Open menu' }).click();
          const menu = page.locator('header');
          for (const slug of slugs) assert.equal(await menu.locator(`a[href="/services/${slug}"]`).count(), 1);
          await menu.locator('a[href="/services/interior-painting"]').click();
          await page.waitForURL('**/services/interior-painting');
          await page.getByRole('heading', { name: /Interior Painting/i, level: 1 }).waitFor();
        } else {
          const nav = page.locator('header nav');
          await nav.locator('a[href="/services"]').focus();
          for (const slug of slugs) {
            const link = nav.locator(`a[href="/services/${slug}"]`);
            await link.scrollIntoViewIfNeeded();
            assert.equal(await link.isVisible(), true);
          }
          await page.keyboard.press('Escape');
          assert.equal(await nav.locator('a[href="/services/exterior-painting"]').count(), 0);
        }
        await goto(page, '/services');
        for (const slug of slugs) assert.ok(await page.locator(`a[href="/services/${slug}"]`).count() >= 1);
        const exteriorCard = page.locator('a[href="/services/exterior-painting"]').filter({ has: page.locator('img') }).first();
        assert.equal(await exteriorCard.locator('img').getAttribute('src'), content['exterior-painting'].service.image);
        assert.doesNotMatch(await exteriorCard.innerText(), /Illustration, not a project photo/i);
        await noOverflow(page, `services ${width}`);

        await goto(page, '/gallery');
        await page.getByRole('button', { name: 'Painting', exact: true }).click();
        assert.equal(await page.getByRole('button', { name: 'Painting', exact: true }).getAttribute('aria-pressed'), 'true');
        assert.equal(await page.locator('img[src^="/gallery/interior-painting-"]').count(), 6);
        assert.equal(await page.locator('img[src^="/gallery/exterior-painting-"]').count(), 3);
        assert.equal(await page.locator('img[src="/gallery/exterior-painting-illustration.jpg"]').count(), 0);
        for (const project of exteriorProjects) {
          const image = page.locator(`img[src="${project.image}"]`);
          assert.equal(await image.count(), 1);
          assert.equal(await image.getAttribute('alt'), project.imageAlt);
          await image.scrollIntoViewIfNeeded();
          await image.evaluate(element => element.decode());
          assert.equal(await image.evaluate(element => element.naturalWidth), 1320);
        }
        await noOverflow(page, `gallery ${width}`);

        await goto(page, '/pricing');
        for (const slug of slugs) assert.ok(await page.locator(`a[href="/contact?service=${slug}"]`).count() >= 1);
        await goto(page, '/service-areas/hutto');
        for (const slug of slugs) assert.ok(await page.locator(`a[href="/services/${slug}/hutto"]`).count() >= 1);
        const areaPhoto = page.locator('a[href="/services/exterior-painting/hutto"]').first();
        assert.equal(await areaPhoto.locator('img').getAttribute('src'), content['exterior-painting'].service.image);
        assert.doesNotMatch(await areaPhoto.innerText(), /Illustration, not a project photo/i);
        await goto(page, '/make-ready-turnovers');
        const rentalCallout = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Need painting at your rental?' }) }).last();
        for (const slug of slugs) assert.ok(await rentalCallout.locator(`a[href="/services/${slug}"]`).count() >= 1);
        await goto(page, '/blog/austin-rental-make-ready-checklist-landlords');
        for (const slug of slugs) assert.equal(await page.locator(`article a[href="/services/${slug}"]`).count(), 1);
        await goto(page, '/faq');
        assert.ok(await page.getByRole('heading', { name: 'Painting', exact: true }).count() >= 1);
        assert.ok(await page.getByText('How much does interior painting cost?', { exact: true }).count() >= 1);
        assert.ok(await page.getByText('How much does exterior painting cost?', { exact: true }).count() >= 1);
        await noOverflow(page, `FAQ ${width}`);
        assert.deepEqual(state.calls, []);
        await assertClean(state);
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
});

test('painting quote modes retain service, city and project details in locally mocked payloads', { ...skip, timeout: 120000 }, async () => {
  const browser = await makeBrowser();
  try {
    {
      const state = await setup(browser, 320);
      const { context, page, calls } = state;
      try {
        await goto(page, '/services/interior-painting');
        await page.locator('section').filter({ has: page.locator('h1') }).locator('a[href="/contact?service=interior-painting"]').click();
        assert.equal(await page.getByRole('button', { name: 'Interior Painting', exact: true }).getAttribute('aria-pressed'), 'true');
        await next(page);
        for (const city of ['Manor TX', 'Jarrell TX']) assert.equal(await page.getByRole('button', { name: city, exact: true }).count(), 1);
        await page.getByRole('button', { name: 'Other nearby city' }).click();
        assert.equal(await page.getByRole('button', { name: 'Continue', exact: true }).isDisabled(), true);
        await page.getByLabel('Your city *').fill('Fictional Nearby City');
        await next(page);
        await page.getByRole('button', { name: 'Apartment / Multi-Unit', exact: true }).click();
        await page.getByLabel(/Property address or name/).fill('123 Fictional Avenue');
        await page.getByLabel(/Desired completion date/).fill('2027-02-15');
        await next(page);
        await page.getByLabel('Full name *').fill('Fictional Painter Test');
        await page.getByLabel('Email *').fill('test@example.invalid');
        await page.getByLabel('Phone *').fill('512-555-0100');
        await page.getByLabel(/What work is needed/).fill('Fictional interior walls.');
        await noOverflow(page, 'painting request');
        await page.getByRole('button', { name: 'Send Request' }).click();
        await page.getByRole('heading', { name: 'Thanks, Fictional!' }).waitFor();
        assert.equal(calls.length, 1);
        assert.equal(calls[0].body.service, 'Interior Painting');
        assert.equal(calls[0].body.city, 'Fictional Nearby City');
        assert.equal(calls[0].body.propertyType, 'Apartment / Multi-Unit');
        assert.equal(calls[0].body.propertyAddress, '123 Fictional Avenue');
        assert.equal(calls[0].body.desiredDate, '2027-02-15');
        assert.equal(calls[0].body.message, 'Fictional interior walls.');
        assert.ok(!('customerRole' in calls[0].body));
        assert.ok(!('units' in calls[0].body));
        await assertClean(state);
      } finally { await context.close(); }
    }
    {
      const state = await setup(browser, 390);
      const { context, page, calls } = state;
      try {
        await goto(page, '/services/exterior-painting/hutto');
        const hero = page.locator('section').filter({ has: page.locator('h1') });
        assert.equal(await hero.locator('img').getAttribute('src'), content['exterior-painting'].service.image);
        assert.doesNotMatch(await hero.innerText(), /Illustration, not a project photo/i);
        await hero.locator('a[href="/contact?service=exterior-painting&city=hutto"]').click();
        assert.equal(await page.getByRole('button', { name: 'Exterior Painting', exact: true }).getAttribute('aria-pressed'), 'true');
        await next(page);
        assert.equal(await page.getByRole('button', { name: 'Hutto TX', exact: true }).getAttribute('aria-pressed'), 'true');
        await page.getByRole('button', { name: 'Jarrell TX', exact: true }).click();
        await next(page);
        await page.getByRole('button', { name: 'Residential Home', exact: true }).click();
        await page.getByLabel(/Property address or name/).fill('456 Fictional Street');
        await page.getByLabel(/Desired completion date/).fill('2027-03-20');
        await page.getByRole('button', { name: 'Detailed Message' }).click();
        assert.equal(await page.locator('select[name="service"]').inputValue(), 'Exterior Painting');
        assert.equal(await page.locator('select[name="city"]').inputValue(), 'Jarrell TX');
        assert.equal(await page.locator('select[name="propertyType"]').inputValue(), 'Residential Home');
        assert.equal(await page.locator('input[name="propertyAddress"]').inputValue(), '456 Fictional Street');
        assert.equal(await page.locator('input[name="desiredDate"]').inputValue(), '2027-03-20');
        await page.locator('input[name="name"]').fill('Fictional Owner');
        await page.locator('input[name="email"]').fill('owner@example.invalid');
        await page.locator('textarea[name="message"]').fill('Fictional exterior trim.');
        await page.getByRole('button', { name: 'Send Request' }).click();
        await page.getByText(/Your request was received/).waitFor();
        assert.equal(calls.length, 1);
        assert.equal(calls[0].body.service, 'Exterior Painting');
        assert.equal(calls[0].body.city, 'Jarrell TX');
        assert.equal(calls[0].body.propertyType, 'Residential Home');
        assert.equal(calls[0].body.propertyAddress, '456 Fictional Street');
        assert.equal(calls[0].body.desiredDate, '2027-03-20');
        assert.equal(calls[0].body.message, 'Fictional exterior trim.');
        assert.ok(!('customerRole' in calls[0].body));
        await assertClean(state);
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
});

test('switching from a painting request to a general service clears unsupported choices', skip, async () => {
  const browser = await makeBrowser();
  const state = await setup(browser, 390);
  const { context, page } = state;
  try {
    await goto(page, '/contact?service=exterior-painting&city=manor');
    assert.equal(await page.getByRole('button', { name: 'Exterior Painting', exact: true }).getAttribute('aria-pressed'), 'true');
    await next(page);
    assert.equal(await page.getByRole('button', { name: 'Manor TX', exact: true }).getAttribute('aria-pressed'), 'true');
    await next(page);
    await page.getByRole('button', { name: 'Apartment / Multi-Unit', exact: true }).click();
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await page.getByRole('button', { name: 'Lawn Mowing & Maintenance', exact: true }).click();
    await next(page);
    assert.equal(await page.getByRole('button', { name: 'Manor TX', exact: true }).count(), 0);
    assert.equal(await page.getByRole('button', { name: 'Continue', exact: true }).isDisabled(), true);
    await page.getByRole('button', { name: 'Austin TX', exact: true }).click();
    await next(page);
    assert.equal(await page.getByRole('button', { name: 'Apartment / Multi-Unit', exact: true }).count(), 0);
    assert.equal(await page.getByRole('button', { name: 'Continue', exact: true }).isDisabled(), true);
    assert.deepEqual(state.calls, []);
    await assertClean(state);
  } finally { await context.close(); await browser.close(); }
});
