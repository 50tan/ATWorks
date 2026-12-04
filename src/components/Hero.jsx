import { useLayoutEffect, useRef } from 'react';
import D from '../data.js';
import initSwarm from '../lib/swarm.js';
import { plural, reduce } from '../lib/util.js';
import WinBar from './Window.jsx';
import './hero.css';

const STEPS = [
  ['01', 'You tell us your idea', 'A short form, about 2 minutes'],
  ['02', 'We design it', 'You approve the look first'],
  ['03', 'We build it', 'Preview links along the way'],
  ['04', 'It goes live', 'On your domain, and we stay around'],
];

// two looks to compare: /?terminal=glass (default) or /?terminal=solid. Once one is picked, delete the other's CSS in hero.css and this line.
const LOOK = typeof location !== 'undefined' && new URLSearchParams(location.search).get('terminal') === 'solid' ? 'solid' : 'glass';

// pointer-driven 3D tilt with layered depth (after Aceternity's 3D card).
// Touch devices get a slow automatic sway instead (CSS); reduced motion gets a still pose.
export default function Hero() {
  const body = useRef(null), canvas = useRef(null);
  useLayoutEffect(() => initSwarm(canvas.current), []);
  const move = e => {
    if (reduce || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    body.current.style.setProperty('--ry', `${x * 26}deg`);
    body.current.style.setProperty('--rx', `${-y * 18}deg`);
  };
  return (
    <header className="hero hv" onPointerMove={move}>
      <canvas id="swarm" ref={canvas} aria-hidden="true"></canvas>
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <h1 className="leading-[.9] text-venice">
              <span className="script block text-[clamp(3rem,6vw,5rem)] text-ink">Need a website?</span>
              <span className="ind block text-[clamp(4rem,9vw,7.5rem)]">We build it.</span>
            </h1>
            <p className="mt-[18px] mb-7 max-w-[36ch] text-[1.2rem] font-medium">ATWorks designs and builds <strong>websites, portfolios and web apps</strong> for small businesses, creators and startups. Tell us what you need, and we take it from idea to a live site.</p>
            <div className="flex flex-wrap gap-[18px]"><a href="#start" className="btn">Tell us your idea</a><a href="#work" className="btn alt">See our builds</a></div>
            <div className="mt-8 flex flex-wrap items-center gap-2.5 font-ind text-[1.1rem] tracking-[.08em]">
              <span>{plural(D.services.length, 'service')}</span>
              <span className="shrink-0 grow-0 basis-[50px] border-0 border-t-[3px] border-dotted border-venice"></span>
              <span>{plural(D.projects.length, 'build')} shipped</span>
              <span className="shrink-0 grow-0 basis-[50px] border-0 border-t-[3px] border-dotted border-venice"></span>
              <span>Direct line to the devs</span>
            </div>
          </div>
          <div>
            <div className="tilt"><div className="tilt-body" ref={body}>
              <div className="tilt-plate" aria-hidden="true"></div>
              <div className={`term term-${LOOK} tilt-win`}>
                <WinBar title="atworks, zsh" />
                <div className="term-body">
                  <h2 className="term-h">Your site in 4 steps</h2>
                  <p className="term-cmd"><span>$</span> atworks new site</p>
                  <ol className="term-steps">{STEPS.map(([n, t, s], i) => <li key={n} style={{ '--i': i }}><span className="ok" aria-hidden="true">✔</span><b>{n}</b><div><strong>{t}</strong><small>{s}</small></div></li>)}</ol>
                  <p className="term-cmd"><span>$</span> <i className="cursor" aria-hidden="true"></i></p>
                </div>
              </div>
              <span className="tilt-chip c1" aria-hidden="true">idea</span>
              <span className="tilt-chip c2" aria-hidden="true">design</span>
              <span className="tilt-chip c3" aria-hidden="true">live</span>
            </div></div>
            <p className="script mt-[18px] text-right text-[1.6rem] text-venice">no middlemen, just us</p>
          </div>
        </div>
      </div>
    </header>
  );
}
