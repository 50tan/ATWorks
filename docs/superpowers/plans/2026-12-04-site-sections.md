# ATWorks New Sections Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the missing sections, legal and 404 pages and SEO files to the ATWorks site, keeping the retro window look.

**Architecture:** New React sections on the existing single page, content from `src/data.js`. Privacy, terms and 404 are plain HTML pages built as extra Vite entries.

**Tech Stack:** React 19, Vite 8, Tailwind 4 (no preflight), `node --test`, Vercel.

**Spec:** `docs/superpowers/specs/2026-12-04-site-sections-design.md`

## Before Task 1

`src/App.jsx`, `src/components/Hero.jsx`, `src/index.css` and the new `src/components/Nav.jsx` hold uncommitted top-bar work that is not part of this plan. Tasks below edit two of those files. **Hard stop:** do not start Task 1 until that work is committed (by its author, or by you with the owner's approval), otherwise the task commits would absorb it. Do not revert it or fold it into a task commit.

## Global Constraints

- Work on branch `react-migration`. Commit locally per task. Never push or deploy without being asked.
- No new dependencies. No browser automation (no Playwright, no DevTools).
- Do not change the services carousel, the requirements form, or the `#work/<slug>`, `#start`, `#thanks` behaviour.
- No invented testimonials, statistics, commitments, payment, refund or liability clauses. Do not copy text, colours, fonts or brand from rithikatech.in.
- New sections render on the first render: `.reveal` elements are collected once, at mount.
- Plain pages never use `.reveal` and never use Tailwind utilities (`index.css` scans only `src/`).
- `testimonials`, `location`, `hours` ship empty.
- Page order: Hero · Services · What's included · Our Builds · CTA banner · Testimonials · How We Work · FAQ · Requirements form · Footer.

## Review Focus

1. A service with no `includes`: it is left out of "What's included", no crash.
2. `faq` or `testimonials` empty or absent: the whole section, heading too, renders nothing.
3. `whatsapp: ""`: no WhatsApp button or link in the banner or footer.
4. `location` or `hours` empty: no empty line or stray separator. A testimonial without `role` shows no dangling comma.
5. Links from plain pages to home sections are `/#…`, never bare `#…`.

---

### Task 1: Test harness and "What's included"

**Files:**
- Create: `tests/sections.test.mjs`, `src/components/Included.jsx`
- Modify: `src/data.js`, `src/App.jsx`, `src/index.css`, `package.json`

**Interfaces:**
- Produces: `render(path: string, data?: object): Promise<string>` in the test file; default export `Included()`; `services[i].includes: string[]`; CSS classes `.acc` and `.acc-grid`.

- [ ] **Step 1: Write the failing test**

```js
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
```

- [ ] **Step 2: Run it to see it fail**

Run: `node --test tests/sections.test.mjs`
Expected: FAIL, cannot load `/src/components/Included.jsx`.

- [ ] **Step 3: Add `includes` to each service in `src/data.js`**

| id | includes |
|---|---|
| `landing` | `'One page with your offer'`, `'Contact or enquiry button'`, `'Works on phones'`, `'Goes live on your domain'` |
| `business` | `'Multiple pages'`, `'Contact form'`, `'WhatsApp button'`, `'Works on phones'` |
| `portfolio` | `'Project gallery'`, `'About section'`, `'Shareable links'`, `'Works on phones'` |
| `webapp` | `'Logins'`, `'Database'`, `'Dashboard'`, `'Bookings or tracking as needed'` |
| `redesign` | `'Fresh design'`, `'Speed improvements'`, `'Fixing broken forms'`, `'Mobile layout'` |
| `launch` | `'Domain connection'`, `'Hosting setup'`, `'SSL'`, `'Keeping the site online'` |

- [ ] **Step 4: Implement `Included()`**

Returns `null` when no service has items. Otherwise `<section id="included" style={{ paddingTop: 0 }}>` with `.wrap`, eyebrow `<p className="script reveal text-[2rem] text-venice">In the box</p>`, `<h2 className="ind reveal">What's Included</h2>`, and a `div.acc-grid.reveal` of `<details className="win acc">`, each with `<summary>{title}</summary>` and a `.win-body` holding a `<ul>`. Render it in `App.jsx` directly after `<Services />`.

- [ ] **Step 5: Style it in `src/index.css`**, inside `@layer components`, before the glass theme block

`.acc-grid`: grid, `repeat(auto-fit, minmax(270px, 1fr))`, gap 20px, `align-items: start`. `.acc summary`: pointer, padding 16px 20px, Bebas Neue 1.5rem. `.acc ul`: `padding-left: 1.2em` (the base reset removes it). `.acc .win-body`: top padding 0.

- [ ] **Step 6: Add `"test": "vite build && node --test tests/sections.test.mjs"` to `package.json` scripts, then run**

Run: `npm test`
Expected: build succeeds, 2 tests pass.

- [ ] **Step 7: Commit**

```bash
git add tests src/components/Included.jsx src/data.js src/App.jsx src/index.css package.json
git commit -m "feat: add What's included section"
```

### Task 2: Testimonials and FAQ

**Files:**
- Create: `src/components/Testimonials.jsx`, `src/components/Faq.jsx`
- Modify: `src/data.js`, `src/App.jsx`, `src/index.css`, `tests/sections.test.mjs`

**Interfaces:**
- Consumes: `render`, `.acc`.
- Produces: `D.testimonials: { quote: string, name: string, role?: string }[]`, `D.faq: { q: string, a: string }[]`, section ids `testimonials` and `faq`.

- [ ] **Step 1: Add failing tests**

```js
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
```

- [ ] **Step 2: Run** `node --test tests/sections.test.mjs`. Expected: the 3 new tests FAIL.

- [ ] **Step 3: Add `testimonials: []` and `faq` to `src/data.js`**, documented in the header comment. `faq`, verbatim:

1. `How do we start?` / `Send the requirements form or message us on WhatsApp. We ask a few questions, then agree on scope and a quote.`
2. `How much does it cost?` / `It depends on the pages and features. Pick a budget range in the form and we quote before any work starts.`
3. `How long does it take?` / `Tell us your timeline in the form. We confirm what is realistic with the quote.`
4. `Can I see it before it goes live?` / `Yes. You get preview links along the way and tell us what to change.`
5. `Will it work on phones?` / `Yes.`
6. `Do you handle domain and hosting?` / `Yes. We connect your domain and set up hosting and SSL.`
7. `What happens after launch?` / `We stay around for fixes.`

- [ ] **Step 4: Implement `Testimonials()` and `Faq()`**

Both use `D.<key> || []` and return `null` when empty. Testimonials: `id="testimonials"`, `paddingTop: 0`, eyebrow `Kind words`, heading `From Our Clients`, `.work-cards` of `<figure className="win">` with `.win-body` holding `<blockquote>` and `<figcaption><b>{name}</b>{role && `, ${role}`}</figcaption>`. FAQ: `id="faq"`, eyebrow `Before you ask`, heading `Questions`, one-column list of `<details className="win acc">` (add `.faq-list`: grid, gap 16px, max-width 820px). In `App.jsx`: `<Testimonials />` after `<Work />`, `<Faq />` after `<How />`.

- [ ] **Step 5: Run** `npm test`. Expected: all pass.

- [ ] **Step 6: Commit**

```bash
git add tests src/components/Testimonials.jsx src/components/Faq.jsx src/data.js src/App.jsx src/index.css
git commit -m "feat: add testimonials slot and FAQ"
```

### Task 3: CTA banner, location and hours, footer

**Files:**
- Create: `src/components/CtaBanner.jsx`, `src/components/Footer.jsx`
- Modify: `src/components/Start.jsx` (contact window), `src/data.js`, `src/App.jsx` (replace inline `<footer>`), `src/index.css`, `tests/sections.test.mjs`

**Interfaces:**
- Consumes: `waUrl: string` exported by `Start.jsx`.
- Produces: `D.location: string`, `D.hours: string`; default exports `CtaBanner()`, `Footer()`.

- [ ] **Step 1: Add failing tests**

```js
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
```

- [ ] **Step 2: Run** `node --test tests/sections.test.mjs`. Expected: new tests FAIL.

- [ ] **Step 3: Implement**

- `data.js`: `location: ""`, `hours: ""`, noted in the header comment.
- `CtaBanner()`: section `paddingTop: 0`, one `div.win.blue.reveal` titled `HELLO.EXE` (`WinBar`), text `Got something in mind?`, `a.btn.alt` to `#start` labelled `Tell us your idea`, and, only when `waUrl`, an `a.btn.alt` labelled `Chat on WhatsApp`. Place after `<Work />`, before `<Testimonials />`.
- `Start.jsx`: in the contact window, after the links, each non-empty value as `<p data-info>`.
- `Footer()`: keeps the `ATWorks` script wordmark and `© <year> ATWorks`; adds links labelled Services, Work, Process, FAQ, Start a project; email (`mailto:`), WhatsApp when set; `<p data-info>` for location and hours when set; `Privacy` and `Terms` links. Existing `footer` padding (96px bottom, for the floating button) stays.

- [ ] **Step 4: Run** `npm test`. Expected: all pass.

- [ ] **Step 5: Commit**

```bash
git add tests src/components/CtaBanner.jsx src/components/Footer.jsx src/components/Start.jsx src/data.js src/App.jsx src/index.css
git commit -m "feat: add CTA banner, contact details and footer links"
```

### Task 4: Privacy, terms and 404 pages

**Files:**
- Create: `privacy/index.html`, `terms/index.html`, `404.html`, `tests/pages.test.mjs`
- Modify: `vite.config.js`, `src/index.css`, `package.json`

**Interfaces:**
- Produces: URLs `/privacy/`, `/terms/`, `dist/404.html`.

- [ ] **Step 1: Write the failing test** (`tests/pages.test.mjs`, reads the build output)

```js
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
```

Change the `test` script to `vite build && node --test tests/sections.test.mjs tests/pages.test.mjs`.

- [ ] **Step 2: Run** `npm test`. Expected: pages tests FAIL (`ENOENT`).

- [ ] **Step 3: Add the entries to `vite.config.js`**

`build.rolldownOptions.input`: `index.html`, `privacy/index.html`, `terms/index.html`, `404.html`, each resolved from `import.meta.dirname`. The root `index.html` must be listed.

- [ ] **Step 4: Write the three pages**

Shared shell: `<html lang="en" class="glass">`, the favicon and Google Fonts links copied from `index.html`, `<link rel="stylesheet" href="/src/index.css">`, own `<title>`; `<main class="wrap legal">` with a home link `href="/"` reading `ATWorks`, then one `.win` with a `.win-bar` and `.win-body`. Privacy and terms add a canonical link; 404 adds `<meta name="robots" content="noindex">`. Add `.legal` to `index.css`: top and bottom padding 40px, max-width 820px; paragraphs and headings inside `.win-body` spaced 12px; lists `padding-left: 1.2em`.

Privacy copy:

> **Privacy** (Last updated 4 December 2026)
> **What we collect.** When you send the requirements form: your name, email, project description, the services, budget and timeline you pick, and anything optional you add (phone, business name, reference links).
> **How it reaches us.** The form either opens your own email app or is sent through FormSubmit, a form delivery service. If you use the WhatsApp button, the conversation happens on WhatsApp, run by Meta, under their terms.
> **What we use it for.** Only to answer your enquiry and work on your project.
> **Others involved.** The site is hosted on Vercel and loads Google Fonts, so those services receive standard technical request data such as your IP address. The site code has no analytics.
> **Your choices.** Email atworks101@gmail.com to ask what we hold about you or to have it deleted.

Terms copy:

> **Terms** (Last updated 4 December 2026)
> **About this site.** It describes the services ATWorks provides. It is not an offer or a contract.
> **Projects.** Scope, price and timing are agreed separately for each project.
> **Content.** The content of this site belongs to ATWorks.
> **Questions.** Email atworks101@gmail.com.

404: title bar `ERROR.404`, heading `Page not found`, text `That page does not exist.`, `a.btn` to `/` labelled `Back home`.

- [ ] **Step 5: Run** `npm test`. Expected: all pass.

- [ ] **Step 6: Commit**

```bash
git add privacy terms 404.html tests/pages.test.mjs vite.config.js src/index.css package.json
git commit -m "feat: add privacy, terms and 404 pages"
```

### Task 5: SEO files and final check

**Files:**
- Create: `public/robots.txt`, `public/sitemap.xml`
- Modify: `index.html`, `tests/pages.test.mjs`

- [ ] **Step 1: Add the failing test**

```js
test('seo files and structured data', () => {
  assert.match(page('robots.txt'), /Sitemap: https:\/\/atworks\.co\.in\/sitemap\.xml/);
  for (const u of ['/', '/privacy/', '/terms/']) assert.ok(page('sitemap.xml').includes(`<loc>https://atworks.co.in${u}</loc>`), u);
  const ld = JSON.parse(page('index.html').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual(ld, { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'ATWorks', url: 'https://atworks.co.in/', email: 'atworks101@gmail.com' });
});
```

- [ ] **Step 2: Run** `npm test`. Expected: FAIL.

- [ ] **Step 3: Implement.** `robots.txt`: `User-agent: *`, `Allow: /`, the `Sitemap:` line. `sitemap.xml`: the three URLs. `index.html`: the JSON-LD block in `<head>`, exactly the object in the test. Leave `twitter:card` as `summary`; no share image yet.

- [ ] **Step 4: Run** `npm test`. Expected: all pass. Then run `graphify update .` and commit:

```bash
git add public index.html tests/pages.test.mjs
git commit -m "feat: add robots, sitemap and structured data"
```

- [ ] **Step 5: Hand the owner this manual check list** (run `npm run dev`; do not automate)

1. Desktop width: sections appear in the order in Global Constraints (testimonials absent) and fade in on scroll.
2. 375px width: no sideways scrolling; "What's included" and FAQ open and close; footer links clear the floating WhatsApp button.
3. Keyboard: Tab to a FAQ question, Enter opens it.
4. Services carousel still drags and swipes; the form still opens the email app.
5. Top bar links and `#work/atworks` still work.
6. `/privacy/` and `/terms/` load and the home link returns.
7. After a push you approve, on the Vercel preview URL: an unknown path shows the 404 page.
