import { test } from 'node:test';
import assert from 'node:assert/strict';
import { openPage } from './helpers.mjs';
import { readFile } from 'node:fs/promises';
import { buildWhatsAppUrl } from '../js/contact.js';

test('a first visit is Arabic and stores no language until the button is pressed', async () => {
  // 'trova-lang' is also the program's key, and both are served from one address
  for (const path of ['', 'hospital', 'privacy', 'register']) {
    const { page, close } = await openPage({ path, lang: null });
    try {
      assert.equal(await page.getAttribute('html', 'dir'), 'rtl', path);
      assert.equal(await page.evaluate(() => localStorage.getItem('trova-lang')), null, path);
      await page.click('#lang');
      assert.equal(await page.evaluate(() => localStorage.getItem('trova-lang')), 'en', path);
    } finally { await close(); }
  }
});

test('the English page is LTR, with the six lines of business', async () => {
  const { page, errors, requests, close } = await openPage();
  try {
    assert.equal(await page.getAttribute('html', 'lang'), 'en');
    assert.equal(await page.getAttribute('html', 'dir'), 'ltr');
    assert.deepEqual(await page.$$eval('#cards h3', (h) => h.map((x) => x.textContent.trim())), ['Shop or wholesale', 'Restaurant or café', 'Contracting', 'Factory or workshop', 'Maintenance', 'Online store']);
    assert.match(await page.getAttribute('.whatsapp-fab', 'href'), /^https:\/\/wa\.me\/201559287757\?text=/);
    assert.deepEqual(errors, []);
    assert.ok(requests.every((u) => u.startsWith('http://127.0.0.1') || u.startsWith('data:')), 'no external requests');
  } finally { await close(); }
});

test('light journey: an opening, one chapter per part of the program and a finale, in both languages', async () => {
  const { page, errors, close } = await openPage();
  try {
    assert.equal(await page.locator('#j-chapters .j-ch').count(), 7);
    assert.equal(await page.locator('#j-rail button').count(), 7);
    assert.equal(await page.locator('canvas.j-gl').count(), 1);
    assert.equal((await page.getAttribute('#j-h1', 'aria-label')), 'Your whole company in one program.');
    assert.equal(await page.locator('#j-h1 em').textContent(), 'one');
    assert.deepEqual(await page.$$eval('#j-chapters section h2', (h) => h.map((x) => x.textContent.trim())), ['Sales and cashier', 'Purchasing and stock', 'Money and accounts', 'Employees and control', 'Your line of business']);
    await page.click('#lang');
    assert.equal(await page.getAttribute('#j-h1', 'aria-label'), 'شركتك كلها في برنامج واحد.');
    assert.ok((await page.textContent('#j-rail')).includes('المخزون'));
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('light journey: scrolling brings each part forward and lights its place on the rail', async () => {
  const { page, errors, close } = await openPage();
  try {
    const go = (k) => page.evaluate((k) => { const j = document.getElementById('journey'); scrollTo(0, j.offsetTop + (j.offsetHeight - innerHeight) * k / 6); }, k);
    await go(3);
    await page.waitForFunction(() => document.querySelector('#j-rail button[data-k="3"]').hasAttribute('aria-current'), null, { timeout: 8000 });
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.j-ch[data-k="3"]')).visibility === 'visible', null, { timeout: 8000 });
    assert.equal(await page.$eval('.j-ch[data-k="1"]', (e) => getComputedStyle(e).visibility), 'hidden');
    assert.equal(await page.locator('.j-ch[data-k="3"] a[href="#products"]').count(), 1, 'each chapter sends the visitor to choose a business');
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('light journey: the rail jumps straight to a chapter', async () => {
  const { page, close } = await openPage({ reducedMotion: 'reduce' });
  try {
    await page.evaluate(() => document.querySelector('#j-rail button[data-k="5"]').click());
    await page.waitForFunction(() => document.querySelector('#j-rail button[data-k="5"]').hasAttribute('aria-current'), null, { timeout: 5000 });
    assert.equal(await page.$eval('.j-ch[data-k="5"]', (e) => getComputedStyle(e).visibility), 'visible');
    assert.equal(await page.locator('.j-ch[data-k="5"] a[href="erp"]').count(), 1, 'the last part links to the full feature page');
  } finally { await close(); }
});

test('language switch turns the page Arabic and RTL', async () => {
  const { page, errors, close } = await openPage();
  try {
    await page.click('#lang');
    assert.equal(await page.getAttribute('html', 'dir'), 'rtl');
    assert.equal(await page.textContent('#products-h'), 'اختار نشاطك، واعرف بيقدّم لك إيه');
    assert.equal(await page.textContent('#lang'), 'EN');
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('home stays short: lines of business are cards that link to the feature page, and no 3D', async () => {
  const { page, errors, close } = await openPage({ args: ['--disable-webgl', '--disable-3d-apis'] });
  try {
    assert.equal(await page.locator('canvas:not(.j-gl)').count(), 0, 'only the light journey draws on a canvas');
    assert.equal(await page.locator('section.product').count(), 0, 'the long product sections live on the product pages now');
    assert.equal(await page.locator('.overview').count(), 0);
    assert.deepEqual(await page.$$eval('#cards .product-card a', (as) => as.map((a) => a.getAttribute('href'))), ['shop', 'restaurant', 'contracting', 'factory', 'maintenance', 'online'].map((a) => `register?activity=${a}`));
    assert.ok(!(await page.textContent('body')).includes('undefined'));
    assert.equal(await page.getAttribute('#j-h1', 'aria-label'), 'Your whole company in one program.');
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('each product page keeps the full explanation: photo stage, highlights and every module, in both languages', async () => {
  const { page, errors, close } = await openPage({ path: 'water' });
  try {
    assert.equal(await page.locator('.p-high .stage .frame img').count(), 1);
    assert.equal(await page.textContent('.p-high .live'), 'Live · cartridges due this week');
    assert.ok(await page.locator('.p-high .shot svg').count() >= 1, 'the screen mockup is drawn');
    assert.ok((await page.textContent('#modules')).includes('Contracts & installments'));
    await page.click('#lang');
    assert.ok((await page.textContent('#modules')).includes('العقود والأقساط'));
    assert.ok(!(await page.textContent('body')).includes('undefined'));
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('reduced motion: content and final numbers visible immediately', async () => {
  const { page, close } = await openPage({ reducedMotion: 'reduce' });
  try {
    await page.waitForTimeout(500);
    assert.deepEqual(await page.$$eval('[data-count]', (e) => e.map((x) => x.textContent)), ['6', '2', '14', '2']);
    assert.ok(await page.$$eval('.reveal', (e) => e.every((x) => getComputedStyle(x).opacity === '1')));
  } finally { await close(); }
});

for (const width of [360, 768, 1440]) {
  test(`no horizontal overflow at ${width}px`, async () => {
    const { page, close } = await openPage({ viewport: { width, height: 800 } });
    try {
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    } finally { await close(); }
  });
}

test('contact form: empty name shows an error, valid form builds a WhatsApp link', async () => {
  const { page, close } = await openPage();
  try {
    await page.click('#contact-form button[type=submit]');
    assert.equal(await page.isVisible('#f-err'), true);
    await page.fill('#f-name', 'Ahmed');
    await page.selectOption('#f-product', 'restaurant');
    await page.evaluate(() => { window.open = () => null; });
    await page.click('#contact-form button[type=submit]');
    assert.equal(await page.isVisible('#f-ready'), false); // nothing goes out before the consent box is ticked
    assert.ok((await page.textContent('#f-err')).includes('tick the box'));
    await page.check('#f-consent');
    await page.click('#contact-form button[type=submit]');
    const href = await page.getAttribute('#f-ready', 'href');
    assert.ok(href.includes(encodeURIComponent('Restaurant or café')));
  } finally { await close(); }
});

test('sign-up happens on this site: a quiet log-in link, and the form posts to the program', async () => {
  const { page, errors, close } = await openPage();
  try {
    assert.equal(await page.locator('.nav nav a[href="/login"]').count(), 1);
    assert.equal(await page.locator('.nav .btn[href*="login"]').count(), 0);
    assert.equal(await page.getAttribute('.nav .btn', 'href'), '#products');
    assert.equal(await page.locator('#cards a[href="register?activity=restaurant"]').count(), 1);
  } finally { await close(); }
  const reg = await openPage({ path: 'register?activity=restaurant' });
  assert.equal(await reg.page.locator('#r-google-link').getAttribute('href'), '/v1/auth/google/start?locale=en');
  assert.equal(await reg.page.textContent('#r-activity'), 'Restaurant or café');
  assert.equal(await reg.page.evaluate(() => localStorage.getItem('trova-activity')), 'restaurant');
  try {
    const sent = [];
    await reg.page.route('**/v1/auth/register', (route) => { sent.push(route.request().postDataJSON()); return route.fulfill({ status: 202, contentType: 'application/json', body: '{"status":"check_email"}' }); });
    await reg.page.fill('#r-email', 'a@example.com');
    await reg.page.fill('#r-password', 'short');
    await reg.page.click('#r-submit');
    assert.ok((await reg.page.textContent('#r-err')).includes('10'));
    await reg.page.fill('#r-password', 'a long passphrase');
    await reg.page.click('#r-submit');
    assert.equal(sent.length, 0, 'nothing is sent before consent');
    await reg.page.check('#r-consent');
    await reg.page.click('#r-submit');
    await reg.page.waitForSelector('#r-done:not([hidden])');
    assert.deepEqual(sent, [{ email: 'a@example.com', password: 'a long passphrase', locale: 'en' }]);
    assert.deepEqual(reg.errors, []);
  } finally { await reg.close(); }
  assert.deepEqual(errors, []);
});

test('buildWhatsAppUrl strips non-digits and encodes Arabic', () => {
  const url = buildWhatsAppUrl('+20 155 928 7757', { name: 'أحمد', product: 'hospital' }, 'ar');
  assert.ok(url.startsWith('https://wa.me/201559287757?text='));
  assert.ok(url.includes(encodeURIComponent('أحمد')));
});

test('showreel video plays when visible and the button pauses it', async () => {
  const { page, errors, close } = await openPage();
  try {
    await page.evaluate(() => document.getElementById('reel').scrollIntoView({ behavior: 'instant' }));
    await page.waitForFunction(() => !document.getElementById('reel-video').paused, null, { timeout: 5000 });
    await page.click('#reel-btn');
    assert.equal(await page.evaluate(() => document.getElementById('reel-video').paused), true);
    await page.waitForFunction(() => document.getElementById('reel-btn').getAttribute('aria-label') === 'Play video', null, { timeout: 3000 });
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('reduced motion: showreel does not autoplay', async () => {
  const { page, close } = await openPage({ reducedMotion: 'reduce' });
  try {
    await page.evaluate(() => document.getElementById('reel').scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(800);
    assert.equal(await page.evaluate(() => document.getElementById('reel-video').paused), true);
  } finally { await close(); }
});

for (const [slug, id, name, item, itemAr] of [
  ['hospital', 'hospital', 'Trova Hospital', 'Blood bank', 'بنك الدم'],
  ['training', 'training', 'Trova Training Center', 'Search by ID', 'بحث بالرقم القومي'],
  ['erp', 'erp', 'Trova ERP', 'progress claims', 'ومستخلصات'],
  ['water', 'water', 'Trova Water', '5-stage and 7-stage filter models', 'موديلات فلاتر 5 مراحل و7 مراحل'],
  ['iptv', 'iptv', 'Trova IPTV', 'M3U playlists', 'قوائم M3U'],
]) {
  test(`product page /${slug}: full modules in both languages, form preselects the product`, async () => {
    const { page, errors, close } = await openPage({ path: slug });
    try {
      assert.equal(await page.getAttribute('body', 'data-product'), id);
      assert.ok((await page.textContent('h1')).includes(name));
      assert.ok((await page.textContent('#modules')).includes(item));
      assert.equal(await page.inputValue('#f-product'), id === 'erp' ? 'shop' : id);
      assert.equal(await page.locator('.cards.others .product-card').count(), id === 'erp' ? 0 : 4);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
      await page.click('#lang');
      assert.equal(await page.getAttribute('html', 'dir'), 'rtl');
      assert.ok((await page.textContent('#modules')).includes(itemAr));
      assert.ok(!(await page.textContent('body')).includes('undefined'));
      assert.deepEqual(errors, []);
    } finally { await close(); }
  });
}

test('the home page is about the program only; the other products keep their pages', async () => {
  const { page, close } = await openPage();
  try {
    for (const slug of ['hospital', 'training', 'water', 'iptv']) assert.equal(await page.locator(`a[href="${slug}"]`).count(), 0, slug);
  } finally { await close(); }
});

test('IPTV offers a free APK download on its own page', async () => {
  for (const path of ['/iptv']) {
    const { page, close } = await openPage({ path: path.slice(1) });
    try {
      const href = await page.locator('a[href$=".apk"]').first().getAttribute('href');
      assert.match(href, /trova-iptv\/releases\/latest\/download\/.+\.apk$/);
    } finally { await close(); }
  }
});

test('ERP offers a way from its own page to choosing a business', async () => {
  for (const path of ['/erp']) {
    const { page, close } = await openPage({ path: path.slice(1) });
    try {
      const href = await page.locator('#j-chapters a[href="./#products"]').first().getAttribute('href');
      assert.equal(href, './#products');
    } finally { await close(); }
  }
});

test('product page light journey: mark, overview, one chapter per area and a finale, in both languages', async () => {
  const { page, errors, close } = await openPage({ path: 'hospital' });
  try {
    assert.equal(await page.locator('#journey .j-ch').count(), 7);
    assert.equal(await page.locator('#j-rail button').count(), 7);
    assert.equal(await page.getAttribute('#pj-fin', 'aria-label'), 'One hospital. One screen.');
    assert.equal((await page.textContent('[data-area="1"]')).trim(), 'Area 2 of 4');
    await page.click('#lang');
    assert.equal(await page.getAttribute('#pj-fin', 'aria-label'), 'مستشفى واحد. شاشة واحدة.');
    assert.equal((await page.textContent('[data-area="1"]')).trim(), 'مجال 2 من 4');
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('privacy and terms pages load in both languages and are linked from the footer', async () => {
  for (const key of ['privacy', 'terms']) {
    const { page, errors, close } = await openPage({ path: key });
    try {
      assert.ok((await page.textContent('#legal h1')).length > 3);
      assert.ok(await page.locator(`footer a[href="${key}"]`).count() >= 1);
      await page.click('#lang');
      assert.equal(await page.getAttribute('html', 'dir'), 'rtl');
      assert.ok(['سياسة الخصوصية', 'شروط الاستخدام'].includes((await page.textContent('#legal h1')).trim()));
      assert.deepEqual(errors, []);
    } finally { await close(); }
  }
});

test('the old "Nabd / نبض / Pulse" wording appears nowhere, in either language', async () => {
  for (const path of ['', 'training']) {
    const { page, close } = await openPage({ path });
    try {
      for (let i = 0; i < 2; i++) {
        const html = await page.content();
        assert.ok(!/نبض|nabd|pulse/i.test(html), `found the old wording on /${path}`);
        await page.click('#lang');
      }
    } finally { await close(); }
  }
});

test('the old address sends every page to the program, and only that host', async () => {
  const { redirects } = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.deepEqual(redirects, [{ source: '/(.*)', has: [{ type: 'host', value: 'trova-org.vercel.app' }], destination: 'https://trova-mt-web.vercel.app/$1', permanent: false }]);
});
