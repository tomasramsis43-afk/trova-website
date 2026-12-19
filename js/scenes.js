import { HERO } from './content.js';

// Two scenes: product cards open as a portal in the product's colour, and the numbers count up and draw rings once they come on screen.
export function initScenes(doc, win, { reduced }) {
  // 1. portal from a product card
  let wipe = null;
  doc.addEventListener('click', (e) => {
    const a = e.target.closest('.product-card a');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduced) return;
    const h = HERO.find((x) => x.id === a.closest('.product-card').dataset.pid);
    e.preventDefault();
    const r = a.getBoundingClientRect();
    wipe = doc.createElement('div');
    wipe.className = 'hero-wipe';
    wipe.style.cssText = `--wx:${r.left + r.width / 2}px;--wy:${r.top + r.height / 2}px;background:${h ? h.c1 : '#8DB9F0'}`;
    doc.body.appendChild(wipe);
    wipe.getBoundingClientRect();
    wipe.classList.add('on');
    win.setTimeout(() => { win.location.href = a.href; }, 650);
  });
  win.addEventListener('pageshow', (e) => { if (e.persisted && wipe) { wipe.remove(); wipe = null; } });

  // 2. stats: the ring and the number are both driven by scroll
  const stats = [...doc.querySelectorAll('#stats .stat')];
  if (!stats.length) return;
  const C = 2 * Math.PI * 46;
  const NS = 'http://www.w3.org/2000/svg';
  stats.forEach((s) => {
    const svg = doc.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('class', 'ring'); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = '<circle cx="50" cy="50" r="46" class="ring-bg"/><circle cx="50" cy="50" r="46" class="ring-fg" transform="rotate(-90 50 50)"/>';
    s.prepend(svg);
    s.fg = svg.querySelector('.ring-fg');
    s.num = s.querySelector('[data-count]');
    s.fg.style.strokeDasharray = `${C}`;
  });
  const paint = (s, p) => {
    s.fg.style.strokeDashoffset = String(C * (1 - p));
    if (s.num) s.num.textContent = Math.round(Number(s.num.dataset.count) * p) + (s.num.dataset.suffix || '');
  };
  // Once a number comes on screen it counts up to its real value by itself, so a visitor who stops scrolling
  // never sees a half-way figure such as "20/7".
  const run = (s, i) => {
    s.started = true;
    const t0 = win.performance.now() + i * 120;
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / 1400));
      paint(s, p * p * (3 - 2 * p));
      if (p < 1) win.requestAnimationFrame(step);
    };
    win.requestAnimationFrame(step);
  };
  const update = () => {
    const vh = win.innerHeight;
    stats.forEach((s, i) => {
      if (s.started) return;
      if (reduced) { s.started = true; paint(s, 1); return; }
      const r = s.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > 0) run(s, i); else paint(s, 0);
    });
  };
  let q = 0;
  const on = () => { if (!q) q = win.requestAnimationFrame(() => { q = 0; update(); }); };
  win.addEventListener('scroll', on, { passive: true });
  win.addEventListener('resize', on);
  update();
}
