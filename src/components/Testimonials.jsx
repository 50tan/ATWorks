import D from '../data.js';

export default function Testimonials() {
  const list = D.testimonials || [];
  if (!list.length) return null;
  return (
    <section id="testimonials" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <p className="script reveal text-[2rem] text-venice">Kind words</p>
        <h2 className="ind reveal">From Our Clients</h2>
        <div className="work-cards reveal">
          {list.map(t => (
            <figure className="win" key={t.name + t.quote}>
              <div className="win-body">
                <blockquote>{t.quote}</blockquote>
                <figcaption><b>{t.name}</b>{t.role && `, ${t.role}`}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
