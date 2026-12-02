TextField from @atworks/ui. Use via `window.ATWorksUI.TextField` (bundle loaded from the root `_ds_bundle.js`).

Labelled single-line input: paper background, 2.5px brand-blue border, square corners.

## Props

```ts
interface TextFieldProps {
  /** Visible label above the input. */
  label: React.ReactNode;
  /** Muted text after the label, e.g. "(optional)". */
  hint?: React.ReactNode;
  /** Error message; turns the border red and links it with aria-describedby. */
  error?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### Default

```jsx
() => <div style={{ maxWidth: 360 }}><TextField label="Your name" name="name" placeholder="Priya Sharma" required /></div>
```

### Optional

```jsx
() => <div style={{ maxWidth: 360 }}><TextField label="Phone / WhatsApp" hint="(optional)" type="tel" name="phone" /></div>
```

### WithError

```jsx
() => <div style={{ maxWidth: 360 }}><TextField label="Email" type="email" name="email" defaultValue="priya@" error="Enter a full email address, like priya@example.com" /></div>
```

### TwoUp

```jsx
() => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, maxWidth: 560 }}>
    <TextField label="Your name" name="name" />
    <TextField label="Email" type="email" name="email" />
  </div>
)
```
