// Entry point for register.html. The account is created from this site; vercel.json forwards the one request to
// the program, so the page needs no other origin. Signing in happens in the program, after the email is confirmed.
import { CONFIG } from './config.js';
import { ACTIVITIES, DEFAULT_LANG, LANGS, UI } from './content.js';
import { applyLang } from './render.js';
import { updateContactLinks } from './contact.js';

const doc = document, win = window;
const $ = (id) => doc.getElementById(id);
const stored = () => { try { return win.localStorage.getItem('trova-lang'); } catch { return null; } };
let lang = LANGS.includes(stored()) ? stored() : DEFAULT_LANG;
let error = null;
const activity = ACTIVITIES.find((a) => a.id === new win.URLSearchParams(win.location.search).get('activity'));

const showError = (key) => {
  error = key;
  $('r-err').textContent = key ? UI[lang][key] : '';
  $('r-err').hidden = !key;
};
const setLang = (l) => {
  lang = l;
  applyLang(doc, lang, CONFIG);
  doc.title = `${UI[lang].regTitle} | ${CONFIG.brandName}`;
  showError(error);
  $('r-google-link').href = `/v1/auth/google/start${lang === 'en' ? '?locale=en' : ''}`;
  $('r-picked').hidden = !activity;
  $('r-activity').textContent = activity ? activity[lang].name : '';
  updateContactLinks(doc, CONFIG, lang);
};
setLang(lang);
// The program is at the same address, and reads this when the company is created.
if (activity) { try { win.localStorage.setItem('trova-activity', activity.id); } catch { /* private mode */ } }
$('lang').addEventListener('click', () => { setLang(lang === 'en' ? 'ar' : 'en'); try { win.localStorage.setItem('trova-lang', lang); } catch { /* private mode */ } });

$('r-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = $('r-email').value.trim();
  const password = $('r-password').value;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError('regBadEmail');
  if (password.length < 10) return showError('regShort');
  if (!$('r-consent').checked) return showError('consentErr');
  showError(null);
  $('r-submit').disabled = true;
  try {
    const res = await win.fetch('/v1/auth/register', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password, locale: lang }),
    });
    if (res.status === 202) {
      $('r-password').value = '';
      $('r-form').hidden = true;
      $('r-google').hidden = true;
      $('r-done').hidden = false;
    } else {
      showError(res.status === 429 ? 'regTooMany' : res.status === 400 ? 'regBadEmail' : 'regFail');
    }
  } catch {
    showError('regFail');
  } finally {
    $('r-submit').disabled = false;
  }
});
