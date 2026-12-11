import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import D from './src/data.js';

// JSON-LD is generated from data.js so the FAQ and contact details never drift from the page.
const ld = [
  { '@type': 'ProfessionalService', name: 'ATWorks', url: D.siteUrl + '/', email: D.publicEmail,
    description: 'ATWorks is a two-person web studio. We design, build and launch websites, portfolios and web apps.',
    image: D.siteUrl + '/og.png', serviceType: D.services.map(s => s.title),
    ...(D.whatsapp && { telephone: '+' + D.whatsapp }) },
  ...(D.faq?.length ? [{ '@type': 'FAQPage',
    mainEntity: D.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
];
const jsonLd = () => ({
  name: 'jsonld',
  transformIndexHtml: (_html, ctx) => ctx.path !== '/index.html' ? [] : ld.map(o => ({
    tag: 'script', attrs: { type: 'application/ld+json' }, injectTo: 'head',
    children: JSON.stringify({ '@context': 'https://schema.org', ...o }).replaceAll('<', '\\u003c'), // keep "</script>" out of the data
  })),
});

const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const faq = D.faq || [];

// Crawlers that skip JavaScript (most AI crawlers) read this text from the HTML; React replaces it on first render.
const staticContent = () => ({
  name: 'static-content',
  transformIndexHtml: (html, ctx) => ctx.path !== '/index.html' ? html : html.replace('<div id="root"></div>', () => `<div id="root">
<h1>Need a website? We build it.</h1>
<p>${esc(ld[0].description)}</p>
<h2>Services</h2>
<ul>${D.services.map(s => `<li><strong>${esc(s.title)}</strong>: ${esc(s.text)}</li>`).join('')}</ul>
<h2>Pricing</h2>
<ul>${D.pricing.tiers.map(t => `<li><strong>${esc(t.name)}</strong>: ${esc(t.price)}. ${esc(t.includes.join(', '))}</li>`).join('')}${D.pricing.search.map(s => `<li><strong>${esc(s.name)}</strong>: ${esc(s.price)} ${esc(s.priceNote)}. ${esc(s.text)}</li>`).join('')}</ul>
${faq.length ? '<h2>Questions</h2>\n' + faq.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('') : ''}
<p>Contact: <a href="mailto:${esc(D.publicEmail)}">${esc(D.publicEmail)}</a></p>
</div>`),
  // llms.txt: the same facts as plain markdown for answer engines
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'llms.txt', source: [
      '# ATWorks', '', '> ' + ld[0].description, '', '## Services',
      ...D.services.map(s => `- ${s.title}: ${s.text}`), '', '## Pricing',
      ...D.pricing.tiers.map(t => `- ${t.name}: ${t.price}. ${t.includes.join(', ')}`),
      ...D.pricing.search.map(s => `- ${s.name}: ${s.price} ${s.priceNote}. ${s.text}`),
      ...D.pricing.terms.map(t => `- ${t}`), '', ...(faq.length ? ['## Questions', ...faq.flatMap(f => ['', '### ' + f.q, f.a])] : []),
      '', '## Contact', `- Email: ${D.publicEmail}`, `- Site: ${D.siteUrl}/`, ''].join('\n') });
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), jsonLd(), staticContent()],
  // setting input replaces the default, so the app's index.html has to be listed too
  build: {
    rolldownOptions: {
      input: ['index.html', 'privacy/index.html', 'terms/index.html', '404.html'].map(p => resolve(import.meta.dirname, p)),
    },
  },
});
