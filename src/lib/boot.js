/* loading screen state, shared with swarm.js: the opaque cover (#boot, in index.html) and when the page counts as loaded.
   The swarm forms the AT above the cover and calls leave(): the cover fades with the AT still formed, and only once it is gone
   does the swarm drop behind the hero's content and scatter. */
import { reduce } from './util.js';

const MAX_WAIT = 12000;   // a slow image or font never holds the page hostage
export const cover = document.getElementById('boot');   // privacy, terms and 404 have none
export const loaded = Promise.race([
  Promise.all([document.readyState === 'complete' || new Promise(r => addEventListener('load', r, { once: true })), document.fonts?.ready]),
  new Promise(r => setTimeout(r, MAX_WAIT)),
]);
export const COVER_MS = 1000;   // a little longer than the .9s background fade in index.css
export const leave = () => { cover?.classList.add('leaving'); setTimeout(() => cover?.remove(), COVER_MS); };

if (cover) {
  setTimeout(() => { cover.remove(); document.querySelector('.hero')?.classList.remove('booting'); }, MAX_WAIT + 5000);   // last resort if the swarm never gets going: show everything
  if (reduce) loaded.then(() => cover.remove());       // no animation: just lift the cover
}
