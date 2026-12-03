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

export default defineConfig({
  plugins: [react(), tailwindcss(), jsonLd()],
  // setting input replaces the default, so the app's index.html has to be listed too
  build: {
    rolldownOptions: {
      input: ['index.html', 'privacy/index.html', 'terms/index.html', '404.html'].map(p => resolve(import.meta.dirname, p)),
    },
  },
});
