/* loading screen: the AT swarm forms over an opaque cover (#boot, in index.html) until the page has loaded,
   then the grains scatter into the hero and the cover fades out */
import initSwarm from './swarm.js';
import { reduce } from './util.js';

const MAX_WAIT = 12000;   // a slow image or font never holds the page hostage
const loaded = Promise.race([
  Promise.all([document.readyState === 'complete' || new Promise(r => addEventListener('load', r, { once: true })), document.fonts?.ready]),
  new Promise(r => setTimeout(r, MAX_WAIT)),
]);

export default function boot() {
  const el = document.getElementById('boot');
  if (!el) return;                       // privacy, terms and 404 have no loading screen
  const end = () => el.remove();
  setTimeout(end, MAX_WAIT + 5000);      // last resort if the swarm never gets going
  if (reduce) { loaded.then(end); return; }
  const swarm = initSwarm(el.querySelector('canvas'), {
    boot: true,
    onRelease: () => { el.classList.add('leaving'); setTimeout(() => { swarm(); end(); }, 1900); },   // CSS fades the cover over ~1.8s
  });
  loaded.then(swarm.done);
}
