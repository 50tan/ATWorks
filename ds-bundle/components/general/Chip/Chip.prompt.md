Chip from @atworks/ui. Use via `window.ATWorksUI.Chip` (bundle loaded from the root `_ds_bundle.js`).

Rounded uppercase toggle button for filters (e.g. project tags). Group several in a row with an aria-label on the group.

## Props

```ts
interface ChipProps {
  /** Selected state; fills the chip brand blue and sets aria-pressed. */
  selected?: boolean;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### Default

```jsx
() => <Chip>Landing Page</Chip>
```

### Selected

```jsx
() => <Chip selected>All</Chip>
```

### FilterRow

```jsx
() => (
  <div role="group" aria-label="Filter builds" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
    <Chip selected>All</Chip>
    <Chip>Landing Page</Chip>
    <Chip>Web App</Chip>
    <Chip>Animation</Chip>
  </div>
)
```
