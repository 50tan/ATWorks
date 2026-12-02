# ATWorks UI: how to build with it

ATWorks is a two-person web studio (Tanishq and Anirudh). The look is retro desktop windows on a cream page: square corners, 2.5px brand-blue borders, hard offset shadows, Bebas Neue headings, Yellowtail script eyebrows, Barlow body text.

## Setup

Every component is on `window.ATWorksUI`. Wrap each screen once in `AtworksRoot`. It sets the Barlow body font, ink text colour, merino page background, border-box sizing and the dashed focus ring. Text-bearing components also set the body font themselves, but your own layout markup only gets Barlow and the focus ring inside `AtworksRoot`. Pass `background={false}` to keep a parent background.

```jsx
const { AtworksRoot, Section, ServiceCard, Button } = window.ATWorksUI;

<AtworksRoot>
  <Section eyebrow="What we do" title="Services" intro="Pick what fits.">
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--atw-space-6)' }}>
      <ServiceCard icon={<svg viewBox="0 0 24 24">...</svg>} title="Web Apps"
        description="Dashboards and tools with logins and a real database."
        action={<Button size="sm">Request this</Button>} />
    </div>
  </Section>
</AtworksRoot>
```

## Styling idiom

Style with components and their props first. For your own layout glue, use the CSS custom properties below; never hard-code hex values. Do not invent new `atw-` class names.

| Family | Tokens |
|---|---|
| Colour | `--atw-merino` (page cream), `--atw-paper` (card/input fill), `--atw-rock` (light blue), `--atw-mist`, `--atw-venice` (brand blue: borders, headings, buttons), `--atw-ink` (text, terminal bg), `--atw-danger` |
| Title-bar lights | `--atw-light-red`, `--atw-light-amber`, `--atw-light-green` |
| Type | `--atw-font-display` (Bebas Neue, uppercase headings), `--atw-font-script` (Yellowtail), `--atw-font-body` (Barlow), `--atw-font-mono` |
| Shape | `--atw-border`, `--atw-shadow`, `--atw-shadow-soft`, `--atw-radius-pill` (chips and tags only; everything else is square) |
| Spacing | `--atw-space-1` to `--atw-space-8` |

Rules that keep it on-brand:
- Headings: `DisplayHeading` (`size` xl/lg/md/sm, `as` h1-h4). Put an `Eyebrow` (script) above a section heading. `Section` already does both.
- Boxed content is a `Window` (paper or `variant="blue"`, optional `title` in caps like `STUDIO.EXE`, `dashed` for empty or placeholder slots). `ServiceCard`, `ProjectCard` and `MemberCard` are built on it.
- Calls to action: `Button` (primary filled blue; `variant="secondary"` outlined). `href` renders a link.
- Forms: `TextField`, `TextArea`, `SelectField` (all take `label` and `hint`; the text inputs also take `error`, `SelectField` takes `options`), and `ChoiceChip` for multi-select pills (`type="radio"` for single choice).
- Filters: a row of `Chip` with `selected`. Tech labels: `Tag` or `TagList tags={[...]}`.
- Icons: inline Lucide-style SVGs (24x24, `stroke="currentColor"`, strokeWidth about 2.25). No emoji.
- `tone="dark"` on `Section` gives the venice-blue band. Use `Timeline` and `Eyebrow onDark` inside it.

## Where the truth lives

- `components/bundle.css`: every `atw-` class and its rules.
- `tokens.css` and `tokens.json`: the token values.
- `components/index.d.ts`: every prop. `components/<Name>/README.md` covers usage per component.

# ATWorksUI (@atworks/ui@0.1.0)

This design system is the published @atworks/ui React library, bundled as a single
browser global. All 19 components are the real upstream code.

## Where things are

- `components/bundle.js` — every component, as one script that sets `window.ATWorksUI`.
- `components/bundle.css` — the one stylesheet: the library's tokens and component styles, joined.
- `components/<Name>/README.md` (usage, example JSX), `components/<Name>/preview.html` (the live preview), `components/index.d.ts` (every `<Name>Props`).
- `tokens.json` — the tokens this system's pages show, read from the library's custom properties; `tokens.css` is the same as CSS.

For a specific component, read `components/<Name>/README.md`.

## Loading

What to load, and in what order, is under "Consuming this system" at the end of this file.

Components are then available at `window.ATWorksUI.*`. Mount into a dedicated child node (e.g. `<div id="ds-root">`), not the host page's own React root, so the two trees don't collide:

```jsx
const { AtworksRoot } = window.ATWorksUI;
ReactDOM.createRoot(document.getElementById('ds-root')).render(<AtworksRoot />);
```

## Tokens

26 CSS custom properties from @atworks/ui. Names are
preserved verbatim from upstream. They are declared inside `components/bundle.css`.

- **spacing** (8): `--atw-space-1`, `--atw-space-2`, `--atw-space-3`, …
- **typography** (4): `--atw-font-display`, `--atw-font-script`, `--atw-font-body`, …
- **radius** (1): `--atw-radius-pill`
- **shadow** (2): `--atw-shadow`, `--atw-shadow-soft`
- **other** (11): `--atw-merino`, `--atw-paper`, `--atw-rock`, …

## Components

### general
- `AtworksRoot` — Root wrapper for anything built with ATWorks components. Applies the Barlow body font, ink text colour,
- `Avatar` — Circular sky-blue initials badge with a brand-blue ring. Decorative by default: pair it with the person's name in text.
- `Button` — Uppercase Bebas Neue button with a hard offset shadow that lifts on hover. Pass href to render a link
- `Chip` — Rounded uppercase toggle button for filters (e.g. project tags). Group several in a row with an aria-label on the group.
- `ChoiceChip` — Form pill backed by a real checkbox or radio input, so it submits with the form and works with the keyboard.
- `DisplayHeading` — Uppercase Bebas Neue heading in brand blue. The workhorse title style: sections, cards, dialogs.
- `Eyebrow` — Yellowtail script line placed above a DisplayHeading (What we do, Things we made). Keep it short and friendly.
- `MemberCard` — Team member card: a Window titled NAME.EXE with a large Avatar, name and role.
- `ProjectCard` — Clickable portfolio card: a Window with a 16:10 thumbnail, title, summary and tags. Renders as a button open details in onClick.
- `Section` — Page section: 80px vertical rhythm, centred 1180px column, optional Eyebrow + DisplayHeading + intro header.
- `SelectField` — Labelled native select styled like TextField (budget ranges, timelines).
- `ServiceCard` — A service offering in a Window: icon tile, display title, description and an action pinned to the bottom.
- `Tag` — Small outlined pill for non-interactive labels such as tech stack or project type. Inherits the text colour.
- `TagList` — A wrapping row of Tags.
- `Terminal` — Dark monospace panel in deep ink with a sky border. Its height is fixed to the number of lines, so typing
- `TextArea` — Labelled multi-line input (min 120px, vertically resizable) for project descriptions and messages.
- `TextField` — Labelled single-line input: paper background, 2.5px brand-blue border, square corners.
- `Timeline` — Horizontal process timeline: dashed sky connector with a dot per step. Best on a dark Section.
- `Window` — The ATWorks signature container: a retro OS window with a 3px brand-blue border, red/amber/green

---

## Consuming this system (generated — do not edit)

Every path named in this file is under `project/` in this design system (the two jsDelivr addresses below are web addresses, not paths): read `project/components/bundle.js`, not `components/bundle.js`.

`components/bundle.js` defines `window.ATWorksUI` (19 components). `components/bundle.css` is its stylesheet, with the library's own custom properties in it. `tokens.css` holds the tokens the pages of this system show. The bundle reads `window.React` and `window.ReactDOM`. This system includes no copy of React: the artifact's own page loads React 18.3.1 from jsDelivr, and any other page needs React 18 too, as below.
Build any UI by mounting these components. Never hand-build a control the system provides.

- **Any page:** load, in this order, `tokens.css`, `components/bundle.css`, `https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js`, `https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js` and `components/bundle.js`. A script here is a classic script, not a module. A page that already has React 18 as `window.React` and `window.ReactDOM` skips the two web addresses.
- **Design canvas:** copy `tokens.css`, `components/bundle.css`, `components/bundle.js` and `components/index.d.ts` in full, each to the same path under the canvas's `project/ds/<folder>/`. Link the stylesheets in that order, before the script. The artboard supplies React. The editor's Properties panel reads each component's props from `components/index.d.ts`. Mount a component with `<x-import component-from-global-scope="ATWorksUI.<Comp>">`.
- **Slides deck, or any surface that cannot run the bundle:** take `tokens.json`; a deck mounts no components.

**Where to read more:** a component's props: `<Comp>Props` in `components/index.d.ts`; how to use a component, with examples: `components/<Comp>/README.md`; token values: `tokens.json`.
