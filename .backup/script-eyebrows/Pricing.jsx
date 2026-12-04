import { Check } from 'lucide-react';
import D from '../data.js';

// no hooks on purpose: the buttons stay plain #start links, and onPick tells the form which tier was clicked
export default function Pricing({ onPick }) {
  const { tiers, shared, addon, terms } = D.pricing;
  return (
    <section id="pricing" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <p className="script reveal text-[2rem] text-venice">What it costs</p>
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
              <p className="price"><b>{t.launch}</b> launch price</p>
              <p className="was">Regular from {t.regular}</p>
              <ul className="feats">
                {[...t.includes, ...shared].map(i => <li key={i}><Check size={18} aria-hidden="true" />{i}</li>)}
              </ul>
              <p className="fine">{t.note ?? 'Launch price for the first 3 clients.'}</p>
            </li>
          ))}
        </ul>
        <div className="win addon">
          <div>
            <h3>{addon.name}</h3>
            <p>{addon.text}</p>
          </div>
          <p className="price"><b>{addon.price}</b> {addon.priceNote}</p>
        </div>
        <h3 className="ind text-[1.8rem]">Terms</h3>
        <ul className="terms">{terms.map(t => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  );
}
