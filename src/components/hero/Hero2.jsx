import { useEffect, useRef } from 'react';
import { reduce } from '../../lib/util.js';
import { HeroCopy, STEPS, Tagline } from './HeroCopy.jsx';
import './hero.css';

// Variant 2 "Horizon": a canvas-drawn perspective grid rolling toward a sun, with step windows floating at three depths.
// The loop pauses off-screen and in hidden tabs; reduced motion draws one still frame.
function useGrid(ref) {
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d');
    const css = getComputedStyle(document.documentElement);
    const venice = css.getPropertyValue('--venice').trim(), merino = css.getPropertyValue('--merino').trim();
    let w = 0, h = 0, raf = 0, on = true, t0 = performance.now();
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    const draw = now => {
      const hz = h * .46, scroll = reduce ? 0 : ((now - t0) / 2600) % 1;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = merino; ctx.beginPath(); ctx.arc(w / 2, hz, h * .24, Math.PI, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = venice; ctx.lineWidth = 2;
      ctx.globalAlpha = .55;
      for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(w / 2, hz); ctx.lineTo(w / 2 + i * w * .17, h); ctx.stroke(); }
      for (let k = 0; k < 9; k++) { const p = (k + scroll) / 9, y = hz + (h - hz) * p * p; ctx.globalAlpha = .25 + .5 * p; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      ctx.globalAlpha = 1; ctx.fillStyle = venice; ctx.fillRect(0, hz - 1, w, 3);
    };
    const loop = now => { draw(now); raf = on && !document.hidden ? requestAnimationFrame(loop) : 0; };
    const kick = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };
    size(); draw(performance.now());
    const ro = new ResizeObserver(() => { size(); draw(performance.now()); }); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; kick(); }); io.observe(cv);
    document.addEventListener('visibilitychange', kick);
    kick();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', kick); };
  }, [ref]);
}

export default function Hero2() {
  const cv = useRef(null);
  useGrid(cv);
  return (
    <header className="hero hv">
      <div className="wrap">
        <div className="hero-grid">
          <HeroCopy />
          <div>
            <div className="horizon">
              <canvas ref={cv} aria-hidden="true"></canvas>
              <ol className="hv-steps floaters">{STEPS.map(([n, t], i) => <li key={n} className={'fl f' + i}><b>{n}</b><strong>{t}</strong></li>)}</ol>
            </div>
            <Tagline />
          </div>
        </div>
      </div>
    </header>
  );
}
