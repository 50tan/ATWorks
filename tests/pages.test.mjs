import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = p => readFileSync(new URL('../dist/' + p, import.meta.url), 'utf8');

test('every entry is built, including the app', () => {
  assert.match(page('index.html'), /id="root"/);
  for (const p of ['privacy/index.html', 'terms/index.html', '404.html']) {
    const html = page(p);
    assert.match(html, /<link rel="stylesheet"[^>]*href="\/assets\//, p);
    assert.doesNotMatch(html, /href="#|class="[^"]*\breveal\b/, p);
    assert.match(html, /href="\/"/, p);
  }
});

test('privacy names the processors', () => {
  for (const word of ['FormSubmit', 'WhatsApp', 'Meta', 'Vercel', 'Google Fonts', 'atworks101@gmail.com'])
    assert.ok(page('privacy/index.html').includes(word), word);
});
