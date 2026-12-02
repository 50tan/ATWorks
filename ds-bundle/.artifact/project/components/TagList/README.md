TagList from @atworks/ui. Use via `window.ATWorksUI.TagList` (from `components/bundle.js`).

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
