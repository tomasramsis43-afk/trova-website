// Product pages: the same light as the home page, telling one product's story. Points of light draw the
// product's mark, then an icon for the overview, then one icon per area of the product (a patient, a heart with a
// heartbeat, a truck...), and close on the mark behind the last words. The chapter text is already in the page
// (tools/build-pages.mjs), so render.js translates it; this file only moves it, draws the light and builds the
// finale heading. The CSP forbids style="" in markup, so every per-element value is set from script.
import { PJOURNEY, JOURNEY } from './content.js';
import { DETAILS } from './details.js';

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const MAIN = { hospital: ['#8DB9F0', '#E6F2FB'], training: ['#F5B69E', '#FFE2D2'], erp: ['#8F98F0', '#D9DCFF'], water: ['#62C3DE', '#C9F1FB'], iptv: ['#A47CF5', '#F0B8FF'] };
const AREA = ['#8DB9F0', '#B9B6F2', '#7CC9DE', '#F5B69E', '#A9E3C0'];

// ---- icons, drawn on a 64 x 64 grid in white; light is sampled from what is drawn ---------------------------
const P = (x, d) => x.fill(new Path2D(d));
const cutOut = (x, fn) => { x.save(); x.globalCompositeOperation = 'destination-out'; fn(); x.restore(); };
const rr = (x, l, t, w, h, r) => { x.beginPath(); x.roundRect(l, t, w, h, r); x.fill(); };
const disc = (x, cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
const ICON = {
  cross: (x) => P(x, 'M25 8h14v17h17v14H39v17H25V39H8V25h17z'),
  building: (x) => {
    x.fillRect(10, 22, 44, 36); P(x, 'M6 24L32 8l26 16z');
    cutOut(x, () => { x.fillRect(28, 27, 8, 20); x.fillRect(22, 33, 20, 8); x.fillRect(15, 46, 7, 6); x.fillRect(42, 46, 7, 6); x.fillRect(28, 50, 8, 8); });
  },
  person: (x) => { disc(x, 32, 18, 11); P(x, 'M12 58Q12 34 32 34Q52 34 52 58z'); },
  people: (x) => { disc(x, 22, 20, 9); P(x, 'M5 56Q5 34 22 34Q39 34 39 56z'); disc(x, 44, 22, 8); P(x, 'M30 56Q31 37 44 37Q59 37 59 56z'); cutOut(x, () => { x.lineWidth = 2.5; x.beginPath(); x.moveTo(36, 56); x.quadraticCurveTo(36, 40, 28, 36); x.stroke(); }); },
  heart: (x) => {
    P(x, 'M32 56C4 38 4 14 20 12C27 11 31 16 32 20C33 16 37 11 44 12C60 14 60 38 32 56z');
    cutOut(x, () => { x.lineWidth = 3.2; x.lineJoin = 'round'; x.beginPath(); x.moveTo(4, 33); x.lineTo(22, 33); x.lineTo(26, 24); x.lineTo(31, 42); x.lineTo(36, 20); x.lineTo(40, 33); x.lineTo(60, 33); x.stroke(); });
  },
  money: (x) => {
    for (let i = 0; i < 3; i++) { x.beginPath(); x.ellipse(22, 52 - i * 7, 14, 5, 0, 0, 7); x.fill(); cutOut(x, () => { x.lineWidth = 1.2; x.beginPath(); x.ellipse(22, 52 - i * 7, 14, 5, 0, 0, 7); x.stroke(); }); }
    x.fillRect(26, 12, 32, 20); cutOut(x, () => { disc(x, 42, 22, 5); x.lineWidth = 1.4; x.strokeRect(29, 15, 26, 14); });
  },
  chart: (x) => {
    x.fillRect(8, 40, 9, 18); x.fillRect(22, 32, 9, 26); x.fillRect(36, 24, 9, 34); x.fillRect(50, 14, 9, 44);
    x.lineWidth = 3; x.lineCap = 'round'; x.beginPath(); x.moveTo(8, 30); x.lineTo(22, 22); x.lineTo(34, 16); x.lineTo(50, 6); x.stroke();
    P(x, 'M54 2L56 11L46 9z');
  },
  cap: (x) => { P(x, 'M32 12L2 26l30 14 30-14z'); P(x, 'M14 33v11c10 8 26 8 36 0V33l-18 8z'); x.lineWidth = 2.2; x.beginPath(); x.moveTo(56, 28); x.lineTo(56, 46); x.stroke(); disc(x, 56, 48, 3); },
  book: (x) => { P(x, 'M4 14Q18 8 31 16V56Q18 48 4 54z'); P(x, 'M60 14Q46 8 33 16V56Q46 48 60 54z'); cutOut(x, () => { x.lineWidth = 1.6; [24, 32, 40].forEach((y) => { x.beginPath(); x.moveTo(10, y - 6); x.lineTo(25, y - 3); x.stroke(); x.beginPath(); x.moveTo(54, y - 6); x.lineTo(39, y - 3); x.stroke(); }); }); },
  dashboard: (x) => {
    rr(x, 4, 8, 56, 38, 4); x.fillRect(24, 50, 16, 4); x.fillRect(30, 45, 4, 7);
    cutOut(x, () => { x.fillRect(9, 13, 46, 28); });
    x.fillRect(12, 30, 6, 8); x.fillRect(21, 24, 6, 14); x.fillRect(30, 19, 6, 19); disc(x, 46, 28, 7); cutOut(x, () => disc(x, 46, 28, 3.5));
  },
  grid: (x) => { [[8, 8], [36, 8], [8, 36], [36, 36]].forEach(([l, t]) => rr(x, l, t, 20, 20, 4)); },
  branches: (x) => {
    [[4, 30], [24, 18], [44, 30]].forEach(([l, t]) => { x.fillRect(l, t, 16, 58 - t); P(x, `M${l - 2} ${t + 1}L${l + 8} ${t - 7}L${l + 18} ${t + 1}z`); cutOut(x, () => x.fillRect(l + 5, 50, 6, 8)); });
    x.lineWidth = 2; x.setLineDash([2, 2]); x.beginPath(); x.moveTo(12, 24); x.quadraticCurveTo(22, 6, 32, 8); x.quadraticCurveTo(42, 6, 52, 24); x.stroke(); x.setLineDash([]);
  },
  cart: (x) => { x.lineWidth = 4; x.lineJoin = 'round'; x.lineCap = 'round'; x.beginPath(); x.moveTo(4, 10); x.lineTo(13, 10); x.lineTo(20, 42); x.lineTo(52, 42); x.stroke(); P(x, 'M16 16H60L54 36H20z'); disc(x, 24, 52, 5); disc(x, 48, 52, 5); },
  box: (x) => { P(x, 'M32 4L58 16V46L32 60L6 46V16z'); cutOut(x, () => { x.lineWidth = 2.4; x.beginPath(); x.moveTo(6, 16); x.lineTo(32, 29); x.lineTo(58, 16); x.moveTo(32, 29); x.lineTo(32, 60); x.moveTo(19, 10); x.lineTo(45, 23); x.stroke(); }); },
  truck: (x) => { x.fillRect(4, 18, 34, 26); P(x, 'M40 26H52L60 36V44H40z'); cutOut(x, () => x.fillRect(44, 29, 7, 7)); disc(x, 16, 48, 7); disc(x, 50, 48, 7); cutOut(x, () => { disc(x, 16, 48, 3); disc(x, 50, 48, 3); }); },
  drop: (x) => P(x, 'M32 5C44 21 52 31 52 41a20 20 0 0 1-40 0C12 31 20 21 32 5z'),
  house: (x) => { P(x, 'M32 6L60 30H52V58H12V30H4z'); cutOut(x, () => P(x, 'M32 28C37 35 40 39 40 43a8 8 0 0 1-16 0C24 39 27 35 32 28z')); },
  home: (x) => { P(x, 'M32 6L60 30H52V58H12V30H4z'); cutOut(x, () => P(x, 'M32 50C22 43 21 35 26 33C29 32 31 34 32 36C33 34 35 32 38 33C43 35 42 43 32 50z')); },
  contract: (x) => {
    rr(x, 10, 4, 36, 50, 4); cutOut(x, () => { x.lineWidth = 2.4; [14, 22, 30].forEach((y) => { x.beginPath(); x.moveTo(16, y); x.lineTo(40, y); x.stroke(); }); x.beginPath(); x.moveTo(16, 44); x.quadraticCurveTo(22, 36, 26, 44); x.quadraticCurveTo(30, 50, 34, 42); x.stroke(); });
    x.save(); x.translate(50, 36); x.rotate(0.6); x.fillRect(-3, -20, 6, 28); P(x, 'M-3 8L0 14L3 8z'); x.restore();
  },
  filter: (x) => { rr(x, 18, 4, 28, 8, 3); rr(x, 20, 14, 24, 38, 3); rr(x, 18, 54, 28, 6, 3); cutOut(x, () => { x.lineWidth = 2; [20, 26, 32, 38, 44].forEach((y) => { x.beginPath(); x.moveTo(23, y); x.lineTo(41, y); x.stroke(); }); }); },
  wrench: (x) => { x.save(); x.translate(32, 32); x.rotate(-Math.PI / 4); x.fillRect(-4.5, -6, 9, 34); disc(x, 0, -14, 13); cutOut(x, () => x.fillRect(-4.5, -30, 9, 16)); x.restore(); },
  chat: (x) => { rr(x, 4, 6, 44, 30, 8); P(x, 'M12 34L10 46L24 36z'); rr(x, 24, 26, 36, 24, 8); P(x, 'M50 48L54 58L42 50z'); cutOut(x, () => { disc(x, 34, 38, 2.6); disc(x, 42, 38, 2.6); disc(x, 50, 38, 2.6); }); },
  tv: (x) => { x.lineWidth = 4; x.beginPath(); x.roundRect(6, 12, 52, 34, 5); x.stroke(); P(x, 'M27 21v16l13-8z'); x.fillRect(22, 52, 20, 3.5); x.fillRect(30.5, 46, 3, 7); },
  devices: (x) => { rr(x, 2, 10, 44, 30, 4); cutOut(x, () => x.fillRect(6, 14, 36, 22)); x.fillRect(16, 44, 16, 3); x.fillRect(22.5, 40, 3, 5); rr(x, 42, 22, 20, 36, 4); cutOut(x, () => x.fillRect(45, 27, 14, 24)); disc(x, 52, 54.5, 1.6); },
  play: (x) => { disc(x, 32, 32, 27); cutOut(x, () => P(x, 'M25 18V46L47 32z')); },
  list: (x) => { [12, 28, 44].forEach((y) => { rr(x, 4, y, 10, 10, 2); rr(x, 20, y + 1, 40, 8, 3); }); },
  shield: (x) => { P(x, 'M32 4L56 12V30C56 44 46 54 32 60C18 54 8 44 8 30V12z'); cutOut(x, () => { rr(x, 23, 30, 18, 14, 2); x.lineWidth = 3; x.beginPath(); x.arc(32, 30, 6, Math.PI, 0); x.stroke(); }); },
};
// mark, overview, then one per area (in the order of DETAILS[id].en.groups); the finale returns to the mark
const STORY = {
  hospital: ['cross', 'building', 'person', 'heart', 'money', 'chart'],
  training: ['cap', 'dashboard', 'people', 'book', 'money', 'chart'],
  erp: ['grid', 'branches', 'cart', 'box', 'truck', 'money', 'people'],
  water: ['drop', 'house', 'contract', 'filter', 'wrench', 'chat', 'grid'],
  iptv: ['tv', 'devices', 'play', 'list', 'home', 'shield'],
};

// "One hospital. *One* screen." -> word spans, the starred word in <em>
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

export function initProductJourney(doc, win, { pid, reduced }) {
  const sec = doc.getElementById('journey');
  const stage = doc.getElementById('j-stage');
  const rail = doc.getElementById('j-rail');
  const cv = doc.getElementById('j-gl');
  const chapters = [...sec.querySelectorAll('.j-ch')];
  const G = DETAILS[pid].en.groups.length, CH = G + 3; // mark, overview, the areas, finale
  sec.style.setProperty('--chapters', CH + 1);
  const main = MAIN[pid] || MAIN.hospital;
  const cols = [main[0], '#B9B6F2', ...DETAILS[pid].en.groups.map((_, i) => AREA[i % AREA.length]), main[0]];
  chapters.forEach((el, k) => el.style.setProperty('--c', cols[k]));
  rail.innerHTML = cols.map((_, k) => `<li><button type="button" data-k="${k}"><span></span><b></b></button></li>`).join('');
  const railBtns = [...rail.querySelectorAll('button')];
  railBtns.forEach((b, k) => b.style.setProperty('--bc', cols[k]));

  function setLang(lang) {
    const J = PJOURNEY[lang], d = DETAILS[pid][lang];
    setWords(doc, doc.getElementById('pj-fin'), J[pid].fin);
    doc.getElementById('pj-fin-lead').textContent = J[pid].finLead;
    doc.getElementById('pj-hint').textContent = J.hint;
    sec.querySelectorAll('[data-area]').forEach((el) => { el.textContent = `${J.area} ${+el.dataset.area + 1} ${J.of} ${G}`; });
    const short = sec.querySelector('[data-short]');
    if (short) short.textContent = JOURNEY[lang].short[pid];
    rail.setAttribute('aria-label', J.chapters);
    const names = [J.start, J.overview, ...d.groups.map((g) => g.t), J.end];
    railBtns.forEach((b, k) => { b.firstElementChild.textContent = names[k]; b.setAttribute('aria-label', names[k]); });
  }

  // ---- shapes -------------------------------------------------------------------------------------------------
  const N = win.innerWidth < 700 ? 7000 : 15000;
  const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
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
      const q = pts[(rnd() * pts.length) | 0];
      out[n * 3] = (q[0] / S - 0.5) * 2.2 + (rnd() - 0.5) * 0.01;
      out[n * 3 + 1] = -(q[1] / S - 0.5) * 2.2 + (rnd() - 0.5) * 0.01;
      out[n * 3 + 2] = (rnd() - 0.5) * depth;
    }
    return out;
  };
  const story = STORY[pid] || STORY.hospital;
  const icons = {};
  const shape = (name) => (icons[name] ||= sample(ICON[name], 0.3));
  const areaIcon = (i) => story[2 + i] || story[2 + (i % (story.length - 2))];
  const SHAPES = [shape(story[0]), shape(story[1]), ...DETAILS[pid].en.groups.map((_, i) => shape(areaIcon(i))), shape(story[0])];
  const PAL = cols.map((c, k) => (k === 0 || k === CH - 1 ? main : [c, '#FFFFFF']).map(hex));
  const seed = new Float32Array(N * 4);
  for (let n = 0; n < N * 4; n++) seed[n] = rnd();

  // ---- WebGL --------------------------------------------------------------------------------------------------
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

  // ---- scroll, text and the loop ------------------------------------------------------------------------------
  let f = 0, fTarget = 0, mx = 0, my = 0, smx = 0, smy = 0, visible = true;
  const t0 = win.performance.now();
  const progress = () => {
    const r = sec.getBoundingClientRect(), span = sec.offsetHeight - win.innerHeight;
    return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) * (CH - 1) : 0;
  };
  const go = (k) => {
    const span = sec.offsetHeight - win.innerHeight;
    win.scrollTo({ top: sec.offsetTop + span * (k / (CH - 1)) + 2, behavior: reduced ? 'auto' : 'smooth' });
  };
  const texts = () => {
    const rtl = doc.documentElement.dir === 'rtl';
    chapters.forEach((el) => {
      const k = +el.dataset.k, d = f - k, a = 1 - smooth(0.22, 0.48, Math.abs(d));
      el.style.opacity = a.toFixed(3);
      el.style.visibility = a > 0.01 ? 'visible' : 'hidden';
      el.classList.toggle('on', a > 0.5);
      const inn = el.querySelector('.j-in');
      if (inn && !reduced) inn.style.translate = `0 ${(d * -90).toFixed(1)}px`;
      const g = el.querySelector('.j-ghost');
      if (g && !reduced) g.style.translate = `${(d * (rtl ? 38 : -38)).toFixed(1)}vw 0`;
    });
    const k = Math.round(f);
    railBtns.forEach((b, i) => b.toggleAttribute('aria-current', i === k));
    rail.classList.toggle('show', f > 0.4);
    stage.style.setProperty('--c', cols[k]);
    stage.style.setProperty('--gx', (win.innerWidth < 820 || k === CH - 1) ? '50%' : (rtl ? '30%' : '70%'));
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
    const tt = smooth(0.25, 0.75, f - a), burst = reduced ? 0 : Math.sin(Math.PI * tt) * 0.8;
    const A = SHAPES[a], B = SHAPES[b], ca = PAL[a], cb = PAL[b];
    const mobile = win.innerWidth < 820, side = doc.documentElement.dir === 'rtl' ? -1 : 1;
    const asp = cv.width / cv.height, half = Math.tan(0.45);
    const camD = Math.max(3.4, 1.3 / (half * asp)); // keep the whole icon inside narrow screens
    const ox_ = (i) => (i === CH - 1 || mobile) ? 0 : 0.95 * side;
    const oy_ = (i) => (mobile && i !== CH - 1) ? half * camD * 0.38 : 0;
    const ox = ox_(a) + (ox_(b) - ox_(a)) * tt, oy = oy_(a) + (oy_(b) - oy_(a)) * tt;
    const bloom = reduced ? 1 : smooth(0, 1, (now - t0) / 1800), wob = reduced ? 0 : 1;
    // the finale's mark sits quietly behind the closing words
    const dimA = a === CH - 1 ? 0.45 : 1, dimB = b === CH - 1 ? 0.45 : 1;
    for (let n = 0; n < N; n++) {
      const i3 = n * 3, s0 = seed[n * 4], s1 = seed[n * 4 + 1], s2 = seed[n * 4 + 2];
      const lt = smooth(s0 * 0.4, 0.6 + s0 * 0.4, tt); // each point leaves at its own moment
      let x = A[i3] + (B[i3] - A[i3]) * lt, y = A[i3 + 1] + (B[i3 + 1] - A[i3 + 1]) * lt, z = A[i3 + 2] + (B[i3 + 2] - A[i3 + 2]) * lt;
      const bu = burst * (0.4 + s1);
      x += (s0 - 0.5) * bu * 1.6; y += (s1 - 0.5) * bu * 1.6; z += (s2 - 0.5) * bu * 2.4;
      x += Math.sin(time * 0.7 + s0 * 40) * 0.012 * wob; y += Math.cos(time * 0.6 + s1 * 40) * 0.012 * wob;
      const dx = x + ox - smx * 1.6, dy = y + oy - smy, d2 = dx * dx + dy * dy; // the cursor pushes points aside
      if (d2 < 0.12 && wob) { const k2 = (0.12 - d2) * 2.2; x += dx * k2; y += dy * k2; }
      const g = 0.02 + 0.98 * bloom; // on arrival the light blooms out of a tight seed
      pos[i3] = x * g + ox; pos[i3 + 1] = y * g + oy; pos[i3 + 2] = z * g;
      const m = s2 < 0.75 ? 0 : 1, br = dimA + (dimB - dimA) * lt;
      col[i3] = (ca[m][0] + (cb[m][0] - ca[m][0]) * lt) * br;
      col[i3 + 1] = (ca[m][1] + (cb[m][1] - ca[m][1]) * lt) * br;
      col[i3 + 2] = (ca[m][2] + (cb[m][2] - ca[m][2]) * lt) * br;
    }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);
    gl.bindBuffer(gl.ARRAY_BUFFER, colBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, col);
    gl.uniform1f(U.ry, (reduced ? 0 : Math.sin(time * 0.35) * 0.28) + smx * 0.45 + burst * 0.6);
    gl.uniform1f(U.rx, -smy * 0.3 + 0.05);
    gl.uniform1f(U.dist, camD - burst * 0.5 - (1 - bloom) * 1.2);
    gl.uniform1f(U.sz, camD / 3.4);
    gl.uniform1f(U.asp, asp);
    gl.uniform1f(U.fov, 0.9);
    gl.drawArrays(gl.POINTS, 0, N);
  };

  win.addEventListener('pointermove', (e) => { mx = (e.clientX / win.innerWidth) * 2 - 1; my = -((e.clientY / win.innerHeight) * 2 - 1); }, { passive: true });
  win.addEventListener('resize', resize);
  win.addEventListener('scroll', () => { fTarget = progress(); }, { passive: true });
  new win.IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(sec);
  rail.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.k); });
  // links into the journey (nav "Overview" and "Modules", the hero's "Everything inside") jump to their chapter
  doc.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-go]');
    if (!a) return;
    e.preventDefault();
    go(+a.dataset.go);
  });

  resize();
  fTarget = f = progress();
  texts();
  win.requestAnimationFrame(draw);
  return { setLang, refresh: () => { fTarget = progress(); } };
}
