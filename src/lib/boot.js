/* loading screen state, shared with swarm.js: the opaque cover (#boot, in index.html) and when the page counts as loaded.
   The swarm forms the AT above the cover, and on release calls leave() so the cover fades while the same grains scatter. */
import { reduce } from './util.js';

const MAX_WAIT = 12000;   // a slow image or font never holds the page hostage
export const cover = document.getElementById('boot');   // privacy, terms and 404 have none
export const loaded = Promise.race([
  Promise.all([document.readyState === 'complete' || new Promise(r => addEventListener('load', r, { once: true })), document.fonts?.ready]),
  new Promise(r => setTimeout(r, MAX_WAIT)),
]);
export const leave = () => { cover?.classList.add('leaving'); setTimeout(() => cover?.remove(), 1900); };   // CSS fades it over ~1.8s

if (cover) {
  setTimeout(() => cover.remove(), MAX_WAIT + 5000);   // last resort if the swarm never gets going
  if (reduce) loaded.then(() => cover.remove());       // no animation: just lift the cover
}
