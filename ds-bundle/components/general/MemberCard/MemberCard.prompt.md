MemberCard from @atworks/ui. Use via `window.ATWorksUI.MemberCard` (bundle loaded from the root `_ds_bundle.js`).

Team member card: a Window titled NAME.EXE with a large Avatar, name and role.

## Props

```ts
interface MemberCardProps {
  /** Person's name. Also used, uppercased, as the window title ("TANISHQ.EXE"). */
  name: string;
  /** Role line under the name. */
  role: string;
  /** Avatar letters; defaults to the first letter of the name. */
  initials?: string;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  /** `paper` = merino body; `blue` = brand-blue body with merino text and a sky title bar. */
  variant?: "paper" | "blue";
  /** Dashed border and no shadow: for empty states and "add new" placeholders. */
  dashed?: boolean;
  /** Tilt the window in 3D toward the pointer. Ignored when the user prefers reduced motion. */
  tilt?: boolean;
  /** Elements placed at the right end of the title bar, such as a close button. */
  actions?: React.ReactNode;
  /** Remove the 24px body padding, e.g. when the body starts with a full-bleed image. */
  flush?: boolean;
}
```

## Examples

### Single

```jsx
() => (
  <div style={{ maxWidth: 360 }}>
    <MemberCard name="Tanishq" role="Co-founder · Developer" />
  </div>
)
```

### Team

```jsx
() => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 28 }}>
    <MemberCard name="Tanishq" role="Co-founder · Developer" />
    <MemberCard name="Anirudh" role="Co-founder · Developer" />
  </div>
)
```
