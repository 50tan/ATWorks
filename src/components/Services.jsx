import { useLayoutEffect, useRef, useState } from 'react';
import { siCss, siExpress, siFigma, siFirebase, siGit, siHtml5, siJavascript, siMongodb, siNextdotjs, siNodedotjs,
  siPostgresql, siReact, siSupabase, siTailwindcss, siTypescript, siVercel } from 'simple-icons';
import D from '../data.js';
import initCarousel from '../lib/carousel.js';
import ServiceIcon from './Icon.jsx';
import WinBar from './Window.jsx';

// repeated to at least 10 so the cylinder is closed with no gaps
const CARDS = Array.from({ length: Math.max(2, Math.ceil(10 / D.services.length)) }, () => D.services).flat();
const TECHS = D.technologies || [];
// logo per name in data.js technologies; a name missing here falls back to a text chip
const LOGOS = Object.fromEntries([['HTML', siHtml5], ['CSS', siCss], ['JavaScript', siJavascript], ['TypeScript', siTypescript],
  ['React', siReact], ['Next.js', siNextdotjs], ['Tailwind CSS', siTailwindcss], ['Node.js', siNodedotjs], ['Vercel', siVercel],
  ['Firebase', siFirebase], ['MongoDB', siMongodb], ['PostgreSQL', siPostgresql], ['Express', siExpress], ['Supabase', siSupabase],
  ['Git', siGit], ['Figma', siFigma]].map(([n, i]) => [n, i.path]));

export default function Services() {
  const section = useRef(null), stage = useRef(null), tech = useRef(null), row = useRef(null);
  const [reps, setReps] = useState(0);   // 0 = not measured yet: render one set of capsules

  // each half of the row must be wider than the widest window, or a gap shows at the wrap; +1 covers the web font loading narrower
  useLayoutEffect(() => {
    setReps(Math.ceil(Math.max(screen.width, innerWidth) / (row.current.scrollWidth || 1)) + 1);
  }, []);

  useLayoutEffect(() => {
    if (!reps) return;
    return initCarousel({ section: section.current, stage: stage.current, tech: tech.current, row: row.current, serviceCount: D.services.length });
  }, [reps]);

  return (
    <section id="services" ref={section}>
      <div className="wrap sc-head">
        <div>
          <p className="script reveal text-[2rem] text-venice">What we do</p>
          <h2 className="ind reveal">Swipe through our services</h2>
          <p className="intro reveal">Drag or swipe either way. Everything is designed, built and launched in-house.</p>
        </div>
      </div>
      <div className="sc-stage reveal" ref={stage} tabIndex={0} role="region" aria-label="Services carousel. Drag or use arrow keys.">
        <div className="sc-ring">
          {CARDS.map((s, i) => (
            <div className="sc-card" key={i} aria-hidden={i >= D.services.length ? true : undefined}>
              <div className="win svc">
                <WinBar title={s.exe || s.id.toUpperCase() + '.EXE'} />
                <div className="win-body">
                  <span className="ico" aria-hidden="true"><ServiceIcon name={s.icon} /></span><h3>{s.title}</h3><p>{s.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="tech reveal" ref={tech} role="group" aria-label="Technologies we use. Drag or scroll sideways.">
        <div ref={row}>
          {Array.from({ length: reps ? reps * 2 : 1 }, (_, k) => TECHS.map(t => (
            LOGOS[t]
              ? <svg className="logo" key={`${k}-${t}`} viewBox="0 0 24 24" role="img" aria-label={t} aria-hidden={k > 0 ? true : undefined}><title>{t}</title><path d={LOGOS[t]} /></svg>
              : <span className="chip" key={`${k}-${t}`} aria-hidden={k > 0 ? true : undefined}>{t}</span>
          )))}
        </div>
      </div>
    </section>
  );
}
