// Entry point for the product pages (hospital.html, training.html, erp.html, water.html, iptv.html).
import { CONFIG } from './config.js';
import { DEFAULT_LANG, LANGS, PRODUCTS } from './content.js';
import { applyLang } from './render.js';
import { initContact, updateContactLinks } from './contact.js';
import { initMotion } from './motion.js';
import { initProductJourney } from './product-journey.js';
import { initBackdrop } from './backdrop.js';

const doc = document, win = window;
const reduced = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
const p = PRODUCTS.find((x) => x.id === doc.body.dataset.product);

const stored = () => { try { return win.localStorage.getItem('trova-lang'); } catch { return null; } };
let lang = LANGS.includes(stored()) ? stored() : DEFAULT_LANG;

let journey = null;
const setLang = (l) => {
  lang = l;
  applyLang(doc, lang, CONFIG);
  journey?.setLang(lang);
  doc.title = `${p[lang].name} — ${p[lang].tagline} | ${CONFIG.brandName}`;
  updateContactLinks(doc, CONFIG, lang);
  win.ScrollTrigger?.refresh();
};

initBackdrop(doc, win, { reduced });
journey = initProductJourney(doc, win, { pid: p.id, reduced });
setLang(lang);
if (p.id !== 'erp') doc.getElementById('f-product').value = p.id;
initContact(doc, win, CONFIG, () => lang);
doc.getElementById('lang').addEventListener('click', () => { setLang(lang === 'en' ? 'ar' : 'en'); try { win.localStorage.setItem('trova-lang', lang); } catch { /* private mode */ } });


const startMotion = () => { doc.documentElement.classList.add('js'); initMotion(doc, win, { reduced }); };
if (doc.readyState === 'complete' || win.gsap) startMotion();
else win.addEventListener('load', startMotion, { once: true });
