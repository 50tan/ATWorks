/* services carousel on a 3D cylinder + tech strip: one rAF loop drives both, only while on screen */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function initCarousel({ section, stage, tech, row, serviceCount }) {
  const ac = new AbortController(), on = (el, ev, fn, opts) => el.addEventListener(ev, fn, { signal: ac.signal, ...opts });
  const cards = [...stage.querySelectorAll('.sc-card')], N = cards.length, STEP = 2 * Math.PI / N, AUTO = -.16;   // rad/s, about 3s per card
  const mod = (a, n) => (a % n + n) % n, clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const sim = { off: 0, vel: 0, drag: null, target: null };   // off = cylinder angle in radians
  const tk = { off: 0, vel: 0, dir: -1, drag: null };
  let R = 500, half = 1, hover = false, running = false, raf = 0, last = 0;
  console.assert(mod(-10, 290) === 280 && N >= 10 && N % serviceCount === 0, 'carousel setup broken');
  // desktop runs the cards along the inside of a curve, mobile keeps the cylinder. Both share sim.off in radians:
  // in film mode R is chosen so one STEP equals one card plus gap, so drag, wheel, keys and snapping work unchanged
  let Rc = 1000;   // radius of the desktop curve, in px
  const film = matchMedia('(min-width: 861px)');

  function size() {
    stage.classList.toggle('film', film.matches);   // before measuring: film cards are wider
    const cw = cards[0].offsetWidth || 250;
    Rc = stage.clientWidth * .8;
    stage.style.perspective = film.matches ? `${Rc * 1.1}px` : '';
    R = film.matches ? (cw + 40) / STEP
      : (cw + Math.min(28, cw * .1)) / (2 * Math.tan(STEP / 2));   // radius where neighbouring cards sit just apart
    half = row.scrollWidth / 2 || 1;
  }
  const snap = a => Math.round(a / STEP) * STEP;

  // shared drag: follow the pointer, smooth the release velocity, report whether the pointer had stopped before letting go.
  // scale converts pointer pixels into the state's units (radians for the cylinder, pixels for the tech row)
  function draggable(el, st, scale, onEnd) {
    on(el, 'pointerdown', e => {
      if (e.button) return;
      st.drag = { x: e.clientX, t: performance.now() }; st.vel = 0; st.target = null;
      el.setPointerCapture(e.pointerId); el.classList.add('drag');
    });
    on(el, 'pointermove', e => {
      const d = st.drag; if (!d) return;
      const now = performance.now(), dx = (e.clientX - d.x) * scale();
      st.off += dx; st.vel = st.vel * .6 + dx / (Math.max(1, now - d.t) / 1000) * .4;
      d.x = e.clientX; d.t = now;
    });
    const up = () => { const d = st.drag; if (!d) return; st.drag = null; el.classList.remove('drag'); onEnd(performance.now() - d.t > 120); };
    on(el, 'pointerup', up); on(el, 'pointercancel', up);   // cancel = the browser took over for a vertical scroll
  }
  draggable(stage, sim, () => 1 / R, still => { if (still) sim.vel *= .2; });
  draggable(tech, tk, () => 1, still => { if (still) tk.vel = 0; if (Math.abs(tk.vel) > 60) tk.dir = Math.sign(tk.vel); });
  on(stage, 'pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
  on(stage, 'pointerleave', () => { hover = false; });
  // arrow keys step one card at a time; repeated presses add up
  on(stage, 'keydown', e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d) return;
    e.preventDefault(); sim.vel = 0; sim.target = snap(sim.target ?? sim.off) - d * STEP;
  });
  // only horizontal wheel input (trackpad swipe or Shift + wheel) is taken; vertical page scroll passes through untouched
  const sideways = e => (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0) * (e.deltaMode === 1 ? 16 : 1);   // deltaMode 1 = lines (Firefox mouse wheels)
  on(stage, 'wheel', e => {
    const d = sideways(e); if (!d) return;
    e.preventDefault(); sim.target = null; sim.vel -= d * 6 / R;
  }, { passive: false });
  on(tech, 'wheel', e => {
    const d = sideways(e); if (!d) return;
    e.preventDefault(); tk.vel -= d * 6; tk.dir = -Math.sign(d);
  }, { passive: false });

  function tick(dt) {
    if (!sim.drag) {
      // auto-spin on mobile only (desktop cards stay still), paused while hovered, keyboard-focused or reduced motion; a swipe glides back to the spin, or settles on a card when paused
      const base = film.matches || reduce || hover || stage.matches(':focus-visible') ? 0 : AUTO;
      if (sim.target === null) {
        sim.vel += (base - sim.vel) * (1 - Math.exp(-1.6 * dt));
        sim.off += sim.vel * dt;
        if (!base && Math.abs(sim.vel) < .3) { sim.vel = 0; sim.target = snap(sim.off); }
      }
      if (sim.target !== null) {
        sim.off += (sim.target - sim.off) * (reduce ? 1 : 1 - Math.exp(-9 * dt));
        if (Math.abs(sim.target - sim.off) < 1e-3) { sim.off = sim.target; sim.target = null; }
      }
    }
    if (film.matches) {
      const L = N * STEP * R;            // strip length; a card wraps from one end to the other while it is off screen
      cards.forEach((el, i) => {
        const th = (mod((i * STEP + sim.off) * R + L / 2, L) - L / 2) / Rc;   // angle round the curve; the far side is hidden, so the wrap never shows
        el.style.transform = `translate(-50%, -50%) translateZ(${Rc}px) rotateY(${-th}rad) translateZ(${-Rc}px)`;
        el.style.filter = el.style.opacity = '';
        el.style.visibility = Math.abs(th) < 1.05 ? '' : 'hidden';
        el.style.setProperty('--d', (Math.max(0, Math.cos(th)) ** 8).toFixed(3));   // 1 at the centre, fading toward the sides
      });
    } else cards.forEach((el, i) => {
      const a = i * STEP + sim.off, c = Math.cos(a), front = Math.max(0, c) ** 8;   // front: 1 dead centre, ~0 one card away
      // depth: the centre card lifts off the ring; cards further round dim and soften like a shallow depth of field
      el.style.transform = `translate(-50%, -50%) translateZ(${-R}px) rotateY(${a}rad) translateZ(${R + front * 70}px)`;
      el.style.filter = c > .97 ? '' : `brightness(${(.72 + .28 * c).toFixed(3)}) blur(${((1 - c) * 2.2).toFixed(2)}px)`;
      el.style.setProperty('--d', front.toFixed(3));   // CSS reads this for depth shadows
      el.style.opacity = clamp(c * 2.2 - .2, 0, 1);   // fade before a card turns edge-on
      el.style.visibility = c > 0 ? '' : 'hidden';   // back half: no paint, no clicks
    });
    if (!tk.drag) {                    // tech row drifts on its own; after a swipe it eases back to the drift, in the swipe's direction
      tk.vel += ((reduce ? 0 : tk.dir * 30) - tk.vel) * (1 - Math.exp(-3 * dt));
      tk.off += tk.vel * dt;
    }
    row.style.transform = `translateX(${mod(tk.off, half) - half}px)`;
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    tick(Math.min(.05, (now - last) / 1000)); last = now;
  }

  size(); tick(0);                     // place the cards before the first paint
  on(window, 'resize', size);
  on(film, 'change', () => { size(); tick(0); });   // switch layout at once, even while off screen
  document.fonts?.ready.then(() => { if (!ac.signal.aborted) size(); });    // capsule widths change once Bebas Neue arrives
  const io = new IntersectionObserver(([en]) => {
    if (en.isIntersecting === running) return;
    running = en.isIntersecting;
    if (running) { last = performance.now(); raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf);
  });
  io.observe(section);

  return () => { ac.abort(); io.disconnect(); cancelAnimationFrame(raf); running = false; };
}
