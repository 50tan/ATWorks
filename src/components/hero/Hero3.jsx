import { useEffect, useRef } from 'react';
import { reduce } from '../../lib/util.js';
import { HeroCopy, STEPS, Tagline } from './HeroCopy.jsx';
import './hero.css';

// Variant 3 "Cube": a CSS 3D cube that spins by itself and tips with page scroll, one step per side.
export default function Hero3() {
  const scene = useRef(null);
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const update = () => { raf = 0; scene.current.style.setProperty('--sy', Math.min(scrollY, 900)); };
    const onScroll = () => { raf ||= requestAnimationFrame(update); };
    addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); };
  }, []);
  const face = ['front', 'right', 'back', 'left'];
  return (
    <header className="hero hv">
      <div className="wrap">
        <div className="hero-grid">
          <HeroCopy />
          <div>
            <div className="cube-scene" ref={scene}>
              <div className="cube-wrap"><div className="cube">
                {STEPS.map(([n, t, s], i) => <div key={n} className={'cf ' + face[i]}><b>{n}</b><strong>{t}</strong><small>{s}</small></div>)}
                <div className="cf top" aria-hidden="true"><b>AT</b></div>
                <div className="cf bottom" aria-hidden="true"></div>
              </div></div>
              <div className="cube-shadow" aria-hidden="true"></div>
            </div>
            <Tagline />
          </div>
        </div>
      </div>
    </header>
  );
}
