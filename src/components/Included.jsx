import D from '../data.js';

export default function Included() {
  const list = D.services.filter(s => s.includes?.length);
  if (!list.length) return null;
  return (
    <section id="included" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <p className="script reveal text-[2rem] text-venice">In the box</p>
        <h2 className="ind reveal">What's Included</h2>
        <div className="acc-grid reveal">
          {list.map(s => (
            <details className="win acc" key={s.id}>
              <summary>{s.title}</summary>
              <div className="win-body"><ul>{s.includes.map(i => <li key={i}>{i}</li>)}</ul></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
