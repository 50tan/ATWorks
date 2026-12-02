Eyebrow from @atworks/ui. Use via `window.ATWorksUI.Eyebrow` (bundle loaded from the root `_ds_bundle.js`).

Yellowtail script line placed above a DisplayHeading ("What we do", "Things we made"). Keep it short and friendly.

## Props

```ts
interface EyebrowProps {
  /** Use merino text on brand-blue backgrounds. */
  onDark?: boolean;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### Default

```jsx
() => <Eyebrow>What we do</Eyebrow>
```

### AboveHeading

```jsx
() => (
  <div>
    <Eyebrow>Things we made</Eyebrow>
    <DisplayHeading>Our builds</DisplayHeading>
  </div>
)
```

### OnDark

```jsx
() => (
  <div style={{ background: 'var(--atw-venice)', padding: 24 }}>
    <Eyebrow onDark>How we work</Eyebrow>
    <DisplayHeading style={{ color: 'var(--atw-merino)' }}>From idea to live</DisplayHeading>
  </div>
)
```
