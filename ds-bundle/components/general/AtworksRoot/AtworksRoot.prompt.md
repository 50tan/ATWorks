AtworksRoot from @atworks/ui. Use via `window.ATWorksUI.AtworksRoot` (bundle loaded from the root `_ds_bundle.js`).

Root wrapper for anything built with ATWorks components. Applies the Barlow body font, ink text colour,
merino background, border-box sizing and the dashed focus ring. Wrap each page or screen in it once.

## Props

```ts
interface AtworksRootProps {
  /** Set false to keep the parent's background instead of the merino page colour. */
  background?: boolean;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### PageShell

```jsx
() => (
  <AtworksRoot style={{ padding: 32 }}>
    <Eyebrow>You dream it,</Eyebrow>
    <DisplayHeading as="h1" size="lg">We build it</DisplayHeading>
    <p style={{ maxWidth: '36ch', fontSize: '1.1rem' }}>ATWorks is a two-person web studio. Send us your idea, and we design, build and launch it.</p>
    <Button>Send requirements</Button>
  </AtworksRoot>
)
```

### Transparent

```jsx
() => (
  <div style={{ background: 'var(--atw-rock)', padding: 24 }}>
    <AtworksRoot background={false}>
      <DisplayHeading size="md">Keeps the parent background</DisplayHeading>
    </AtworksRoot>
  </div>
)
```
