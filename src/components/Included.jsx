import { useState } from 'react';
import D from '../data.js';

// a centred timeline: filter buttons, then one entry per service, alternating sides of the rail
export default function Included() {
  const [active, setActive] = useState('All');
  const items = D.services.filter(s => s.includes?.length);
  if (!items.length) return null;
  const filters = ['All', ...new Set(items.map(s => s.group))];
  return (
    <section id="included" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <p className="script reveal text-[2rem] text-venice">In the box</p>
        <h2 className="ind reveal">What's Included</h2>
        <div className="chips reveal" role="group" aria-label="Filter services">
          {filters.map(f => <button type="button" className="chip" key={f} aria-pressed={f === active} onClick={() => setActive(f)}>{f}</button>)}
        </div>
        <ol className="tl">
          {items.filter(s => active === 'All' || s.group === active).map(s => (
            <li className="entry" key={s.id}>
              <div className="entry-body">
                <p className="when">{s.group}</p>
                <h3>{s.title}</h3>
                <p className="sub">{s.text}</p>
                <ul>{s.includes.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
