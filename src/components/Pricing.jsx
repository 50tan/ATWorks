import D from '../data.js';

// no hooks on purpose: the buttons stay plain #start links, and onPick tells the form which tier was clicked
export default function Pricing({ onPick }) {
  const { tiers, addon, terms } = D.pricing;
  return (
    <section id="pricing" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <p className="script reveal text-[2rem] text-venice">What it costs</p>
        <h2 className="ind reveal">Pricing</h2>
        <ol className="tl">
          {tiers.map(t => (
            <li className="entry" key={t.id}>
              <p className="when">
                <small>Launch price</small>
                {t.launch}
                <small>Regular from {t.regular}</small>
              </p>
              <div className={t.recommended ? 'win tier best' : 'win tier'}>
                <div className="win-body">
                  <h3>{t.name}</h3>
                  {t.recommended && <p className="badge">Recommended</p>}
                  <ul>{t.includes.map(i => <li key={i}>{i}</li>)}</ul>
                  {t.note && <p>{t.note}</p>}
                  <a className={t.recommended ? 'btn' : 'btn alt'} href="#start" data-plan={t.id}
                     aria-label={`Choose this plan: ${t.name}`} onClick={() => onPick?.(t.name)}>Choose this plan</a>
                </div>
              </div>
            </li>
          ))}
          <li className="entry">
            <p className="when">
              <small>Add-on</small>
              {addon.price}
              <small>{addon.priceNote}</small>
            </p>
            <div>
              <h3>{addon.name}</h3>
              <p className="sub">{addon.text}</p>
            </div>
          </li>
        </ol>
        <h3 className="ind text-[1.8rem]">Terms</h3>
        <ul className="terms">{terms.map(t => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  );
}
