Timeline from @atworks/ui. Use via `window.ATWorksUI.Timeline` (bundle loaded from the root `_ds_bundle.js`).

Horizontal process timeline: dashed sky connector with a dot per step. Best on a dark Section.

## Props

```ts
interface TimelineProps {
  /** The steps, in order. 3-5 reads best; collapses to two columns on narrow screens. */
  steps: TimelineStep[];
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### OnDark

```jsx
() => (
  <div style={{ background: 'var(--atw-venice)', color: 'var(--atw-merino)', padding: 32 }}>
    <Timeline steps={steps} />
  </div>
)
```

### ThreeSteps

```jsx
() => (
  <div style={{ padding: 8 }}>
    <Timeline steps={steps.slice(0, 3)} />
  </div>
)
```
