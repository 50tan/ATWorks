Button from @atworks/ui. Use via `window.ATWorksUI.Button` (bundle loaded from the root `_ds_bundle.js`).

Uppercase Bebas Neue button with a hard offset shadow that lifts on hover. Pass `href` to render a link
that looks identical. Use one `primary` per group and `secondary` for the alternative action.

## Props

```ts
interface ButtonProps {
  /** `primary` = solid brand blue with a sky offset shadow; `secondary` = merino with a blue offset shadow. */
  variant?: "primary" | "secondary";
  /** `sm` for card actions and dense rows. */
  size?: "sm" | "md";
  /** Optional icon rendered after the label (e.g. an arrow). */
  icon?: React.ReactNode;
  children?: React.ReactNode;
  href?: string;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
}
```

## Examples

### Primary

```jsx
() => <Button>Send requirements</Button>
```

### Secondary

```jsx
() => <Button variant="secondary">See our builds</Button>
```

### Pair

```jsx
() => (
  <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
    <Button href="#start">Send requirements</Button>
    <Button href="#work" variant="secondary">See our builds</Button>
  </div>
)
```

### Small

```jsx
() => <Button size="sm">Request this</Button>
```

### WithIcon

```jsx
() => <Button href="https://atworks.co.in" icon={<Arrow />}>Visit live site</Button>
```
