Section from @atworks/ui. Use via `window.ATWorksUI.Section` (bundle loaded from the root `_ds_bundle.js`).

Page section: 80px vertical rhythm, centred 1180px column, optional Eyebrow + DisplayHeading + intro header.

## Props

```ts
interface SectionProps {
  /** Script line above the title. */
  eyebrow?: React.ReactNode;
  /** Section title (DisplayHeading lg). */
  title?: React.ReactNode;
  /** Short paragraph under the title. */
  intro?: React.ReactNode;
  /** `light` merino page, or `dark` brand-blue band with merino text. */
  tone?: "light" | "dark";
  children?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
}
```

## Examples

### Light

```jsx
() => (
  <Section eyebrow="What we do" title="Services" intro="Pick what fits. Not sure? Describe your idea in the form and we will suggest the right approach.">
    <Button>Send requirements</Button>
  </Section>
)
```

### Dark

```jsx
() => (
  <Section tone="dark" eyebrow="How we work" title="From idea to live">
    <p style={{ margin: 0, maxWidth: '60ch' }}>Four steps, with a preview link at every stage so nothing surprises you at launch.</p>
  </Section>
)
```
