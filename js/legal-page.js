// Entry point for privacy.html and terms.html.
import { CONFIG } from './config.js';
import { DEFAULT_LANG, LANGS } from './content.js';
import { applyLang } from './render.js';
import { updateContactLinks } from './contact.js';
import { LEGAL, renderLegal } from './legal.js';

const doc = document, win = window;
const page = doc.body.dataset.legal;
const stored = () => { try { return win.localStorage.getItem('trova-lang'); } catch { return null; } };
let lang = LANGS.includes(stored()) ? stored() : DEFAULT_LANG;

const setLang = (l) => {
  lang = l;
  applyLang(doc, lang, CONFIG);
  renderLegal(doc, page, lang);
  doc.title = `${LEGAL[page][lang].title} | ${CONFIG.brandName}`;
  updateContactLinks(doc, CONFIG, lang);
};
setLang(lang);
doc.getElementById('lang').addEventListener('click', () => { setLang(lang === 'en' ? 'ar' : 'en'); try { win.localStorage.setItem('trova-lang', lang); } catch { /* private mode */ } });
