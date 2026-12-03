import D from '../data.js';
import { waUrl } from './Start.jsx';

const LINKS = [['#services', 'Services'], ['#work', 'Work'], ['#pricing', 'Pricing'], ['#how', 'Process'], ['#faq', 'FAQ'], ['#start', 'Start a project']];

export default function Footer() {
  return (
    <footer>
      <div className="wrap grid gap-5 font-medium">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="script" style={{ fontSize: '1.6rem' }}>ATWorks</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-5">
            {LINKS.map(([href, text]) => <a key={href} href={href}>{text}</a>)}
          </nav>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a href={`mailto:${D.publicEmail}`}>{D.publicEmail}</a>
          {waUrl && <a href={waUrl} target="_blank" rel="noopener">WhatsApp</a>}
          {D.location && <p data-info>{D.location}</p>}
          {D.hours && <p data-info>{D.hours}</p>}
        </div>
        <div className="flex flex-wrap justify-between gap-3">
          <span>© {new Date().getFullYear()} ATWorks</span>
          <span className="flex gap-5"><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></span>
        </div>
      </div>
    </footer>
  );
}
