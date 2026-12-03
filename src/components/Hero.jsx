import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, CodeXml, MessageSquareText, PenTool, Rocket } from 'lucide-react';
import D from '../data.js';
import initSwarm from '../lib/swarm.js';
import { plural, reduce } from '../lib/util.js';
import WinBar from './Window.jsx';

const STEPS = [
  [MessageSquareText, 'You tell us your idea', 'A short form, about 2 minutes'],
  [PenTool, 'We design it', 'You approve the look first'],
  [CodeXml, 'We build it', 'Preview links along the way'],
  [Rocket, 'It goes live', 'On your domain, and we stay around'],
];

// lights each step in turn so a first-time visitor reads "idea → design → build → live" at a glance
function Flow() {
  const [cur, setCur] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setCur(c => (c + 1) % STEPS.length), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <ol className="flow">
      {STEPS.map(([I, title, sub], i) => (
        <li key={title} className={reduce ? 'done' : i === cur ? 'on' : i < cur ? 'done' : ''}>
          <span className="fi" aria-hidden="true"><I /></span><div><b>{title}</b><small>{sub}</small></div>
        </li>
      ))}
    </ol>
  );
}

export default function Hero() {
  const canvas = useRef(null);
  useLayoutEffect(() => initSwarm(canvas.current), []);

  return (
    <header className="hero">
      <canvas id="swarm" ref={canvas} aria-hidden="true"></canvas>
      <div className="wrap">
        <nav aria-label="Main" className="flex items-center justify-between py-5">
          <a href="#" className="inline-flex flex-col items-center leading-[.8] no-underline" aria-label="ATWorks home">
            <span className="script relative z-[1] text-[2.9rem] text-ink">AT</span>
            <b className="-mt-[.3em] font-ind text-[2.7rem] font-normal leading-[normal] tracking-[.03em] text-venice">WORKS</b>
          </a>
          <ul className="flex list-none gap-7 font-semibold max-[861px]:hidden">
            <li><a href="#services" className="no-underline">Services</a></li>
            <li><a href="#work" className="no-underline">Work</a></li>
            <li><a href="#how" className="no-underline">Process</a></li>
          </ul>
          <a href="#start" className="btn alt">Start a project</a>
        </nav>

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
            <div className="stack">
              <div className="win blue studio">
                <WinBar title="STUDIO.EXE" />
                <div className="win-body">
                  <h2 className="ind">Your site in 4 steps</h2>
                  <Flow />
                </div>
              </div>
            </div>
            <p className="script mt-[18px] text-right text-[1.6rem] text-venice">no middlemen, just us <ArrowDown /></p>
          </div>
        </div>
      </div>
    </header>
  );
}
