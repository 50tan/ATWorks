Terminal from @atworks/ui. Use via `window.ATWorksUI.Terminal` (bundle loaded from the root `_ds_bundle.js`).

Dark monospace panel in deep ink with a sky border. Its height is fixed to the number of lines, so typing
never resizes the surrounding layout. Lines do not wrap: keep them under about 28 characters for phones.

## Props

```ts
interface TerminalProps {
  /** Lines to show, top to bottom. */
  lines: string[];
  /** Type the lines out character by character and loop. Shows them all at once under reduced motion. */
  typing?: boolean;
  /** Milliseconds per character while typing. */
  speed?: number;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
}
```

## Examples

### StudioLog

```jsx
() => (
  <div style={{ maxWidth: 420 }}>
    <Terminal lines={['> atworks new --client you', '[ok] requirements received', '[ok] design approved', '[ok] built & tested', '[ok] live on your domain']} />
  </div>
)
```

### Short

```jsx
() => (
  <div style={{ maxWidth: 420 }}>
    <Terminal lines={['> npm run deploy', '[ok] deployed to atworks.co.in']} />
  </div>
)
```
