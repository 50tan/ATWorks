import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

globalThis.matchMedia ??= () => ({ matches: false });
globalThis.location ??= { origin: 'http://localhost', pathname: '/' };   // Start.jsx reads it while rendering

// a fresh server per call, so data overrides apply before the component module is evaluated
async function render(path, data = {}) {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'silent' });
  try {
    Object.assign((await server.ssrLoadModule('/src/data.js')).default, data);
    return renderToStaticMarkup(createElement((await server.ssrLoadModule(path)).default));
  } finally { await server.close(); }
}

test('included: lists items, skips services without any', async () => {
  const html = await render('/src/components/Included.jsx', { services: [
    { id: 'a', title: 'Has Items', includes: ['First thing'] },
    { id: 'b', title: 'Empty List', includes: [] },
    { id: 'c', title: 'No Field' },
  ] });
  assert.match(html, /<details[^>]*>.*Has Items.*First thing/s);
  assert.doesNotMatch(html, /Empty List|No Field/);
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

test('banner and footer: no WhatsApp when number is empty', async () => {
  for (const p of ['/src/components/CtaBanner.jsx', '/src/components/Footer.jsx']) {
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
  for (const href of ['#services', '#work', '#how', '#faq', '#start', '/privacy/', '/terms/']) assert.ok(html.includes(`href="${href}"`), href);
});
