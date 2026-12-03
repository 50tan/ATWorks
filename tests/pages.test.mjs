import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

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

test('seo files and structured data', () => {
  assert.match(page('robots.txt'), /Sitemap: https:\/\/atworks\.co\.in\/sitemap\.xml/);
  for (const u of ['/', '/privacy/', '/terms/']) assert.ok(page('sitemap.xml').includes(`<loc>https://atworks.co.in${u}</loc>`), u);
  const ld = JSON.parse(page('index.html').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual(ld, { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'ATWorks', url: 'https://atworks.co.in/', email: 'atworks101@gmail.com' });
});

test('no em dashes in site text', () => {
  const src = ['data.js', ...readdirSync(new URL('../src/components/', import.meta.url), { recursive: true }).filter(f => /\.jsx?$/.test(f)).map(f => 'components/' + f.replaceAll(String.fromCharCode(92), '/'))]
    .map(f => ['src/' + f, readFileSync(new URL('../src/' + f, import.meta.url), 'utf8')]);
  const html = ['index.html', 'privacy/index.html', 'terms/index.html', '404.html'].map(p => [p, page(p)]);
  for (const [name, text] of [...src, ...html]) assert.doesNotMatch(text, /\u2014|&mdash;|\\u2014/, name);
});

test('privacy lists the plan', () => assert.match(page('privacy/index.html'), /services, plan, budget and timeline/));
