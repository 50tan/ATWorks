import { useState } from 'react';
import { Download, FileText, Mail, MessageCircle } from 'lucide-react';
import D from '../data.js';
import WinBar from './Window.jsx';

export const waUrl = D.whatsapp ? 'https://wa.me/' + D.whatsapp.replace(/\D/g, '') : '';
const FIELDS = ['name', 'email', 'phone', 'business', 'services', 'plan', 'budget', 'timeline', 'message', 'references'];
const label = 'grid gap-1 font-semibold';
const row2 = 'grid grid-cols-[1fr_1fr] gap-3.5 max-[521px]:grid-cols-[1fr]';

export const mailBody = f => FIELDS.map(k => `${k[0].toUpperCase() + k.slice(1)}: ${f.get(k) || '-'}`).join('\n');

// requirements form: FormSubmit when contactEmail is set, else opens the visitor's email app
function RequirementsForm({ plan, onPlanChange }) {
  const [error, setError] = useState('');

  function submit(e) {
    const form = e.currentTarget;
    const picked = [...form.querySelectorAll('.picks input:checked')].map(i => i.value);
    form.elements.services.value = picked.join(', ') || 'Not specified';
    const bad = [...form.querySelectorAll('[required]')].find(i => !i.checkValidity());
    if (bad) { e.preventDefault(); setError(`Please fill in: ${bad.closest('label').firstChild.textContent.trim()}`); bad.focus(); return; }
    setError('');
    if (D.contactEmail) return;                       // normal POST to FormSubmit
    e.preventDefault();
    const f = new FormData(form), body = mailBody(f);
    location.href = `mailto:${D.publicEmail}?subject=${encodeURIComponent('Project request from ' + f.get('name'))}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="grid gap-[18px]" method="POST" noValidate onSubmit={submit}
          action={D.contactEmail ? 'https://formsubmit.co/' + encodeURIComponent(D.contactEmail) : undefined}>
      <input type="hidden" name="_subject" value="New ATWorks project request" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value={location.origin + location.pathname + '#thanks'} />
      <input type="text" name="_honey" className="absolute -left-[9999px]" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input type="hidden" name="services" defaultValue="" />
      <fieldset className="grid gap-2.5 border-0">
        <legend className="font-semibold">What do you need? <small>(pick any)</small></legend>
        <div className="picks flex flex-wrap gap-2">
          {D.services.map(s => <label key={s.id}><input type="checkbox" value={s.title} data-id={s.id} /><span>{s.title}</span></label>)}
          <label><input type="checkbox" value="Something else" /><span>Something else</span></label>
        </div>
      </fieldset>
      <div className={row2}>
        <label className={label}>Your name <input name="name" required autoComplete="name" /></label>
        <label className={label}>Email <input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className={row2}>
        <label className={label}><span>Phone / WhatsApp <small>(optional)</small></span><input name="phone" type="tel" autoComplete="tel" /></label>
        <label className={label}><span>Business / project <small>(optional)</small></span><input name="business" autoComplete="organization" /></label>
      </div>
      <label className={label}>Plan
        <select name="plan" value={plan} onChange={e => onPlanChange?.(e.target.value)}>
          <option value="">Not sure yet</option>
          {D.pricing.tiers.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
        </select>
      </label>
      <div className={row2}>
        <label className={label}>Budget <select name="budget">{D.budgets.map(b => <option key={b}>{b}</option>)}</select></label>
        <label className={label}>Timeline <select name="timeline">{D.timelines.map(t => <option key={t}>{t}</option>)}</select></label>
      </div>
      <label className={label}>Describe your project <textarea name="message" required placeholder="What should the site do? Who is it for? Pages or features you have in mind?"></textarea></label>
      <label className={label}><span>Reference sites you like <small>(optional)</small></span><input name="references" placeholder="Links to sites you like the look of" /></label>
      <p className="min-h-[1.4em] font-semibold text-[#b3261e]" role="alert">{error}</p>
      <button className="btn" type="submit">Send requirements</button>
    </form>
  );
}

// CONTACT.TXT as a business card: tap to flip; front is the pitch, back holds the contact links
function ContactCard() {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard?.writeText(D.publicEmail).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); });
  const t = flipped ? 0 : -1, f = flipped ? -1 : 0; // keep only the visible face's controls tabbable
  return (
    <div className="reveal">{/* static className: React must not overwrite the 'in' class the reveal observer adds */}
    <div className={'bcard' + (flipped ? ' flipped' : '')}>
      <div className="bcard-flip" onClick={e => { if (!e.target.closest('a,button')) setFlipped(x => !x); }}>
        <div className="bcard-face front" aria-hidden={flipped}>
          <div className="bc-top"><span>CONTACT.TXT</span>{D.whatsapp && <span>+{D.whatsapp}</span>}</div>
          <p className="script bc-big">Rather just talk?</p>
          <p className="bc-role">You'll be talking to the people who write the code.</p>
          <div className="bc-bot"><span>{D.location}</span><span>{D.publicEmail}</span></div>
        </div>
        <div className="bcard-face back" aria-hidden={!flipped}>
          <img className="bc-qr" src="/contact-qr.svg" alt="QR code that saves the ATWorks contact" width="120" height="120" />
          <div className="bc-save">
            <p className="bc-big sm">Scan to save our contact.</p>
            <p className="bc-role">ATWorks · {D.publicEmail}</p>
            <a className="line" tabIndex={t} href="/contact.vcf" download="ATWorks.vcf"><Download />Download .vcf</a>
          </div>
        </div>
      </div>
      <div className="bc-links">
        <a className="line" href={`mailto:${D.publicEmail}`}><Mail />{D.publicEmail}</a>
        {waUrl && <a className="line" href={waUrl} target="_blank" rel="noopener"><MessageCircle />Chat on WhatsApp</a>}
        <a className="line" href="#start"><FileText />Or send the requirements form</a>
        <button type="button" className="btn alt sm" onClick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy email'}</button>
      </div>
      {D.hours && <p data-info>{D.hours}</p>}
      <button type="button" className="bcard-hint" tabIndex={f} aria-pressed={flipped} onClick={() => setFlipped(x => !x)}>
        {flipped ? 'Tap the card to turn it back.' : 'Tap the card to turn it over.'}
      </button>
    </div>
    </div>
  );
}

export default function Start({ plan = '', onPlanChange }) {
  return (
    <section id="start" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <p className="script reveal text-[2rem] text-venice">Let's build something</p>
        <h2 className="ind reveal">Send Your Requirements</h2>
        <div className="grid grid-cols-[1.4fr_1fr] items-start gap-9 max-[861px]:grid-cols-[minmax(0,1fr)]">
          <div className="win req reveal">
            <WinBar title="REQUIREMENTS.TXT" />
            <div className="win-body"><RequirementsForm plan={plan} onPlanChange={onPlanChange} /></div>
          </div>

          <ContactCard />
        </div>
      </div>
    </section>
  );
}
