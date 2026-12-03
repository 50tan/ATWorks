import { useEffect, useState } from 'react';
import D from '../data.js';

// a centred timeline: filter buttons, then one entry per service, alternating sides of the rail
export default function Included() {
  const [active, setActive] = useState('All');
  // fade each entry in once; .in is never removed, so scrolling back up leaves it visible
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.entry-body:not(.in)').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [active]);
  // rail fill ends at the middle of the screen, both scrolling down and back up
  useEffect(() => {
    const tl = document.querySelector('.tl');
    if (!tl) return;
    let raf = 0;
    const update = () => { raf = 0; const r = tl.getBoundingClientRect(); tl.style.setProperty('--fill', Math.min(1, Math.max(0, (innerHeight / 2 - r.top) / (r.height - 24)))); };
    const onScroll = () => { raf ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, [active]);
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
