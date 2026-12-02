SelectField from @atworks/ui. Use via `window.ATWorksUI.SelectField` (bundle loaded from the root `_ds_bundle.js`).

Labelled native select styled like TextField (budget ranges, timelines).

## Props

```ts
interface SelectFieldProps {
  /** Visible label above the select. */
  label: React.ReactNode;
  /** Options as plain strings, or value/label pairs. */
  options: (string | { value: string; label: string; })[];
  /** Muted text after the label. */
  hint?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### Budget

```jsx
() => (
  <div style={{ maxWidth: 320 }}>
    <SelectField label="Budget" name="budget" options={['Under ₹10k', '₹10k – ₹25k', '₹25k – ₹50k', '₹50k+', 'Not sure yet']} />
  </div>
)
```

### Timeline

```jsx
() => (
  <div style={{ maxWidth: 320 }}>
    <SelectField label="Timeline" name="timeline" defaultValue="2 – 4 weeks" options={['ASAP (under 2 weeks)', '2 – 4 weeks', '1 – 2 months', 'Flexible']} />
  </div>
)
```

### ValueLabelPairs

```jsx
() => (
  <div style={{ maxWidth: 320 }}>
    <SelectField label="I want to" name="role" options={[{ value: 'client', label: 'Hire ATWorks' }, { value: 'collab', label: 'Collaborate on a project' }]} />
  </div>
)
```
