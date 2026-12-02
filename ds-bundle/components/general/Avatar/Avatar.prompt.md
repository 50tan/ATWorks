Avatar from @atworks/ui. Use via `window.ATWorksUI.Avatar` (bundle loaded from the root `_ds_bundle.js`).

Circular sky-blue initials badge with a brand-blue ring. Decorative by default: pair it with the person's name in text.

## Props

```ts
interface AvatarProps {
  /** One or two letters shown in Bebas Neue. */
  initials: string;
  /** `sm` 36px, `md` 56px, `lg` 76px. */
  size?: "sm" | "md" | "lg";
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### Sizes

```jsx
() => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
    <Avatar initials="T" size="sm" />
    <Avatar initials="T" size="md" />
    <Avatar initials="T" size="lg" />
  </div>
)
```

### Founders

```jsx
() => (
  <div style={{ display: 'flex', gap: 14 }}>
    <span style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600 }}><Avatar initials="T" size="sm" />Tanishq</span>
    <span style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600 }}><Avatar initials="A" size="sm" />Anirudh</span>
  </div>
)
```
