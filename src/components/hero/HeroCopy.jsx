import D from '../../data.js';
import { plural } from '../../lib/util.js';

// identical copy + CTAs in every hero variant, so only the 3D treatment differs
export const STEPS = [
  ['01', 'You tell us your idea', 'A short form, about 2 minutes'],
  ['02', 'We design it', 'You approve the look first'],
  ['03', 'We build it', 'Preview links along the way'],
  ['04', 'It goes live', 'On your domain, and we stay around'],
];

export function HeroCopy() {
  return (
    <div>
      <h1 className="leading-[.9] text-venice">
        <span className="script block text-[clamp(3rem,6vw,5rem)] text-ink">Need a website?</span>
        <span className="ind block text-[clamp(4rem,9vw,7.5rem)]">We build it.</span>
      </h1>
      <p className="mt-[18px] mb-7 max-w-[36ch] text-[1.2rem] font-medium">ATWorks designs and builds <strong>websites, portfolios and web apps</strong> for small businesses, creators and startups. Tell us what you need, and we take it from idea to a live site.</p>
      <div className="flex flex-wrap gap-[18px]"><a href="#start" className="btn">Tell us your idea</a><a href="#work" className="btn alt">See our builds</a></div>
      <div className="mt-8 flex flex-wrap items-center gap-2.5 font-ind text-[1.1rem] tracking-[.08em]">
        <span>{plural(D.services.length, 'service')}</span>
        <span className="shrink-0 grow-0 basis-[50px] border-0 border-t-[3px] border-dotted border-venice"></span>
        <span>{plural(D.projects.length, 'build')} shipped</span>
        <span className="shrink-0 grow-0 basis-[50px] border-0 border-t-[3px] border-dotted border-venice"></span>
        <span>Direct line to the devs</span>
      </div>
    </div>
  );
}

export const Tagline = () => <p className="script mt-[18px] text-right text-[1.6rem] text-venice">no middlemen, just us</p>;
