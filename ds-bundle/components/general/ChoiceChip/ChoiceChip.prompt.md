ChoiceChip from @atworks/ui. Use via `window.ATWorksUI.ChoiceChip` (bundle loaded from the root `_ds_bundle.js`).

Form pill backed by a real checkbox or radio input, so it submits with the form and works with the keyboard.
Fills brand blue when checked. Wrap a set in a fieldset with a legend.

## Props

```ts
interface ChoiceChipProps {
  /** Visible label. */
  label: React.ReactNode;
  /** `checkbox` for multi-select (default), `radio` for single-select groups sharing a `name`. */
  type?: "checkbox" | "radio";
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### Unchecked

```jsx
() => <ChoiceChip label="Web Apps" name="services" value="webapp" />
```

### Checked

```jsx
() => <ChoiceChip label="Landing Pages" name="services" value="landing" defaultChecked />
```

### ServicePicker

```jsx
() => (
  <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
    <legend style={{ fontWeight: 600, marginBottom: 10 }}>What do you need? (pick any)</legend>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <ChoiceChip label="Landing Pages" name="services" value="landing" defaultChecked />
      <ChoiceChip label="Business Websites" name="services" value="business" />
      <ChoiceChip label="Portfolios" name="services" value="portfolio" />
      <ChoiceChip label="Web Apps" name="services" value="webapp" defaultChecked />
      <ChoiceChip label="Domain & Hosting" name="services" value="launch" />
    </div>
  </fieldset>
)
```

### RadioGroup

```jsx
() => (
  <div style={{ display: 'flex', gap: 8 }}>
    <ChoiceChip type="radio" label="Hire us" name="role" value="client" defaultChecked />
    <ChoiceChip type="radio" label="Just saying hi" name="role" value="hello" />
  </div>
)
```
