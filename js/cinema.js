// Cinematic home page: a full-bleed hero that cycles through the products, a pinned horizontal rail of product
// cards, a word-by-word manifesto, and a custom cursor on fine pointers. Everything here is progressive: without
// GSAP or with reduced motion the page is still complete and readable.
import { PRODUCTS, HERO, UI, MANIFESTO } from './content.js';

const INTERVAL = 6500;
const mod = (v, n) => ((v % n) + n) % n;

export function initCinema(doc, win, { reduced }) {
  let lang = doc.documentElement.lang || 'en';
  const hero = doc.getElementById('hero');
  const bg = doc.getElementById('hero-bg');
  const hh = doc.getElementById('hero-h');
  const sub = doc.getElementById('hero-sub');
  const demo = doc.getElementById('hero-demo');
  const go = doc.getElementById('hero-go');
  const segsEl = doc.getElementById('hero-segs');
  const N = HERO.length;
  const items = HERO.map((h) => ({ ...h, p: PRODUCTS.find((x) => x.id === h.id) }));

  bg.innerHTML = items.map((it, i) => `<img src="${it.img}" alt="" width="1400" height="1400" decoding="async"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'}>`).join('');
  segsEl.innerHTML = items.map((_, i) => `<button class="seg" type="button" data-seg="${i}"><i></i></button>`).join('');
  const imgs = [...bg.querySelectorAll('img')];
  const segBtns = [...segsEl.querySelectorAll('.seg')];

  // ---- hero slideshow --------------------------------------------------------------------------------------
  let cur = 0, timer = 0, paused = false;
  const setWords = (text) => {
    hh.textContent = '';
    text.split(' ').forEach((w, j) => {
      const s = doc.createElement('span');
      s.className = 'w';
      s.textContent = w;
      s.style.setProperty('--i', j); // CSP forbids style="" in markup, so set the variable from script
      hh.append(s, ' ');
    });
    hh.classList.remove('in');
    void hh.offsetWidth; // restart the word transition
    win.requestAnimationFrame(() => hh.classList.add('in'));
  };
  const show = (i) => {
    cur = mod(i, N);
    const it = items[cur], t = it[lang];
    imgs.forEach((im, k) => im.classList.toggle('on', k === cur));
    hero.style.setProperty('--c1', it.c1);
    hero.style.setProperty('--c2', it.c2);
    setWords(t.h);
    sub.textContent = t.s;
    demo.textContent = UI[lang].demoFor;
    demo.dataset.pick = it.id;
    go.textContent = UI[lang].fullPage;
    go.href = it.p.slug;
    segBtns.forEach((b, k) => b.toggleAttribute('aria-current', k === cur));
    segBtns.forEach((b, k) => { b.setAttribute('aria-label', items[k].p[lang].name); });
  };
  const restart = () => {
    win.clearInterval(timer);
    segsEl.style.setProperty('--tick', INTERVAL + 'ms');
    if (reduced) return;
    timer = win.setInterval(() => { if (!paused && !doc.hidden) show(cur + 1); }, INTERVAL);
  };
  const step = (n) => { show(cur + n); restart(); };

  hero.querySelector('.hs-prev').addEventListener('click', () => step(-1));
  hero.querySelector('.hs-next').addEventListener('click', () => step(1));
  segsEl.addEventListener('click', (e) => { const b = e.target.closest('[data-seg]'); if (b) { show(Number(b.dataset.seg)); restart(); } });
  hero.addEventListener('pointerenter', () => { paused = true; });
  hero.addEventListener('pointerleave', () => { paused = false; });
  doc.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,textarea,select,[contenteditable]')) return;
    const r = hero.getBoundingClientRect();
    if (r.top > 0 || r.bottom < win.innerHeight * 0.5) return;
    const flip = doc.documentElement.dir === 'rtl' ? -1 : 1;
    step(e.key === 'ArrowRight' ? flip : -flip);
  });
  let sx = null;
  hero.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', (e) => {
    if (sx == null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
    sx = null;
  }, { passive: true });

  // ---- manifesto ------------------------------------------------------------------------------------------
  const man = doc.getElementById('manifesto-text');
  const setManifesto = () => {
    man.innerHTML = MANIFESTO[lang].split(' ').map((w) => `<span>${w}</span>`).join(' ');
  };

  // ---- product rail ------------------------------------------------------------------------------------------
  const cards = doc.getElementById('cards');

  function setLang(l) {
    lang = l;
    show(cur);
    setManifesto();
  }

  setLang(lang);
  restart();

  // ---- GSAP: intro, rail, manifesto --------------------------------------------------------------------------
  const gsap = win.gsap, ST = win.ScrollTrigger;
  if (reduced || !gsap || !ST) {
    man.querySelectorAll('span').forEach((s) => { s.style.color = '#F4F3FF'; });
    return { setLang, refresh: () => {} };
  }
  gsap.registerPlugin(ST);

  gsap.fromTo('.hero-kicker,.hero-sub,.hero-in .ctas,.hero-ctl', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: 0.3, stagger: 0.1 });
  gsap.fromTo('.hero-bg', { scale: 1.2 }, { scale: 1, duration: 3, ease: 'power2.out' });

  // pinned horizontal rail (desktop only; mobile keeps the vertical grid)
  const mm = gsap.matchMedia ? gsap.matchMedia() : null;
  const railOn = () => {
    cards.classList.add('rail-on');
    const sec = doc.getElementById('products');
    gsap.to(cards, {
      x: () => -(cards.scrollWidth - win.innerWidth + win.innerWidth * 0.08),
      ease: 'none',
      scrollTrigger: { trigger: sec, pin: true, start: 'top top', end: () => `+=${cards.scrollWidth - win.innerWidth + win.innerWidth * 0.08}`, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    return () => { cards.classList.remove('rail-on'); cards.style.transform = ''; };
  };
  if (mm) {
    mm.add('(min-width: 821px) and (pointer: fine)', () => railOn());
  } else if (win.innerWidth > 820) railOn();

  // manifesto words light up as the visitor scrolls
  gsap.to('#manifesto-text span', { color: '#F4F3FF', stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '#manifesto', start: 'top 60%', end: 'bottom 70%', scrub: true } });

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
