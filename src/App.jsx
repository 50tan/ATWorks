import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import D from './data.js';
import { reduce } from './lib/util.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Pricing from './components/Pricing.jsx';
import Included from './components/Included.jsx';
import Testimonials from './components/Testimonials.jsx';
import Faq from './components/Faq.jsx';
import How from './components/How.jsx';
import Start, { waUrl } from './components/Start.jsx';
import Footer from './components/Footer.jsx';
import ProjectDialog from './components/ProjectDialog.jsx';

export default function App() {
  const [project, setProject] = useState(null);
  const [toast, setToast] = useState('');
  const [plan, setPlan] = useState('');   // pricing tier picked, shown in the form

  // Work section is hidden for now (re-add <Work /> and its nav/footer links once there are 3+ projects); the dialog still opens from #work/<slug>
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
      <Hero />
      <main>
        <Services />
        <Included />
        <Pricing onPick={setPlan} />
        <Testimonials />
        <How />
        <Start plan={plan} onPlanChange={setPlan} />
        <Faq />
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
