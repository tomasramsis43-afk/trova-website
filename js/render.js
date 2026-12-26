import { mockupSVG, iconSVG } from './mockups.js';
import { UI, PRODUCTS, AREAS, ACTIVITIES, SCREENS, STATS, WHY, STEPS, FAQ } from './content.js';
import { DETAILS } from './details.js';


// Resolve a data-t path like "p.erp.features.2" or "w.1.0" to text for a language.
export function lookup(path, lang) {
  const [kind, a, b, c] = path.split('.');
  if (kind === 'ui') return UI[lang][a];
  if (kind === 'p') {
    const v = PRODUCTS.find((p) => p.id === a)[lang][b];
    return c === undefined ? v : v[c];
  }
  if (kind === 'a') { const v = AREAS.find((x) => x.id === a)[lang][b]; return c === undefined ? v : v[c]; }
  if (kind === 'ac') { const v = ACTIVITIES.find((x) => x.id === a)[lang][b]; return c === undefined ? v : v[c]; }
  if (kind === 'sc') return SCREENS.find((x) => x.id === a)[lang][b];
  if (kind === 's') return STATS[a][lang];
  if (kind === 'w') return WHY[a][lang][b];
  if (kind === 'st') return STEPS[a][lang][b];
  if (kind === 'q') return FAQ[a][lang][b];
  if (kind === 'd') return path.split('.').slice(2).reduce((v, k) => v[k], DETAILS[a][lang]);
  return '';
}



// Builds the structure once; all text is filled by applyLang so switching language never rebuilds the page.
export function renderStructure(doc) {
  doc.getElementById('cards').innerHTML = ACTIVITIES.map((a) => `
    <div class="product-card reveal" data-pid="${a.tone}">
      <a href="register?activity=${a.id}">
        <span class="shine"></span>
        <span class="ic">${iconSVG(a.id)}</span>
        <h3 data-t="ac.${a.id}.name"></h3>
        <p data-t="ac.${a.id}.tagline"></p>
        <ul class="sections">${a.en.sections.map((_, i) => `<li data-t="ac.${a.id}.sections.${i}"></li>`).join('')}</ul>
        <span class="go"><span data-i18n="startActivity"></span> <span class="arr" aria-hidden="true">→</span></span>
      </a>
    </div>`).join('');

  doc.getElementById('stats-list').innerHTML = STATS.map((s, i) => `
    <div class="stat reveal"><b><span data-count="${s.value}" data-suffix="${s.suffix}" dir="ltr">${s.value}${s.suffix}</span></b><span data-t="s.${i}"></span></div>`).join('');

  doc.getElementById('why-list').innerHTML = WHY.map((_, i) => `
    <article class="reveal"><i></i><h3 data-t="w.${i}.0"></h3><p data-t="w.${i}.1"></p></article>`).join('');

  // The program's own screens, each in a device frame beside what it answers.
  doc.getElementById('gallery').innerHTML = SCREENS.map((x) => `
    <article class="show reveal" data-pid="${x.tone}">
      <div class="show-txt"><h3 data-t="sc.${x.id}.name"></h3><p data-t="sc.${x.id}.tagline"></p></div>
      <div class="device${x.id === 'pos' ? ' wide' : ''}"><img src="${x.photo}" alt="" data-screen="${x.id}" width="${x.width}" height="${x.height}" loading="lazy" decoding="async"></div>
    </article>`).join('');
  doc.getElementById('steps-list').innerHTML = STEPS.map((_, i) => `
    <li class="reveal"><span class="sn">${i + 1}</span><h3 data-t="st.${i}.0"></h3><p data-t="st.${i}.1"></p></li>`).join('');
  doc.getElementById('faq-list').innerHTML = FAQ.map((_, i) => `
    <details class="reveal"${i === 0 ? ' open' : ''}><summary data-t="q.${i}.0"></summary><p data-t="q.${i}.1"></p></details>`).join('');
  doc.getElementById('foot-products').innerHTML = ACTIVITIES.map((a) => `<li><a href="register?activity=${a.id}" data-t="ac.${a.id}.name"></a></li>`).join('');
  doc.querySelectorAll('#year').forEach((el) => { el.textContent = new Date().getFullYear(); });
}

export function applyLang(doc, lang, CONFIG) {
  const root = doc.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const home = root.dataset.home !== undefined;
  doc.title = home ? UI[lang].homeTitle : UI[lang].title;
  doc.querySelectorAll('[data-bind]').forEach((el) => { el.textContent = CONFIG[el.dataset.bind]; });
  doc.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = UI[lang][el.dataset.i18n]; });
  doc.querySelectorAll('[data-i18n-label]').forEach((el) => el.setAttribute('aria-label', UI[lang][el.dataset.i18nLabel]));
  doc.querySelectorAll('[data-t]').forEach((el) => { el.textContent = lookup(el.dataset.t, lang); });
  doc.querySelectorAll('[data-alt]').forEach((el) => { el.alt = PRODUCTS.find((x) => x.id === el.dataset.alt).alt[lang]; });
  doc.querySelectorAll('[data-screen]').forEach((el) => { el.alt = SCREENS.find((x) => x.id === el.dataset.screen)[lang].name; });
  doc.querySelectorAll('[data-shot]').forEach((el) => {
    const p = PRODUCTS.find((x) => x.id === el.dataset.shot);
    el.innerHTML = mockupSVG(p, lang, UI[lang].shotPrefix);
  });

  const btn = doc.getElementById('lang');
  btn.textContent = UI[lang].langBtn;
  btn.setAttribute('aria-label', UI[lang].langLabel);

  const sel = doc.getElementById('f-product');
  if (!sel) return; // the legal pages have no contact form
  const cur = sel.value;
  const list = home ? ACTIVITIES : PRODUCTS;
  sel.innerHTML = list.map((p) => `<option value="${p.id}"></option>`).join('');
  [...sel.options].forEach((o, i) => { o.textContent = list[i][lang].name; });
  if (cur) sel.value = cur;
}
