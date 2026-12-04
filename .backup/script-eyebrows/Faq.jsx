import D from '../data.js';

export default function Faq() {
  const list = D.faq || [];
  if (!list.length) return null;
  return (
    <section id="faq">
      <div className="wrap">
        <p className="script reveal text-[2rem] text-venice">Before you ask</p>
        <h2 className="ind reveal">Questions</h2>
        <div className="faq-list reveal">
          {list.map(f => (
            <details className="win acc" key={f.q}>
              <summary>{f.q}</summary>
              <div className="win-body"><p>{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
