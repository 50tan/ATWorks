import { useState } from 'react';
import D from '../data.js';
import { reduce, safeUrl } from '../lib/util.js';
import WinBar from './Window.jsx';

const TAGS = ['All', ...new Set(D.projects.flatMap(p => p.tags))];

// 3D tilt toward the pointer
const tilt = reduce ? {} : {
  onPointerMove: e => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg');
    el.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -14 + 'deg');
  },
  onPointerLeave: e => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  },
};

export const Tags = ({ tags }) => <div className="tags flex flex-wrap gap-1.5">{tags.map(t => <span key={t}>{t}</span>)}</div>;

export default function Work() {
  const [active, setActive] = useState('All');
  const list = D.projects.filter(p => active === 'All' || p.tags.includes(active));

  return (
    <section id="work" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <p className="script reveal text-[2rem] text-venice">Things we made</p>
        <h2 className="ind reveal">Our Builds</h2>
        <div className="chips reveal" role="group" aria-label="Filter builds">
          {TAGS.map(t => <button type="button" className="chip" key={t} aria-pressed={t === active} onClick={() => setActive(t)}>{t}</button>)}
        </div>
        <div className="work-cards reveal">
          {list.map(p => (
            <button type="button" className="win proj tilt" key={p.slug} aria-label={`Open ${p.title}`}
                    onClick={() => { location.hash = 'work/' + p.slug; }} {...tilt}>
              <WinBar title={p.year} />
              <div className="thumb">{safeUrl(p.image) ? <img src={p.image} alt="" loading="lazy" /> : <span className="ph">{p.title.split(' ')[0]}</span>}</div>
              <div className="win-body"><h3>{p.title}</h3><p>{p.summary}</p><Tags tags={p.tags} /></div>
            </button>
          ))}
          <a href="#start" className="win next"><div className="win-body"><p className="script">Your project could be next</p><span className="btn sm">Send requirements</span></div></a>
        </div>
      </div>
    </section>
  );
}
