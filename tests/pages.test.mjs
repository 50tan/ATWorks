import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import D from '../src/data.js';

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
  const lds = [...page('index.html').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  const svc = lds.find(o => o['@type'] === 'ProfessionalService'), faq = lds.find(o => o['@type'] === 'FAQPage');
  assert.equal(svc.name, 'ATWorks');
  assert.equal(svc.email, D.publicEmail);
  assert.equal(svc.telephone, '+' + D.whatsapp);
  assert.deepEqual(faq.mainEntity.map(q => [q.name, q.acceptedAnswer.text]), D.faq.map(f => [f.q, f.a]));
  assert.ok(existsSync(new URL('../dist/og.png', import.meta.url)));
  for (const p of ['index.html', 'privacy/index.html', 'terms/index.html'])
    assert.match(page(p), /<meta name="description" content="[^"]+"[\s\S]*<meta property="og:image" content="https:\/\/atworks\.co\.in\/og\.png"/, p);
});

test('no em dashes in site text', () => {
  const src = ['data.js', ...readdirSync(new URL('../src/components/', import.meta.url), { recursive: true }).filter(f => /\.jsx?$/.test(f)).map(f => 'components/' + f.replaceAll(String.fromCharCode(92), '/'))]
    .map(f => ['src/' + f, readFileSync(new URL('../src/' + f, import.meta.url), 'utf8')]);
  const html = ['index.html', 'privacy/index.html', 'terms/index.html', '404.html'].map(p => [p, page(p)]);
  for (const [name, text] of [...src, ...html]) assert.doesNotMatch(text, /\u2014|&mdash;|\\u2014/, name);
});

test('privacy lists the plan', () => assert.match(page('privacy/index.html'), /services, plan and timeline/));

test('no-JS crawlers: static h1, services, prices and FAQ in the HTML, plus llms.txt', () => {
  const html = page('index.html'), root = html.slice(html.indexOf('<div id="root">'), html.indexOf('</div>', html.indexOf('<div id="root">')));
  assert.match(root, /<h1>/);
  for (const s of D.services) assert.ok(root.includes(s.title.replace('&', '&amp;')), s.title);
  for (const t of D.pricing.tiers) assert.ok(root.includes(t.price), t.price);
  for (const s of D.pricing.search) assert.ok(root.includes(s.price), s.name);
  for (const f of D.faq) assert.ok(root.includes(f.a), f.q);
  const llms = page('llms.txt');
  for (const f of D.faq) assert.ok(llms.includes(f.q) && llms.includes(f.a), f.q);
  assert.ok(llms.includes(D.publicEmail));
});

test('loading screen: cover is in the HTML, no inline style (CSP), and has a no-JS way out', () => {
  const html = page('index.html');
  assert.match(html, /<div id="boot" aria-hidden="true"><\/div>/);
  assert.doesNotMatch(html.slice(0, html.indexOf('</body>')), /<style|\sstyle="/);
  assert.match(html, /<noscript><link rel="stylesheet" href="\/noscript\.css"><\/noscript>/);
  assert.match(page('noscript.css'), /#boot\s*\{\s*display:\s*none/);
});

test('headers: Cloudflare _headers and vercel.json carry the same CSP and cache rules', () => {
  const csp = /Content-Security-Policy: (.+)/.exec(page('_headers'))[1];
  const vj = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.equal(vj.headers[0].headers.find(h => h.key === 'Content-Security-Policy').value, csp);
  assert.match(csp, /default-src 'self'/);
  assert.match(page('_headers'), /\/assets\/\*\s+Cache-Control: public, max-age=31536000, immutable/);
});
