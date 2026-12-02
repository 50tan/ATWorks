TagList from @atworks/ui. Use via `window.ATWorksUI.TagList` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface TagListProps {
  /** Labels to render as Tags. */
  tags: string[];
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### Stack

```jsx
() => <TagList tags={['HTML', 'CSS', 'JavaScript', 'Vercel']} />
```

### ProjectType

```jsx
() => <TagList tags={['Landing Page', 'Animation']} />
```
