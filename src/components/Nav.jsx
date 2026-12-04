import { useEffect, useState } from 'react';

// stays on screen; clear over the top of the hero, frosted once the page moves so it reads over any section
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);   // phone menu
  useEffect(() => {
    const check = () => setScrolled(scrollY > 8);
    check();
    addEventListener('scroll', check, { passive: true });
    return () => removeEventListener('scroll', check);
  }, []);

  return (
    <div className={`site-nav fixed inset-x-0 top-0 z-[8] ${scrolled ? 'scrolled' : ''}`}>
      <nav aria-label="Main" className="wrap flex h-[var(--nav-h)] items-center justify-between">
        <a href="#" className="inline-flex flex-col items-center leading-[.8] no-underline" aria-label="ATWorks home">
          <span className="script relative z-[1] text-[2.9rem] text-ink">AT</span>
          <b className="-mt-[.3em] font-ind text-[2.7rem] font-normal leading-[normal] tracking-[.03em] text-venice">WORKS</b>
        </a>
        <ul id="nav-links" className={`navlinks list-none font-semibold ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
          <li><a href="#services" className="no-underline">Services</a></li>
          <li><a href="#pricing" className="no-underline">Pricing</a></li>
          <li><a href="#how" className="no-underline">Process</a></li>
        </ul>
        <div className="flex items-center gap-3">
          <button type="button" className="menu-btn btn alt sm" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(o => !o)}>{open ? 'Close' : 'Menu'}</button>
          <a href="#start" className="btn alt">Start a project</a>
        </div>
      </nav>
    </div>
  );
}
