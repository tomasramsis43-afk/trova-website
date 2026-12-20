// The home page opening: a film-style curtain, then a pinned stage where thousands of points of light fly apart
// and reform into a symbol for each product as the visitor scrolls (sphere, cross, cap, bars, drop, screen, the
// Trova petals). Plain WebGL, no library. Without WebGL the chapters still read as text over a dark stage.
// The CSP forbids style="" in markup, so every per-element value is set from script.
import { PRODUCTS, UI, JOURNEY } from './content.js';

const COL = { hospital: ['#8DB9F0', '#E6F2FB'], training: ['#F5B69E', '#FFE2D2'], erp: ['#8F98F0', '#D9DCFF'], water: ['#62C3DE', '#C9F1FB'], iptv: ['#A47CF5', '#F0B8FF'] };
const INTRO = ['#B9B6F2', '#8DB9F0'], FINALE = ['#F5B69E', '#B9B6F2'];
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

// "Software you can *see* working." -> spans, the starred word in <em>
function setWords(doc, el, text) {
  el.textContent = '';
  text.split(' ').forEach((w, i) => {
    const s = doc.createElement('span');
    s.className = 'j-w';
    s.style.setProperty('--i', i);
    const m = /^\*(.+)\*(.*)$/.exec(w);
    if (m) { const e = doc.createElement('em'); e.textContent = m[1]; s.append(e, m[2]); } else s.textContent = w;
    el.append(s, ' ');
  });
  el.setAttribute('aria-label', text.replace(/\*/g, ''));
}

export function initJourney(doc, win, { reduced }) {
  const sec = doc.getElementById('journey');
  const stage = doc.getElementById('j-stage');
  const wrap = doc.getElementById('j-chapters');
  const rail = doc.getElementById('j-rail');
  const cv = doc.getElementById('j-gl');
  const CH = PRODUCTS.length + 2; // intro, the products, finale
  sec.style.setProperty('--chapters', CH + 1);
  const cols = [INTRO[0], ...PRODUCTS.map((p) => COL[p.id][0]), FINALE[0]];
  let lang = doc.documentElement.lang || 'en';

  // ---- chapters: built once, text filled by setLang --------------------------------------------------------
  const intro = `<div class="j-ch center" data-k="0"><div class="j-in">
      <span class="j-badge j-up"><span class="j-dot" aria-hidden="true"></span><bdi data-bind="brandName">Trova org</bdi> · <span data-i18n="heroKicker"></span></span>
      <h1 class="j-h1" id="j-h1"></h1>
      <p class="j-lead j-up" data-i18n="heroLead"></p></div>
      <div class="j-hint j-up" aria-hidden="true"><span id="j-hint"></span><i></i></div></div>`;
  const prods = PRODUCTS.map((p, i) => `<section class="j-ch" data-k="${i + 1}" aria-labelledby="j-h-${p.id}">
      <div class="j-ghost" aria-hidden="true" data-short="${p.id}"></div>
      <div class="j-in"><span class="j-kick" data-t="p.${p.id}.kicker"></span>
      <h2 id="j-h-${p.id}"><bdi data-t="p.${p.id}.name"></bdi></h2><p class="j-tag" data-t="p.${p.id}.tagline"></p>
      <ul>${p.en.features.slice(0, 3).map((_, j) => `<li data-t="p.${p.id}.features.${j}"></li>`).join('')}</ul>
      <div class="j-row">${p.en.platforms.map((_, j) => `<span class="j-chip"><bdi data-t="p.${p.id}.platforms.${j}"></bdi></span>`).join('')}</div>
      <div class="j-acts">${p.download ? `<a class="j-btn" href="${p.download}" rel="noopener" download><span data-i18n="dlFree"></span></a>` : ''}${p.trial ? `<a class="j-btn" href="${p.trial}" rel="noopener"><span data-i18n="trialFree"></span></a>` : ''}<a class="j-btn${p.download || p.trial ? ' ghost' : ''}" href="${p.slug}"><span data-i18n="fullPage"></span> ${ARROW}</a><a class="j-btn ghost" href="#contact" data-pick="${p.id}"><span data-i18n="demoFor"></span></a></div>
      </div></section>`).join('');
  const fin = `<div class="j-ch center j-fin" data-k="${CH - 1}"><div class="j-in">
      <h2 id="j-fin"></h2><p class="j-lead" id="j-fin-lead"></p>
      <div class="j-acts"><a class="j-btn" href="#contact"><span data-i18n="ctaTalk"></span> ${ARROW}</a><a class="j-btn ghost" href="#journey" id="j-again"></a></div></div></div>`;
  wrap.innerHTML = intro + prods + fin;
  rail.innerHTML = cols.map((_, k) => `<li><button type="button" data-k="${k}"><span></span><b></b></button></li>`).join('');
  const chapters = [...wrap.querySelectorAll('.j-ch')];
  const railBtns = [...rail.querySelectorAll('button')];
  chapters.forEach((el, k) => el.style.setProperty('--c', cols[k]));
  railBtns.forEach((b, k) => b.style.setProperty('--bc', cols[k]));

  function setLang(l) {
    lang = l;
    const J = JOURNEY[lang];
    setWords(doc, doc.getElementById('j-h1'), J.h);
    setWords(doc, doc.getElementById('j-fin'), J.fin);
    doc.getElementById('j-fin-lead').textContent = J.finLead;
    doc.getElementById('j-hint').textContent = J.hint;
    doc.getElementById('j-again').textContent = J.again;
    rail.setAttribute('aria-label', J.chapters);
    wrap.querySelectorAll('[data-short]').forEach((g) => { g.textContent = J.short[g.dataset.short]; });
    const names = [J.start, ...PRODUCTS.map((p) => J.short[p.id]), J.end];
    railBtns.forEach((b, k) => { b.firstElementChild.textContent = names[k]; b.setAttribute('aria-label', names[k]); });
  }

  // ---- shapes: points sampled from drawn symbols ----------------------------------------------------------
  const N = win.innerWidth < 700 ? 7000 : 16000;
  const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const sample = (draw, depth) => {
    const S = 220, c = doc.createElement('canvas');
    c.width = c.height = S;
    const x = c.getContext('2d');
    if (!x.roundRect) x.roundRect = x.rect;
    x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.scale(S / 64, S / 64);
    draw(x);
    const px = x.getImageData(0, 0, S, S).data, pts = [];
    for (let y = 0; y < S; y++) for (let i = 0; i < S; i++) if (px[(y * S + i) * 4 + 3] > 120) pts.push([i, y]);
    const out = new Float32Array(N * 3);
    for (let n = 0; n < N; n++) {
      const p = pts[(rnd() * pts.length) | 0];
      out[n * 3] = (p[0] / S - 0.5) * 2.2 + (rnd() - 0.5) * 0.01;
      out[n * 3 + 1] = -(p[1] / S - 0.5) * 2.2 + (rnd() - 0.5) * 0.01;
      out[n * 3 + 2] = (rnd() - 0.5) * depth;
    }
    return out;
  };
  const fillP = (x, d) => x.fill(new Path2D(d));
  const GLYPH = {
    hospital: [(x) => fillP(x, 'M25 8h14v17h17v14H39v17H25V39H8V25h17z'), 0.35],
    training: [(x) => { fillP(x, 'M32 12L2 26l30 14 30-14z'); fillP(x, 'M14 33v11c10 8 26 8 36 0V33l-18 8z'); x.lineWidth = 2.2; x.beginPath(); x.moveTo(56, 28); x.lineTo(56, 46); x.stroke(); x.beginPath(); x.arc(56, 48, 3, 0, 7); x.fill(); }, 0.3],
    erp: [(x) => { [[8, 34], [21, 22], [34, 28], [47, 10]].forEach(([l, t]) => { x.beginPath(); x.roundRect(l, t, 10, 56 - t, 2); x.fill(); }); }, 0.45],
    water: [(x) => fillP(x, 'M32 5C44 21 52 31 52 41a20 20 0 0 1-40 0C12 31 20 21 32 5z'), 0.4],
    iptv: [(x) => { x.lineWidth = 4; x.beginPath(); x.roundRect(6, 12, 52, 34, 5); x.stroke(); fillP(x, 'M27 21v16l13-8z'); x.fillRect(22, 52, 20, 3.5); x.fillRect(30.5, 46, 3, 7); }, 0.25],
  };
  const sphere = new Float32Array(N * 3);
  for (let n = 0; n < N; n++) {
    const y = 1 - (n / (N - 1)) * 2, r = Math.sqrt(1 - y * y), a = n * 2.39996, k = 1.05 + (rnd() - 0.5) * 0.12;
    sphere[n * 3] = Math.cos(a) * r * k; sphere[n * 3 + 1] = y * k; sphere[n * 3 + 2] = Math.sin(a) * r * k;
  }
  const petals = sample((x) => {
    const pet = new Path2D('M30 30C30 15 19 4 4 4C4 19 15 30 30 30Z');
    for (let r = 0; r < 4; r++) { x.save(); x.translate(32, 32); x.rotate(r * Math.PI / 2); x.translate(-32, -32); x.fill(pet); x.restore(); }
  }, 0.3);
  const SHAPES = [sphere, ...PRODUCTS.map((p) => sample(...(GLYPH[p.id] || GLYPH.hospital))), petals];
  const PAL = [INTRO, ...PRODUCTS.map((p) => COL[p.id] || INTRO), FINALE].map((pair) => pair.map(hex));
  const seed = new Float32Array(N * 4);
  for (let n = 0; n < N * 4; n++) seed[n] = rnd();

  // ---- WebGL ------------------------------------------------------------------------------------------------
  const gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: false });
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), size = new Float32Array(N);
  for (let n = 0; n < N; n++) size[n] = 1.1 + seed[n * 4 + 3] ** 4 * 4.2;
  const U = {};
  let posBuf, colBuf;
  if (gl) {
    const vs = `attribute vec3 p;attribute vec3 c;attribute float s;uniform float ry,rx,px,dist,asp,fov,sz;varying vec3 vc;varying float va;
      void main(){float cy=cos(ry),sy=sin(ry),cx=cos(rx),sx=sin(rx);vec3 q=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);q=vec3(q.x,q.y*cx-q.z*sx,q.y*sx+q.z*cx);
      q.z-=dist;float f=1./tan(fov*.5);gl_Position=vec4(q.x*f/asp,q.y*f,-q.z*.1-1.,-q.z);gl_PointSize=s*px*sz*(3.2/-q.z)*2.2;vc=c;va=clamp(2.6/-q.z,.25,1.);}`;
    const fs = 'precision mediump float;varying vec3 vc;varying float va;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);gl_FragColor=vec4(vc*(.75+a*.35),a*va*.85);}';
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
    const attr = (name, data, n, dyn) => {
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
      const l = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 0, 0); return b;
    };
    posBuf = attr('p', pos, 3, true); colBuf = attr('c', col, 3, true); attr('s', size, 1, false);
    ['ry', 'rx', 'px', 'dist', 'asp', 'fov', 'sz'].forEach((k) => { U[k] = gl.getUniformLocation(pr, k); });
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.disable(gl.DEPTH_TEST);
  }
  const resize = () => {
    const dpr = Math.min(win.devicePixelRatio || 1, 2);
    cv.width = win.innerWidth * dpr; cv.height = win.innerHeight * dpr;
    if (gl) { gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(U.px, dpr); }
  };

  // ---- scroll, text and the loop --------------------------------------------------------------------------
  let f = 0, fTarget = 0, mx = 0, my = 0, smx = 0, smy = 0, opened = false, openAt = 0, visible = true;
  const t0 = win.performance.now();
  const progress = () => {
    const r = sec.getBoundingClientRect(), span = sec.offsetHeight - win.innerHeight;
    return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) * (CH - 1) : 0;
  };
  const texts = () => {
    const rtl = doc.documentElement.dir === 'rtl';
    chapters.forEach((el) => {
      const k = +el.dataset.k, d = f - k, a = 1 - smooth(0.22, 0.48, Math.abs(d));
      const vis = k === 0 && !opened ? 0 : a;
      el.style.opacity = vis.toFixed(3);
      el.style.visibility = vis > 0.01 ? 'visible' : 'hidden';
      el.classList.toggle('on', vis > 0.5);
      const inn = el.querySelector('.j-in');
      if (inn && !reduced) inn.style.translate = `0 ${(d * -90).toFixed(1)}px`;
      const g = el.querySelector('.j-ghost');
      if (g && !reduced) g.style.translate = `${(d * (rtl ? 38 : -38)).toFixed(1)}vw 0`;
    });
    const k = Math.round(f);
    railBtns.forEach((b, i) => b.toggleAttribute('aria-current', i === k));
    rail.classList.toggle('show', f > 0.4);
    stage.style.setProperty('--c', cols[k]);
    stage.style.setProperty('--gx', (win.innerWidth < 820 || k === 0 || k === CH - 1) ? '50%' : (rtl ? '30%' : '70%'));
    stage.style.setProperty('--p0', Math.min(1, f * 2).toFixed(3));
  };
  const draw = (now) => {
    win.requestAnimationFrame(draw);
    if (!visible) return;
    const time = (now - t0) / 1000;
    f += (fTarget - f) * (reduced ? 1 : 0.14);
    smx += (mx - smx) * 0.05; smy += (my - smy) * 0.05;
    texts();
    if (!gl) return;
    const a = Math.min(CH - 1, Math.floor(f)), b = Math.min(CH - 1, a + 1);
    const tt = smooth(0.25, 0.75, f - a), burst = reduced ? 0 : Math.sin(Math.PI * tt) * 0.9;
    const A = SHAPES[a], B = SHAPES[b], ca = PAL[a], cb = PAL[b];
    const mobile = win.innerWidth < 820, side = doc.documentElement.dir === 'rtl' ? -1 : 1;
    const asp = cv.width / cv.height, half = Math.tan(0.45);
    const camD = Math.max(3.4, 1.3 / (half * asp)); // keep the whole symbol inside narrow screens
    const ox_ = (i) => (i === 0 || i === CH - 1 || mobile) ? 0 : 0.95 * side;
    const oy_ = (i) => (mobile && i !== 0 && i !== CH - 1) ? half * camD * 0.38 : 0;
    const ox = ox_(a) + (ox_(b) - ox_(a)) * tt, oy = oy_(a) + (oy_(b) - oy_(a)) * tt;
    const ot = opened ? (reduced ? 1 : smooth(0, 1, (now - openAt) / 1800)) : 0, wob = reduced ? 0 : 1;
    const ang = time * 0.25, c0 = Math.cos(ang), s0_ = Math.sin(ang);
    for (let n = 0; n < N; n++) {
      const i3 = n * 3, s0 = seed[n * 4], s1 = seed[n * 4 + 1], s2 = seed[n * 4 + 2];
      const lt = smooth(s0 * 0.4, 0.6 + s0 * 0.4, tt); // each point leaves at its own moment
      let ax = A[i3], az = A[i3 + 2];
      if (a === 0 && wob) { const r0 = ax * c0 - az * s0_; az = ax * s0_ + az * c0; ax = r0; } // the opening sphere turns
      let x = ax + (B[i3] - ax) * lt, y = A[i3 + 1] + (B[i3 + 1] - A[i3 + 1]) * lt, z = az + (B[i3 + 2] - az) * lt;
      const bu = burst * (0.4 + s1);
      x += (s0 - 0.5) * bu * 1.6; y += (s1 - 0.5) * bu * 1.6; z += (s2 - 0.5) * bu * 2.4;
      x += Math.sin(time * 0.7 + s0 * 40) * 0.012 * wob; y += Math.cos(time * 0.6 + s1 * 40) * 0.012 * wob;
      const dx = x + ox - smx * 1.6, dy = y + oy - smy, d2 = dx * dx + dy * dy; // the cursor pushes points aside
      if (d2 < 0.12 && wob) { const k2 = (0.12 - d2) * 2.2; x += dx * k2; y += dy * k2; }
      const g = 0.02 + 0.98 * ot; // before the curtain opens everything sits in a tight seed of light
      pos[i3] = x * g + ox; pos[i3 + 1] = y * g + oy; pos[i3 + 2] = z * g;
      const m = s2 < 0.7 ? 0 : 1;
      col[i3] = ca[m][0] + (cb[m][0] - ca[m][0]) * lt; col[i3 + 1] = ca[m][1] + (cb[m][1] - ca[m][1]) * lt; col[i3 + 2] = ca[m][2] + (cb[m][2] - ca[m][2]) * lt;
    }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);
    gl.bindBuffer(gl.ARRAY_BUFFER, colBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, col);
    gl.uniform1f(U.ry, (reduced ? 0 : Math.sin(time * 0.35) * 0.28) + smx * 0.45 + burst * 0.6);
    gl.uniform1f(U.rx, -smy * 0.3 + 0.05);
    gl.uniform1f(U.dist, camD - burst * 0.5 - (1 - ot) * 1.2);
    gl.uniform1f(U.sz, camD / 3.4);
    gl.uniform1f(U.asp, asp);
    gl.uniform1f(U.fov, 0.9);
    gl.drawArrays(gl.POINTS, 0, N);
  };

  win.addEventListener('pointermove', (e) => { mx = (e.clientX / win.innerWidth) * 2 - 1; my = -((e.clientY / win.innerHeight) * 2 - 1); }, { passive: true });
  win.addEventListener('resize', resize);
  win.addEventListener('scroll', () => { fTarget = progress(); }, { passive: true });
  // stop drawing once the stage has scrolled away
  new win.IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(sec);
  rail.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const span = sec.offsetHeight - win.innerHeight;
    win.scrollTo({ top: sec.offsetTop + span * (+b.dataset.k / (CH - 1)) + 2, behavior: reduced ? 'auto' : 'smooth' });
  });

  setLang(lang);
  resize();
  fTarget = f = progress();
  texts();
  win.requestAnimationFrame(draw);
  // the opening: a line of light, then the curtain parts and the seed of light blooms into a sphere
  const open = () => { opened = true; openAt = win.performance.now(); stage.classList.add('opened'); };
  if (reduced) { stage.classList.add('lit'); open(); } else { win.setTimeout(() => stage.classList.add('lit'), 250); win.setTimeout(open, 1150); }

  return { setLang, refresh: () => { fTarget = progress(); } };
}
