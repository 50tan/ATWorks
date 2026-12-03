# ATWorks: new site sections

Date: 2026-12-04. Status: awaiting approval.

## Intent

Add the sections that rithikatech.in has and ATWorks lacks, keeping the ATWorks retro window look. rithikatech.in is a reference for structure only. The business reason for the additions has not been stated.

## Goals

- Add: service inclusions, call-to-action banner, FAQ, fuller footer, location and hours, privacy page, terms page, 404 page, SEO files.
- Keep all editable content in `src/data.js`.

## Non-goals

Preloader, blog, careers, "Labs" products, separate About/Services/Portfolio pages, restyle, animation library, new dependencies.

## Anti-goals

- Copying their text, palette, fonts or brand.
- Publishing invented testimonials, statistics or commitments.
- Breaking existing `#work/<slug>`, `#start` or `#thanks` links, the services carousel, or the form.

## Approaches

| Option | Trade-off |
|---|---|
| **A. One page plus a few plain pages (chosen)** | No router, old links keep working. About and Services get no URL of their own. |
| B. React Router pages | Closest to the reference, but adds a dependency and link handling, and pages would be thin. |
| C. Vite multi-page for every section | Own URL and title per page, but full reloads and shared header/footer upkeep. |

## Page order

Hero · Services · What's included · Our Builds · CTA banner · Testimonials · How We Work · FAQ · Requirements form · Footer

The banner sits after Our Builds so it is not directly above the form.

## Parts

All new sections use the existing window components, colours and fonts, and the existing `.reveal` behaviour.

1. **What's included**: its own section right after Services (outside `#services`, so the carousel is untouched), one native `<details>` per service. The carousel cards do not change. New field `includes: []` on each service. A service with no items is left out.
2. **CTA banner**: heading "Got something in mind?", button to `#start`, WhatsApp button when `data.js` has a number.
3. **Testimonials**: new `testimonials: []` of `{ quote, name, role }`. Section renders nothing while empty. Ships empty.
4. **FAQ**: new `faq: []` of `{ q, a }`, native `<details>`. Hidden when empty.
5. **Contact details**: new `location` and `hours` strings, shown in the contact window and footer. Each is hidden while empty. Ships empty until supplied.
6. **Footer**: brand line, section links, email and WhatsApp, Privacy and Terms links, copyright.
7. **Privacy, terms, 404**: `privacy/index.html`, `terms/index.html` and `404.html`. `build.rolldownOptions.input` must list the root `index.html` and all three; anything unlisted is not built. URLs are `/privacy/` and `/terms/`, which work in dev, preview and Vercel without `vercel.json` changes. Vercel serves `404.html` from the build output for unknown paths, so check it on a Vercel preview URL. The pages share `src/index.css` and the same fonts and are plain HTML, no React. Their links to home sections use `/#section`. They must not use `.reveal`, which stays hidden without the app script. Being plain HTML, they repeat the contact email instead of reading `data.js` (the one exception to the content goal).
8. **SEO**: `public/robots.txt`, `public/sitemap.xml` (`/`, `/privacy/`, `/terms/`) and `ProfessionalService` structured data holding name, URL and email only. A share image is deferred until the owner supplies a 1200×630 PNG; until then the Twitter card stays `summary`.

## Draft copy (needs approval)

Every line below is a promise to customers. Correct anything untrue.

**What's included**

- Landing Pages: one page with your offer; contact or enquiry button; works on phones; goes live on your domain
- Business Websites: multiple pages; contact form; WhatsApp button; works on phones
- Portfolios: project gallery; about section; shareable links; works on phones
- Web Apps: logins; database; dashboard; bookings or tracking as needed
- Redesign & Fixes: fresh design; speed improvements; fixing broken forms; mobile layout
- Domain & Hosting: domain connection; hosting setup; SSL; keeping the site online

**FAQ**

- *How do we start?* Send the requirements form or message us on WhatsApp. We ask a few questions, then agree on scope and a quote.
- *How much does it cost?* It depends on the pages and features. Pick a budget range in the form and we quote before any work starts.
- *How long does it take?* Tell us your timeline in the form. We confirm what is realistic with the quote.
- *Can I see it before it goes live?* Yes. You get preview links along the way and tell us what to change.
- *Will it work on phones?* Yes.
- *Do you handle domain and hosting?* Yes. We connect your domain and set up hosting and SSL.
- *What happens after launch?* We stay around for fixes.

**Privacy page** must state: the form collects name, email, optional phone and business, and project details; it either opens the visitor's email app or is sent through FormSubmit (name both, since a plain page cannot tell which is active); the WhatsApp button moves the conversation to WhatsApp (Meta); the data is used only to answer the enquiry; the site is hosted on Vercel and loads Google Fonts; contact `publicEmail` to have data deleted. The site code has no analytics.

**Terms page** must state: the site describes services and is not an offer; scope, price and timing are agreed per project; site content belongs to ATWorks. No payment, refund or liability clauses are invented. Neither page is legal advice; review before publishing.

## Constraints

- Uncommitted work (not part of this design) adds a fixed top bar, `src/components/Nav.jsx`. Build on it and do not revert it. `Nav` uses bare `#section` links.
- New sections must be present on the first render: `.reveal` elements are collected once, at mount.
- React 19, Vite 8, Tailwind 4 without preflight, deployed on Vercel from GitHub.
- Work stays on a branch; nothing is pushed or deployed without being asked.
- No browser automation. Verification is `npm run build` plus a manual check list (phone and desktop widths).

## Needed from the owner

Location and hours (optional), any real testimonials (optional), approval of the draft copy, a share image (optional).

## Left to the builder

Component and class names, layout within the existing style, exact footer wording, share image artwork.
