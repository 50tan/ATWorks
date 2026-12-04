/* ~20k grains. On first load they form "AT" on a full-screen layer above the opaque cover and hold until the page has loaded,
   then the very same grains are handed to the hero and dissolve into a curl-noise flow field. Reduced motion: a still monogram. */
import { cover, loaded, leave, COVER_MS } from './boot.js';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function initSwarm(cv) {
  const ctx = cv.getContext('2d'), hero = cv.parentElement;
  let dead = false, vis = null, ready = false, onScreen = false, booting = !!cover && !reduce;   // booting: the canvas is a fixed full-screen layer
  if (booting) { cv.classList.add('booting'); hero.classList.add('booting'); loaded.then(() => { ready = true; }); }   // hero.booting hides the hero's content, so the AT never clips behind it
  const ac = new AbortController(), on = (el, ev, fn) => el.addEventListener(ev, fn, { signal: ac.signal, passive: true });

  // 2D simplex noise (after Stefan Gustavson), output roughly -1..1
  const perm = new Uint8Array(512), GR = [1, 1, -1, 1, 1, -1, -1, -1, 1, 0, -1, 0, 0, 1, 0, -1];
  { const p = Uint8Array.from({ length: 256 }, (_, i) => i);
    for (let i = 255; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [p[i], p[j]] = [p[j], p[i]]; }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255]; }
  const F2 = .5 * (Math.sqrt(3) - 1), G2 = (3 - Math.sqrt(3)) / 6;
  function noise(x, y) {
    const s = (x + y) * F2, i = Math.floor(x + s), j = Math.floor(y + s), t = (i + j) * G2;
    const x0 = x - i + t, y0 = y - j + t, i1 = x0 > y0 ? 1 : 0, j1 = 1 - i1;
    const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2, x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2;
    const ii = i & 255, jj = j & 255;
    let n = 0, q, g;
    q = .5 - x0 * x0 - y0 * y0; if (q > 0) { g = (perm[ii + perm[jj]] & 7) * 2; q *= q; n += q * q * (GR[g] * x0 + GR[g + 1] * y0); }
    q = .5 - x1 * x1 - y1 * y1; if (q > 0) { g = (perm[ii + i1 + perm[jj + j1]] & 7) * 2; q *= q; n += q * q * (GR[g] * x1 + GR[g + 1] * y1); }
    q = .5 - x2 * x2 - y2 * y2; if (q > 0) { g = (perm[ii + 1 + perm[jj + 1]] & 7) * 2; q *= q; n += q * q * (GR[g] * x2 + GR[g + 1] * y2); }
    return 70 * n;
  }
  const fbm = (x, y) => noise(x, y) + .45 * noise(x * 2.3 + 17.1, y * 2.3 - 9.4);

  // palette: deep teal for ridges and the monogram, mist/cream for fast wisps; buckets 4-7 are the softened copies
  const RGB = ['12,60,84', '20,88,120', '232,243,248', '250,243,224'], ALPHA = [.62, .44, .34, .26], SIZE = [1.5, 1.3, 1.2, 1.2];
  const STYLE = [...ALPHA.map((a, i) => `rgba(${RGB[i]},${a})`), ...ALPHA.map((a, i) => `rgba(${RGB[i]},${a * .38})`)];
  const CELL = 14, SPEED = 1.15, FORM = 1300, HOLD = 500, BLEND = 1100;

  let W, H, VH, cols, rows, fx, fy, N = 0, px, py, vx, vy, tx, ty, tone, life, bucket, count = new Int32Array(8);
  let soft = { x0: 0, y0: 0, x1: 0, y1: 0 }, mouse = null, running = false, raf = 0, last = 0, frame = 0, t0 = 0, tRelease = booting ? Infinity : -1e9;   // -1e9: already released

  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const box = booting ? cv : hero;
    W = box.clientWidth; H = box.clientHeight;
    VH = !booting && innerWidth <= 860 ? Math.min(H, innerHeight) : H;   // mobile: the hero is taller than the screen, so centre the AT on the first screen, not on the hero
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / CELL) + 1; rows = Math.ceil(H / CELL) + 1;
    fx = new Float32Array(cols * rows); fy = new Float32Array(cols * rows);
    const g = hero.querySelector('.hero-grid > div');   // the loading screen has no headline to keep readable
    if (g) { const r = hero.getBoundingClientRect(), b = g.getBoundingClientRect();
      soft = { x0: b.left - r.left - 24, y0: b.top - r.top - 24, x1: b.right - r.left + 24, y1: b.bottom - r.top + 24 }; }
  }

  function alloc() {
    N = Math.round(Math.min(22000, Math.max(9000, W * H / 45)));
    px = new Float32Array(N); py = new Float32Array(N); vx = new Float32Array(N); vy = new Float32Array(N);
    tx = new Float32Array(N); ty = new Float32Array(N); tone = new Uint8Array(N); life = new Float32Array(N); bucket = new Int32Array(N * 8);
    for (let i = 0; i < N; i++) {
      px[i] = Math.random() * W; py[i] = Math.random() * H;
      const r = Math.random(); tone[i] = r < .45 ? 0 : r < .85 ? 1 : r < .95 ? 2 : 3;
      life[i] = 200 + Math.random() * 500;
    }
  }

  // draw "AT" offscreen in the hero's display face, sample filled pixels as spring targets, centred in the first screen
  function sampleAT() {
    const off = document.createElement('canvas'), o = off.getContext('2d', { willReadFrequently: true });
    off.width = W; off.height = H;
    let fs = Math.min(VH * .8, W * .5);
    const font = () => `400 ${fs}px "Bebas Neue", Impact, sans-serif`;
    o.font = font(); const tw = o.measureText('AT').width;
    if (tw > W * .62) { fs *= W * .62 / tw; o.font = font(); }
    o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillStyle = '#000';
    o.fillText('AT', W / 2, VH / 2);
    const d = o.getImageData(0, 0, W, H).data, pts = [];
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 128) {
      pts.push(x, y); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    const n = pts.length / 2;
    if (!n) return 0;
    const ox = W / 2 - (x0 + x1) / 2, oy = VH / 2 - (y0 + y1) / 2;   // glyph metrics vary by font: centre on the real ink box
    for (let i = 0; i < N; i++) { const k = (Math.random() * n | 0) * 2; tx[i] = pts[k] + ox + Math.random() * 2; ty[i] = pts[k + 1] + oy + Math.random() * 2; }
    return n;
  }

  // curl of the noise keeps grains swirling; a small downhill term pulls them into ribbons with open space between
  function field(now) {
    const s = .0021, h = .015, drift = now * .00005;
    for (let r = 0, k = 0; r < rows; r++) for (let c = 0; c < cols; c++, k++) {
      const X = c * CELL * s + drift, Y = r * CELL * s - drift * .7;
      const dx = (fbm(X + h, Y) - fbm(X - h, Y)) / (2 * h), dy = (fbm(X, Y + h) - fbm(X, Y - h)) / (2 * h);
      fx[k] = dy * .9 - dx * .35; fy[k] = -dx * .9 - dy * .35;
    }
  }

  function draw(fade, alpha = 1) {
    ctx.globalCompositeOperation = 'destination-out';     // fade toward transparent so the hero gradient shows through
    ctx.fillStyle = `rgba(0,0,0,${fade})`; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = alpha;                              // the cloud fades in instead of 20k grains appearing on one frame
    for (let b = 0; b < 8; b++) {
      if (!count[b]) continue;
      const sz = SIZE[b & 3], base = b * N;
      ctx.fillStyle = STYLE[b]; ctx.beginPath();
      for (let j = 0; j < count[b]; j++) { const i = bucket[base + j]; ctx.rect(px[i], py[i], sz, sz); }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function step(now) {
    if (!running) return;
    raf = requestAnimationFrame(step);
    const dt = Math.min(2.5, last ? (now - last) / 16.67 : 1); last = now;
    if (!t0) t0 = now;
    if (ready && now - t0 > FORM + HOLD) startLeave();   // the AT is always fully formed before anything moves
    const lin = tRelease === Infinity ? 1 : Math.max(0, 1 - (now - tRelease) / BLEND), w = lin * lin * (3 - 2 * lin), fw = 1 - w;   // smoothstep: eases in and out
    if (fw > 0 && (frame++ & 1) === 0) field(now);
    const mx = mouse && fw > 0 ? mouse.x : -1e9, my = mouse ? mouse.y : -1e9, R = 120, R2 = R * R;
    const damp = 1 - (.17 * w + .02 * fw), shimmer = now - t0 > FORM ? .45 * w : 0;   // eases out with the AT instead of cutting off
    count.fill(0);
    for (let i = 0; i < N; i++) {
      let x = px[i], y = py[i], ax = 0, ay = 0;
      if (w > 0) { ax += (tx[i] - x) * .045 * w; ay += (ty[i] - y) * .045 * w; }
      if (fw > 0) {
        const c = x < 0 ? 0 : x >= W ? cols - 1 : x / CELL | 0, r = y < 0 ? 0 : y >= H ? rows - 1 : y / CELL | 0, k = r * cols + c;
        ax += (fx[k] * SPEED - vx[i]) * .07 * fw; ay += (fy[k] * SPEED - vy[i]) * .07 * fw;
        const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy;
        if (d2 < R2) { const d = Math.sqrt(d2) + .01, f = (1 - d / R) * 1.5 * fw; ax += (dx - dy * .6) / d * f; ay += (dy + dx * .6) / d * f; }   // push out + swirl
      }
      vx[i] = (vx[i] + ax * dt) * damp; vy[i] = (vy[i] + ay * dt) * damp;
      x += vx[i] * dt + (shimmer ? (Math.random() - .5) * shimmer : 0);
      y += vy[i] * dt + (shimmer ? (Math.random() - .5) * shimmer : 0);
      if (fw > 0 && ((life[i] -= dt * fw) <= 0 || x < -20 || x > W + 20 || y < -20 || y > H + 20)) {
        x = Math.random() * W; y = Math.random() * H; vx[i] = vy[i] = 0; life[i] = 200 + Math.random() * 500;
      }
      px[i] = x; py[i] = y;
      let b = tone[i];
      if (fw > .25 + (i & 63) / 128) {   // each grain converts at its own moment across the blend, not all on one frame
        if (vx[i] * vx[i] + vy[i] * vy[i] > 5) b = 2;                       // fast movers become mist wisps
        if (x > soft.x0 && x < soft.x1 && y > soft.y0 && y < soft.y1) b += 4; // keep the headline readable
      }
      bucket[b * N + count[b]++] = i;
    }
    draw(.14 + .31 * w, Math.min(1, (now - t0) / 400));
  }

  const local = e => { const r = hero.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  // 1. the cover fades while the AT stays formed on top. 2. the canvas drops behind the hero's content. 3. the grains scatter.
  // Dropping behind the content while still an AT looks better than the grains vanishing behind it mid-scatter.
  let leaving = false;
  function startLeave() {
    if (leaving || !booting) return;
    leaving = true; leave(); handOff();
    setTimeout(() => { if (dead) return; cv.classList.remove('lifted'); hero.classList.remove('booting'); tRelease = performance.now(); }, COVER_MS);
  }
  // the canvas drops from the full-screen layer into the hero. Grains and targets keep the spot they have on screen, so nothing jumps.
  function handOff() {
    const a = cv.getBoundingClientRect();
    booting = false; cv.classList.replace('booting', 'lifted');
    const b = hero.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
    const keep = document.createElement('canvas'); keep.width = cv.width; keep.height = cv.height; keep.getContext('2d').drawImage(cv, 0, 0);
    size();                                                 // resizing clears the canvas, which dimmed the held AT for one frame
    ctx.drawImage(keep, dx, dy, a.width, a.height);         // so put the old picture back where it was on screen
    for (let i = 0; i < N; i++) { px[i] += dx; py[i] += dy; tx[i] += dx; ty[i] += dy; }
    if (!onScreen) running = false;      // scrolled away meanwhile: sleep until the hero is back
  }

  function start() {
    if (dead) return;
    size(); alloc();
    if (booting || reduce) console.assert(sampleAT() > 500, 'AT glyph sampling produced too few points');
    console.assert(Math.abs(noise(3.7, -1.2)) <= 1.2, 'noise out of range');
    if (reduce) {                                          // static monogram, no motion
      for (let i = 0; i < N; i++) { px[i] = tx[i]; py[i] = ty[i]; }
      count.fill(0);
      for (let i = 0; i < N; i++) bucket[(tone[i] + 4) * N + count[tone[i] + 4]++] = i;
      draw(1);
      return;
    }
    on(hero, 'pointermove', e => { mouse = local(e); });
    on(hero, 'pointerleave', () => { mouse = null; });
    on(hero, 'pointerdown', e => {
      const p = local(e);
      for (let i = 0; i < N; i++) {                        // scatter burst; the flow field gathers them back up
        const dx = px[i] - p.x, dy = py[i] - p.y, d2 = dx * dx + dy * dy;
        if (d2 < 67600) { const d = Math.sqrt(d2) + .01, f = (1 - d / 260) * 10; vx[i] += dx / d * f; vy[i] += dy / d * f; }
      }
    });
    let rz = 0;
    on(window, 'resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { size(); if (tRelease === Infinity) sampleAT(); }); });
    // only animate while the hero is on screen
    vis = new IntersectionObserver(([en]) => {
      const was = running; onScreen = en.isIntersecting; running = onScreen || booting;
      if (running && !was) { last = 0; raf = requestAnimationFrame(step); }
    });
    vis.observe(hero);
    if (booting) { running = true; raf = requestAnimationFrame(step); }   // the loading screen runs wherever the page is scrolled
    // back/forward restores this page from the bfcache with everything intact, so only pause on the way out and resume on the way back
    on(window, 'pagehide', () => { running = false; cancelAnimationFrame(raf); });
    on(window, 'pageshow', () => { if ((onScreen || booting) && !running) { running = true; last = 0; raf = requestAnimationFrame(step); } });
  }
  // wait for Bebas Neue so the monogram matches the headline (falls back to Impact if the font fails)
  (document.fonts ? document.fonts.load('400 100px "Bebas Neue"').catch(() => {}) : Promise.resolve()).then(start);

  const stop = () => { dead = true; hero.classList.remove('booting'); running = false; cancelAnimationFrame(raf); vis?.disconnect(); ac.abort(); };
  return stop;
}
