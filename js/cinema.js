// Cinematic home page, after the light journey (js/journey.js): a
// word-by-word manifesto, and a custom cursor on fine pointers. Everything here is progressive: without GSAP or with
// reduced motion the page is still complete and readable.
import { MANIFESTO } from './content.js';

export function initCinema(doc, win, { reduced }) {
  let lang = doc.documentElement.lang || 'en';

  // ---- manifesto ------------------------------------------------------------------------------------------
  const man = doc.getElementById('manifesto-text');
  const setManifesto = () => {
    man.innerHTML = MANIFESTO[lang].split(' ').map((w) => `<span>${w}</span>`).join(' ');
  };

  // ---- product rail ------------------------------------------------------------------------------------------

  function setLang(l) {
    lang = l;
    setManifesto();
  }

  setLang(lang);

  // ---- GSAP: rail, manifesto --------------------------------------------------------------------------
  const gsap = win.gsap, ST = win.ScrollTrigger;
  if (reduced || !gsap || !ST) {
    man.querySelectorAll('span').forEach((s) => { s.style.color = '#F4F3FF'; });
    return { setLang, refresh: () => {} };
  }
  gsap.registerPlugin(ST);


  // manifesto words light up as the visitor scrolls
  gsap.to('#manifesto-text span', { color: '#F4F3FF', stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '#manifesto', start: 'top 75%', end: 'center 45%', scrub: true } });

  // custom cursor
  if (win.matchMedia('(pointer: fine)').matches) {
    doc.body.classList.add('cin-cursor');
    const dot = doc.createElement('div'); dot.className = 'cur-dot';
    const ring = doc.createElement('div'); ring.className = 'cur-ring';
    doc.body.append(dot, ring);
    let mx = win.innerWidth / 2, my = win.innerHeight / 2, rx = mx, ry = my;
    win.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate3d(${mx}px,${my}px,0)`; }, { passive: true });
    gsap.ticker.add(() => { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`; });
    doc.querySelectorAll('a,button,.product-card').forEach((el) => {
      el.addEventListener('pointerenter', () => ring.classList.add('big'));
      el.addEventListener('pointerleave', () => ring.classList.remove('big'));
    });
    // magnetic primary buttons
    doc.querySelectorAll('.cin .btn:not(.ghost)').forEach((b) => {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 }); });
      b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,.4)' }));
    });
  }

  return { setLang, refresh: () => ST.refresh() };
}
