import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { safeUrl } from '../lib/util.js';
import { Tags } from './Work.jsx';
import WinBar from './Window.jsx';

// project detail dialog, deep-linkable as #work/<slug>
export default function ProjectDialog({ project: p, onClose }) {
  const dlg = useRef(null);

  useEffect(() => {
    if (p && !dlg.current.open) dlg.current.showModal();
  }, [p]);

  const close = () => { if (dlg.current.open) dlg.current.close(); };
  const closed = () => {
    if (location.hash.startsWith('#work/')) history.replaceState(null, '', '#work');
    onClose();
  };
  const link = safeUrl(p?.link);

  return (
    <dialog ref={dlg} className="win" aria-labelledby="proj-title" onClose={closed}
            onClick={e => { if (e.target === dlg.current || e.target.closest('[data-close]')) close(); }}>
      <WinBar title="PROJECT.EXE">
        <button type="button" aria-label="Close" onClick={close}><X /></button>
      </WinBar>
      <div className="win-body">
        {p && <>
          {safeUrl(p.image) && <img src={p.image} alt={`Screenshot of ${p.title}`} style={{ border: '3px solid var(--venice)' }} />}
          <h3 id="proj-title">{p.title}</h3>
          <Tags tags={p.tags} />
          <p>{p.details || p.summary}</p>
          {p.stack?.length ? <p><b>Built with:</b> {p.stack.join(' · ')}</p> : null}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            {link && <a className="btn" href={link} target="_blank" rel="noopener">Visit live site <ArrowUpRight /></a>}
            <a className="btn alt" href="#start" data-close>Want something like this?</a>
          </div>
        </>}
      </div>
    </dialog>
  );
}
