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
