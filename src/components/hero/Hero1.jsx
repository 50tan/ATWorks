import { useRef } from 'react';
import { reduce } from '../../lib/util.js';
import WinBar from '../Window.jsx';
import { HeroCopy, STEPS, Tagline } from './HeroCopy.jsx';
import './hero.css';

// Variant 1 "Float": pointer-driven 3D tilt with layered depth (after Aceternity's 3D card).
// Touch devices get a slow automatic sway instead (CSS), reduced motion gets a still pose.
export default function Hero1() {
  const body = useRef(null);
  const move = e => {
    if (reduce || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    body.current.style.setProperty('--ry', `${x * 26}deg`);
    body.current.style.setProperty('--rx', `${-y * 18}deg`);
  };
  return (
    <header className="hero hv" onPointerMove={move}>
      <div className="wrap">
        <div className="hero-grid">
          <HeroCopy />
          <div>
            <div className="tilt"><div className="tilt-body" ref={body}>
              <div className="tilt-plate" aria-hidden="true"></div>
              <div className="win blue tilt-win">
                <WinBar title="STUDIO.EXE" />
                <div className="win-body">
                  <h2 className="ind">Your site in 4 steps</h2>
                  <ol className="hv-steps">{STEPS.map(([n, t, s]) => <li key={n}><b>{n}</b><div><strong>{t}</strong><small>{s}</small></div></li>)}</ol>
                </div>
              </div>
              <span className="tilt-chip c1" aria-hidden="true">idea</span>
              <span className="tilt-chip c2" aria-hidden="true">design</span>
              <span className="tilt-chip c3" aria-hidden="true">live</span>
            </div></div>
            <Tagline />
          </div>
        </div>
      </div>
    </header>
  );
}
