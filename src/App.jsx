import { lazy, Suspense, useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import D from './data.js';
import { reduce } from './lib/util.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Pricing from './components/Pricing.jsx';
import Included from './components/Included.jsx';
import Work from './components/Work.jsx';
import Testimonials from './components/Testimonials.jsx';
import Faq from './components/Faq.jsx';
import How from './components/How.jsx';
import Start, { waUrl } from './components/Start.jsx';
import CtaBanner from './components/CtaBanner.jsx';
import Footer from './components/Footer.jsx';
import ProjectDialog from './components/ProjectDialog.jsx';

// ?hero=1|2|3 previews a 3D hero variant (own lazy chunk each); anything else renders the normal hero
const HEROES = {
  1: lazy(() => import('./components/hero/Hero1.jsx')),
  2: lazy(() => import('./components/hero/Hero2.jsx')),
  3: lazy(() => import('./components/hero/Hero3.jsx')),
};
const HeroPick = HEROES[new URLSearchParams(location.search).get('hero')] || Hero;

export default function App() {
  const [project, setProject] = useState(null);
  const [toast, setToast] = useState('');
  const [plan, setPlan] = useState('');   // pricing tier picked, shown in the form

  // hash routes: #work/<slug> opens the dialog, #thanks shows the toast
  useEffect(() => {
    const route = () => {
      const h = decodeURIComponent(location.hash);
      if (h.startsWith('#work/')) {
        const p = D.projects.find(x => x.slug === h.slice(6));
        if (p) setProject(p);
      }
      if (h === '#thanks') {
        setToast('Thanks! We got your requirements and will get back to you soon.');
        history.replaceState(null, '', location.pathname);
      }
    };
    route();
    // sections don't exist until React renders, so a plain #start / #work link needs scrolling by hand
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    addEventListener('hashchange', route);
    return () => removeEventListener('hashchange', route);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), 5000);
    return () => clearTimeout(id);
  }, [toast]);

  // reveal on scroll
  useEffect(() => {
    if (reduce) return;
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <Suspense fallback={<header className="hero"></header>}><HeroPick /></Suspense>
      <main>
        <Services />
        <Included />
        <Work />
        <Pricing onPick={setPlan} />
        <CtaBanner />
        <Testimonials />
        <How />
        <Faq />
        <Start plan={plan} onPlanChange={setPlan} />
      </main>
      <Footer />
      <ProjectDialog project={project} onClose={() => setProject(null)} />
      {waUrl && (
        <a className="wa" href={waUrl} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <MessageCircle className="lucide-message-circle" /><Phone className="lucide-phone" />
        </a>
      )}
      <div className="toast" role="status" style={{ display: toast ? 'block' : 'none' }}>{toast}</div>
    </>
  );
}
