TextArea from @atworks/ui. Use via `window.ATWorksUI.TextArea` (bundle loaded from the root `_ds_bundle.js`).

Labelled multi-line input (min 120px, vertically resizable) for project descriptions and messages.

## Props

```ts
interface TextAreaProps {
  /** Visible label above the textarea. */
  label: React.ReactNode;
  /** Muted text after the label, e.g. "(optional)". */
  hint?: React.ReactNode;
  /** Error message; turns the border red. */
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
() => (
  <div style={{ maxWidth: 480 }}>
    <TextArea label="Describe your project" name="message" placeholder="What should the site do? Who is it for? Pages or features you have in mind?" />
  </div>
)
```

### Filled

```jsx
() => (
  <div style={{ maxWidth: 480 }}>
    <TextArea label="Describe your project" name="message" defaultValue="A website for our café in Hyderabad: menu, photos, opening hours and a table booking form." />
  </div>
)
```

### WithError

```jsx
() => (
  <div style={{ maxWidth: 480 }}>
    <TextArea label="Describe your project" name="message" error="Tell us a little about the project so we can quote it." />
  </div>
)
```
