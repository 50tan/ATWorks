Tag from @atworks/ui. Use via `window.ATWorksUI.Tag` (bundle loaded from the root `_ds_bundle.js`).

Small outlined pill for non-interactive labels such as tech stack or project type. Inherits the text colour.

## Props

```ts
interface TagProps {
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### Default

```jsx
() => <Tag>React</Tag>
```

### Row

```jsx
() => (
  <div style={{ display: 'flex', gap: 6 }}>
    <Tag>HTML</Tag><Tag>CSS</Tag><Tag>JavaScript</Tag><Tag>Vercel</Tag>
  </div>
)
```

### OnBlue

```jsx
() => (
  <div style={{ background: 'var(--atw-venice)', color: 'var(--atw-merino)', padding: 16, display: 'flex', gap: 6 }}>
    <Tag>Next.js</Tag><Tag>Supabase</Tag>
  </div>
)
```

## Related

`TagList`
