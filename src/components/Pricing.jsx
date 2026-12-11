import { Check } from 'lucide-react';
import D from '../data.js';

// no hooks on purpose: the buttons stay plain #start links, and onPick tells the form which tier was clicked
export default function Pricing({ onPick }) {
  const { tiers, shared, addon, search, terms } = D.pricing;
  return (
    <section id="pricing">
      <div className="wrap">
        <p className="eyebrow reveal text-venice">What it costs</p>
        <h2 className="ind reveal">Pricing</h2>
        <ul className="plans">
          {tiers.map(t => (
            <li className={t.recommended ? 'win plan best' : 'win plan'} key={t.id}>
              <div className="plan-top">
                <p className="plan-name">{t.name}</p>
                {t.recommended && <p className="badge">Recommended</p>}
              </div>
              <h3>{t.headline}</h3>
              <p className="sub">{t.text}</p>
              <a className={t.recommended ? 'btn' : 'btn alt'} href="#start" data-plan={t.id}
                 aria-label={`Choose this plan: ${t.name}`} onClick={() => onPick?.(t.name)}>Choose this plan</a>
              <p className="price"><b>{t.price}</b></p>
              <ul className="feats">
                {[...t.includes, ...shared].map(i => <li key={i}><Check size={18} aria-hidden="true" />{i}</li>)}
              </ul>
              {t.note && <p className="fine">{t.note}</p>}
            </li>
          ))}
        </ul>
        <div className="win addon">
          <div>
            <h3>{addon.name}</h3>
            <p>{addon.text}</p>
          </div>
          <p className="price"><b>{addon.price}</b></p>
        </div>
        <h3 className="ind text-[1.8rem]">Search visibility</h3>
        {search.map(s => (
          <div className="win addon" key={s.id}>
            <div>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </div>
            <p className="price"><b>{s.price}</b> {s.priceNote}</p>
          </div>
        ))}
        <h3 className="ind text-[1.8rem]">Terms</h3>
        <ul className="terms">{terms.map(t => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  );
}
