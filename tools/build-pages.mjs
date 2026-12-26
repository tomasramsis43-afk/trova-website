// Generates one static page per product (hospital.html, training.html, erp.html, water.html, iptv.html).
// Text is pre-filled in English so the pages read well without JavaScript and for search engines;
// js/page.js switches the language exactly like the home page does.
// Run: node tools/build-pages.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRODUCTS, ACTIVITIES, UI, HERO } from '../js/content.js';
import { DETAILS } from '../js/details.js';
import { lookup } from '../js/render.js';
import { iconSVG } from '../js/mockups.js';
import { LEGAL } from '../js/legal.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
// Public address of the site, for link previews (Open Graph) and canonical links.
const SITE = 'https://trova-mt-web.vercel.app';
const L0 = 'ar'; // the language the pages are written in (DEFAULT_LANG)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cut = (from, to) => { const a = index.indexOf(from); const b = index.indexOf(to, a) + to.length; return index.slice(a, b); };

const T = (p) => `data-t="${p}">${esc(lookup(p, L0))}`;
const I = (k) => `data-i18n="${k}">${esc(UI[L0][k])}`;
const CHECK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3L15 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Shared parts. The ERP page and the legal pages take them from the home page; the other products keep the ones
// they were published with (tools/product-shell.html), since the home page now describes the program alone.
const other = fs.readFileSync(path.join(root, 'tools/product-shell.html'), 'utf8');
const cutFrom = (html, from, to) => { const a = html.indexOf(from); const b = html.indexOf(to, a) + to.length; return html.slice(a, b); };
function shellOf(html, footList) {
  const nav = cutFrom(html, '<header class="nav">', '</header>')
    .replace('<a class="brand" href="#journey">', '<a class="brand" href="./">')
    .replace(/href="#products"/g, 'href="./#products"')
    .replace(/href="#why" data-i18n="\w+">[^<]*/, `href="#overview" data-go="1" data-i18n="overviewNav">${UI[L0].overviewNav}`)
    .replace(/href="#contact" data-i18n="navContact">[^<]*/, `href="#modules" data-go="2" data-i18n="modulesNav">${UI[L0].modulesNav}`);
  const contact = cutFrom(html, '<section id="contact"', '</section>');
  const footer = cutFrom(html, '<footer class="foot">', '</footer>')
    .replace('<a class="brand" href="#journey">', '<a class="brand" href="./">')
    .replace(/href="#(why|steps|faq)"/g, 'href="./#$1"')
    .replace('<ul id="foot-products"></ul>', `<ul id="foot-products">${footList}</ul>`)
    .replace('<span id="year"></span>', `<span id="year">${new Date().getFullYear()}</span>`);
  return { nav, contact, footer };
}
const home = shellOf(index, ACTIVITIES.map((a) => `<li><a href="register?activity=${a.id}" data-t="ac.${a.id}.name">${esc(a[L0].name)}</a></li>`).join(''));
const old = shellOf(other, PRODUCTS.map((x) => `<li><a href="${x.slug}"><bdi ${T(`p.${x.id}.name`)}</bdi></a></li>`).join(''));
const footer = home.footer;
const fab = cut('<a class="whatsapp-fab"', '</a>');
const backdrop = cut('<div class="bgv"', '</div>');
const head = cut('<link rel="icon"', '<link rel="stylesheet" href="css/main.css">');

function page(p) {
  const erp = p.id === 'erp';
  const shell = erp ? home : old;
  const d = DETAILS[p.id][L0];
  const total = d.groups.reduce((n, g) => n + g.items.length, 0);
  const others = PRODUCTS.filter((x) => x.id !== p.id);
  const desc = `${p[L0].name}: ${p[L0].tagline}. ${p[L0].desc}`;

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl"${erp ? ' data-home' : ''}>
<head>
${head.replace(/<title>.*<\/title>/, `<title>${esc(p[L0].name)} — ${esc(p[L0].tagline)} | Trova org</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/<meta name="claude:search" content="[^"]*">\n/, '')
    .replace('<meta name="theme-color" content="#8DB9F0">', `<meta name="theme-color" content="${p.color.primary}">`)}
<link rel="stylesheet" href="css/journey.css">
<link rel="canonical" href="${SITE}/${p.slug}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Trova org">
<meta property="og:title" content="${esc(p[L0].name)} — ${esc(p[L0].tagline)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}/${p.slug}">
<meta property="og:image" content="${SITE}/brand/app-icon.png">
<meta name="twitter:card" content="summary">
</head>
<body class="ppage cin" data-product="${p.id}" data-pid="${p.id}">
${backdrop}
<div class="progress" aria-hidden="true"></div>

${shell.nav}

<main>
  <section class="journey pj" id="journey" aria-label="${esc(p[L0].name)}">
    <div class="j-stage" id="j-stage">
      <canvas class="j-gl" id="j-gl" aria-hidden="true"></canvas>
      <div class="j-vig" aria-hidden="true"></div>
      <div id="j-chapters">
        <div class="j-ch" data-k="0" id="top">
          <div class="j-ghost" aria-hidden="true" data-short="${p.id}"></div>
          <div class="j-in">
            <nav class="pj-crumbs" aria-label="Breadcrumb"><a href="./" ${I('home')}</a><span aria-hidden="true">/</span><a href="./#products" ${I('products')}</a></nav>
            <span class="j-kick" ${T(`p.${p.id}.kicker`)}</span>
            <h1 class="pj-h1"><bdi ${T(`p.${p.id}.name`)}</bdi></h1>
            <p class="j-tag" ${T(`p.${p.id}.tagline`)}</p>
            <p class="pj-desc" ${T(`p.${p.id}.desc`)}</p>
            <div class="j-row">${p[L0].platforms.map((_, i) => `<span class="j-chip"><bdi ${T(`p.${p.id}.platforms.${i}`)}</bdi></span>`).join('')}</div>
            <div class="j-acts">${p.download ? `<a class="j-btn dl" href="${p.download}" rel="noopener" download><span ${I('dlFree')}</span></a>` : ''}${p.trial ? `<a class="j-btn dl" href="${p.trial}" rel="noopener"><span ${I('trialFree')}</span></a>` : ''}<a class="j-btn${p.download || p.trial ? ' ghost' : ''}" href="#contact" ${I('demoFor')}</a><a class="j-btn ghost" href="#modules" data-go="1"><span ${I('modulesH')}</span></a></div>
          </div>
          <div class="j-hint" aria-hidden="true"><span id="pj-hint"></span><i></i></div>
        </div>
        <div class="j-ch pj-ov" data-k="1" id="overview">
          <div class="j-in">
            <span class="j-kick" ${I('ovKicker')}</span>
            <p class="pj-intro" ${T(`d.${p.id}.intro`)}</p>
            <div class="pj-stats">
              <div><b>${total}</b><span ${I('ovModules')}</span></div>
              <div><b>${d.groups.length}</b><span ${I('statGroups')}</span></div>
              <div><b>${p[L0].platforms.length}</b><span ${I('statPlatforms')}</span></div>
            </div>
          </div>
        </div>
        <div class="pj-areas" id="modules">${d.groups.map((g, i) => `
          <section class="j-ch" data-k="${i + 2}" aria-labelledby="pj-g${i}">
            <div class="j-ghost" aria-hidden="true">${g.items.length}</div>
            <div class="j-in"><span class="j-kick" data-area="${i}">Area ${i + 1} of ${d.groups.length}</span>
              <h2 id="pj-g${i}" ${T(`d.${p.id}.groups.${i}.t`)}</h2>
              <ul>${g.items.map((_, j) => `<li ${T(`d.${p.id}.groups.${i}.items.${j}`)}</li>`).join('')}</ul></div>
          </section>`).join('')}
        </div>
        <div class="j-ch center j-fin" data-k="${d.groups.length + 2}">
          <div class="j-in">
            <h2 id="pj-fin"></h2>
            <p class="j-lead" id="pj-fin-lead"></p>
            <div class="j-row pj-runs">${d.runs.map((_, i) => `<span class="j-chip" ${T(`d.${p.id}.runs.${i}`)}</span>`).join('')}</div>
            <div class="j-acts"><a class="j-btn" href="#contact"><span ${I('ctaTalk')}</span> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>
          </div>
        </div>
      </div>
      <ul class="j-rail" id="j-rail"></ul>
      <div class="j-grain" aria-hidden="true"></div>
    </div>
  </section>

  <section class="p-high" aria-labelledby="high-h">
    <div class="wrap">
      <h2 id="high-h" class="reveal" ${I('highlightsH')}</h2>
      <div class="stage reveal" data-device="${p.device}">
        <div class="frame"><img src="${p.stage}" alt="" loading="lazy" decoding="async"></div>
        <span class="live"><i aria-hidden="true"></i><span ${T(`p.${p.id}.live`)}</span></span>
        <div class="shot" data-shot="${p.id}"></div>
        <span class="obj" aria-hidden="true"><img src="${HERO.find((h) => h.id === p.id).img}" alt="" loading="lazy" decoding="async"></span>
      </div>
      <ul class="bento">${p[L0].features.map((_, i) => `<li class="reveal"><span class="n">${CHECK}</span><span ${T(`p.${p.id}.features.${i}`)}</span></li>`).join('')}</ul>
    </div>
  </section>

  ${erp ? '' : `  <section class="p-others" aria-labelledby="others-h">
    <div class="wrap">
      <h2 id="others-h" class="reveal" ${I('otherH')}</h2>
      <div class="cards others">${others.map((x) => `
        <div class="product-card reveal" data-pid="${x.id}">
          <a href="${x.slug}">
            <span class="shine"></span>
            <span class="ic">${iconSVG(x.id)}</span>
            <small ${T(`p.${x.id}.kicker`)}</small>
            <h3><bdi ${T(`p.${x.id}.name`)}</bdi></h3>
            <p ${T(`p.${x.id}.tagline`)}</p>
            <span class="go"><span ${I('discover')}</span> <span class="arr" aria-hidden="true">→</span></span>
          </a>
        </div>`).join('')}
      </div>
    </div>
  </section>`}

  ${shell.contact}
</main>

${shell.footer}

${fab}

<script src="vendor/gsap.min.js" defer></script>
<script src="vendor/ScrollTrigger.min.js" defer></script>
<script type="module" src="js/page.js"></script>
</body>
</html>
`;
}

// Legal pages (privacy.html, terms.html): the same nav, footer and backdrop, the text filled in English for
// search engines and readers without JavaScript; js/legal-page.js switches the language.
const navHome = cut('<header class="nav">', '</header>').replace('href="#journey"', 'href="./"').replace('href="#products" data-i18n="navStart"', 'href="./#products" data-i18n="navStart"').replace(/href="#(products|why|contact)"/g, 'href="./#$1"');
function legalPage(key) {
  const L = LEGAL[key][L0];
  const body = [`<h1>${esc(L.title)}</h1>`, `<p class="legal-date">${esc(L.updated)}</p>`, `<p class="legal-intro">${esc(L.intro)}</p>`,
    ...L.sections.flatMap((x) => [`<h2>${esc(x.h)}</h2>`, ...x.p.map((t) => `<p>${esc(t)}</p>`)])].join('\n      ');
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
${head.replace(/<title>.*<\/title>/, `<title>${esc(L.title)} | Trova org</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(L.intro)}">`)
    .replace(/<meta name="claude:search" content="[^"]*">\n/, '')}
<link rel="canonical" href="${SITE}/${key}">
</head>
<body class="cin legal-page" data-legal="${key}">
${backdrop}

${navHome}

<main>
  <div class="wrap">
    <p class="legal-note" ${I('legalNote')}</p>
    <article class="legal-doc" id="legal">
      ${body}
    </article>
  </div>
</main>

${footer}

${fab}

<script type="module" src="js/legal-page.js"></script>
</body>
</html>
`;
}
// Sign-up page: the account is created here, then the visitor signs in to the program.
const t = (k) => `data-i18n="${k}">${esc(UI[L0][k])}`;
function registerPage() {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
${head.replace(/<title>.*<\/title>/, `<title>${esc(UI[L0].regTitle)} | Trova org</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(UI[L0].regLead)}">`)
    .replace(/<meta name="claude:search" content="[^"]*">\n/, '')}
<link rel="canonical" href="${SITE}/register">
</head>
<body class="cin legal-page">
${backdrop}

${navHome}

<main>
  <div class="wrap signup">
    <h1 ${t('regTitle')}</h1>
    <p class="muted" ${t('regLead')}</p>
    <p class="picked" id="r-picked" hidden><span ${t('regPicked')}</span> <b id="r-activity"></b> · <a href="./#products" ${t('regChange')}</a></p>
    <div class="google" id="r-google">
      <a class="google-btn" id="r-google-link" href="/v1/auth/google/start"><svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg><span ${t('regGoogle')}</span></a>
      <small class="muted"><span ${t('regGoogleNote')}</span> <a href="terms" ${t('terms')}</a> · <a href="privacy" ${t('privacy')}</a></small>
      <p class="muted or" ${t('regOr')}</p>
    </div>
    <form class="form" id="r-form" method="post" novalidate>
      <label><span ${t('regEmail')}</span><input id="r-email" type="email" autocomplete="email" dir="ltr" required></label>
      <label><span ${t('regPassword')}</span><input id="r-password" type="password" autocomplete="new-password" dir="ltr" minlength="10" maxlength="200" required><small class="muted" ${t('regHint')}</small></label>
      <label class="consent"><input type="checkbox" id="r-consent"><span><span ${t('regConsent')}</span> <a href="terms" ${t('terms')}</a> · <a href="privacy" ${t('privacy')}</a></span></label>
      <p class="err" id="r-err" role="alert" hidden></p>
      <button class="btn" id="r-submit" type="submit" ${t('regSubmit')}</button>
    </form>
    <div class="form" id="r-done" role="status" hidden><h2 ${t('regDoneH')}</h2><p ${t('regDone')}</p></div>
    <p class="foot-line"><span ${t('regHave')}</span> <a href="/login" ${t('regSignIn')}</a></p>
  </div>
</main>

${footer}

<script type="module" src="js/register.js"></script>
</body>
</html>
`;
}
fs.writeFileSync(path.join(root, 'register.html'), registerPage());
console.log('wrote register.html');

for (const key of Object.keys(LEGAL)) {
  fs.writeFileSync(path.join(root, `${key}.html`), legalPage(key));
  console.log('wrote', `${key}.html`);
}

for (const p of PRODUCTS) {
  fs.writeFileSync(path.join(root, `${p.slug}.html`), page(p));
  console.log('wrote', `${p.slug}.html`);
}
