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
