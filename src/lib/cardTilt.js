/* contact card, like armar.site's: eases toward the pointer, sways when idle, tumbles in once, flips by adding 180deg.
   The shine (--mx/--my) is read off the same smoothed tilt, so it glides with the card instead of jumping to the cursor. */
import { reduce } from './util.js';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export default function initCardTilt({ scene, card, isFlipped }) {
  if (reduce) return () => {};     // CSS shows the card flat; flipping uses the reduced-motion rule
  const ac = new AbortController(), on = (el, ev, fn) => el.addEventListener(ev, fn, { signal: ac.signal });
  const cs = { rx: 62, ry: -24, ty: 60, o: 0 }, ct = { rx: 0, ry: 0 };   // current (starts tumbled away) and target
  let pointer = false, lastTouch = 0, raf = 0, visible = false;
  card.style.opacity = 0;

  on(scene, 'pointermove', e => {
    const r = card.getBoundingClientRect();
    const px = clamp((e.clientX - r.left) / r.width, 0, 1), py = clamp((e.clientY - r.top) / r.height, 0, 1);
    ct.rx = (.5 - py) * 22; ct.ry = (px - .5) * 28; pointer = true; lastTouch = performance.now();
  });
  on(scene, 'pointerleave', () => { ct.rx = 0; ct.ry = 0; pointer = false; });

  const frame = t => {
    raf = 0;
    const flipped = isFlipped(), fy = flipped ? 180 : 0;
    if (!pointer && t - lastTouch > 2200) {   // idle: slow sway while face up, settle flat when turned over
      if (flipped) { ct.rx = 0; ct.ry = 0; } else { ct.rx = Math.sin(t / 1700) * 5; ct.ry = Math.cos(t / 2100) * 9; }
    }
    cs.rx += (ct.rx - cs.rx) * .07; cs.ry += (ct.ry + fy - cs.ry) * .07; cs.ty += (0 - cs.ty) * .07; cs.o += (1 - cs.o) * .08;
    card.style.transform = `translateY(${cs.ty.toFixed(1)}px) rotateX(${cs.rx.toFixed(2)}deg) rotateY(${cs.ry.toFixed(2)}deg)`;
    card.style.opacity = cs.o.toFixed(3);
    card.style.setProperty('--mx', (clamp(.5 + (cs.ry - fy) / 28, 0, 1) * 100).toFixed(1) + '%');
    card.style.setProperty('--my', (clamp(.5 - cs.rx / 22, 0, 1) * 100).toFixed(1) + '%');
    if (visible) raf = requestAnimationFrame(frame);
  };
  // runs only while the card is on screen
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(frame);
  }, { rootMargin: '0px 0px -12% 0px' });
  io.observe(scene);

  return () => { ac.abort(); io.disconnect(); cancelAnimationFrame(raf); };
}
