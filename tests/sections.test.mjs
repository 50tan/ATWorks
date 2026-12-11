import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

globalThis.matchMedia ??= () => ({ matches: false });
globalThis.location ??= { origin: 'http://localhost', pathname: '/' };   // Start.jsx reads it while rendering

// a fresh server per call, so data overrides apply before the component module is evaluated
async function load(path) {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'silent' });
  try { return [await server.ssrLoadModule(path), (await server.ssrLoadModule('/src/data.js')).default]; }
  finally { await server.close(); }
}

// walks a React element tree, so a click handler can be called without a DOM
const findAll = (node, match) => Array.isArray(node) ? node.flatMap(n => findAll(n, match))
  : node?.props ? [...(match(node) ? [node] : []), ...findAll(node.props.children, match)] : [];

async function render(path, data = {}, props = {}) {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'silent' });
  try {
    Object.assign((await server.ssrLoadModule('/src/data.js')).default, data);
    return renderToStaticMarkup(createElement((await server.ssrLoadModule(path)).default, props));
  } finally { await server.close(); }
}

test('included: record entries with items, skips services without any', async () => {
  const html = await render('/src/components/Included.jsx', { services: [
    { id: 'a', group: 'Websites', title: 'Has Items', text: 'About it', includes: ['First thing'] },
    { id: 'b', group: 'Apps', title: 'Empty List', includes: [] },
    { id: 'c', group: 'Apps', title: 'No Field' },
  ] });
  assert.match(html, /<ol class="tl">.*Websites.*Has Items.*About it.*First thing/s);
  assert.doesNotMatch(html, /Empty List|No Field|>Apps</);
  assert.match(html, /aria-pressed="true"[^>]*>All</);
});

test('included: every real service has a group', async () => {
  const [, D] = await load('/src/data.js');
  assert.deepEqual([...new Set(D.services.map(s => s.group))], ['Websites', 'Apps', 'After launch']);
});

test('included: renders nothing when no service has items', async () => {
  assert.equal(await render('/src/components/Included.jsx', { services: [{ id: 'b', title: 'X' }] }), '');
});

test('testimonials and faq: nothing when empty or absent', async () => {
  for (const v of [[], undefined]) {
    assert.equal(await render('/src/components/Testimonials.jsx', { testimonials: v }), '');
    assert.equal(await render('/src/components/Faq.jsx', { faq: v }), '');
  }
});

test('testimonials: role is optional', async () => {
  const html = await render('/src/components/Testimonials.jsx', { testimonials: [{ quote: 'Good work', name: 'Asha' }] });
  assert.match(html, /Good work/);
  assert.match(html, /<figcaption><b>Asha<\/b><\/figcaption>/);
});

test('faq: one details per entry', async () => {
  const html = await render('/src/components/Faq.jsx', { faq: [{ q: 'Q one?', a: 'A one.' }, { q: 'Q two?', a: 'A two.' }] });
  assert.equal(html.match(/<details/g).length, 2);
  assert.match(html, /Q one\?.*A one\./s);
});

test('footer: no WhatsApp when number is empty', async () => {
  for (const p of ['/src/components/Footer.jsx']) {
    assert.match(await render(p, { whatsapp: '911234567890' }), /wa\.me\/911234567890/);
    assert.doesNotMatch(await render(p, { whatsapp: '' }), /wa\.me|WhatsApp/);
  }
});

test('location and hours: shown only when set', async () => {
  for (const p of ['/src/components/Start.jsx', '/src/components/Footer.jsx']) {
    const on = await render(p, { location: 'Testville', hours: 'Mon to Fri' });
    assert.match(on, /Testville/);
    assert.match(on, /Mon to Fri/);
    assert.doesNotMatch(await render(p, { location: '', hours: '' }), /data-info/);
  }
});

test('footer: legal and section links', async () => {
  const html = await render('/src/components/Footer.jsx');
  for (const href of ['#services', '#pricing', '#how', '#faq', '#start', '/privacy/', '/terms/']) assert.ok(html.includes(`href="${href}"`), href);
});

test('pricing: agreed figures, one recommended tier, add-on and terms', async () => {
  const html = await render('/src/components/Pricing.jsx');
  for (const text of ['₹12,000', '₹22,000', 'from ₹60,000', '₹2,000', 'up to 3 hours per month', '₹6,000', '₹8,000', '₹10,000', 'AEO', 'GEO',
    '50% advance', '2 revision rounds', 'domain, hosting and paid APIs', 'cannot guarantee rankings', 'Quoted after written scope'])
    assert.ok(html.includes(text), text);
  for (const text of ['first 3 clients', 'launch price', 'Regular from']) assert.ok(!html.includes(text), text);
  assert.equal(html.match(/>Recommended</g).length, 1);
});

test('pricing: each button passes its own tier', async () => {
  const [{ default: Pricing }] = await load('/src/components/Pricing.jsx');
  const picked = [];
  const buttons = findAll(Pricing({ onPick: v => picked.push(v) }), n => n.props['data-plan']);
  assert.deepEqual(buttons.map(b => [b.props['data-plan'], b.props.href]), [['portfolio', '#start'], ['business', '#start'], ['webapp', '#start']]);
  // the accessible name has to contain the visible text, so voice control can match it
  for (const b of buttons) assert.ok(b.props['aria-label'].startsWith(b.props.children), b.props['aria-label']);
  buttons.forEach(b => b.props.onClick());
  assert.deepEqual(picked, ['Portfolio / Landing Page', 'Business Website', 'Web App']);
});

test('form: shows the picked plan as selected', async () => {
  for (const plan of ['Portfolio / Landing Page', 'Business Website', 'Web App']) {
    const html = await render('/src/components/Start.jsx', {}, { plan });
    assert.match(html, new RegExp(`<option value="${plan}" selected="">`), plan);
  }
  assert.match(await render('/src/components/Start.jsx'), /<option value="" selected="">Not sure yet<\/option>/);
});

test('form: the plan reaches the email body', async () => {
  const [{ mailBody }] = await load('/src/components/Start.jsx');
  const form = new FormData();
  form.set('plan', 'Web App');
  assert.match(mailBody(form), /^Plan: Web App$/m);
});

test('faq: cost answer follows the configured price', async () => {
  const [, D] = await load('/src/data.js');
  assert.ok(D.faq.find(f => f.q === 'How much does it cost?').a.includes(D.pricing.tiers[0].price));
});
