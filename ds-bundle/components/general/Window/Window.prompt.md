Window from @atworks/ui. Use via `window.ATWorksUI.Window` (bundle loaded from the root `_ds_bundle.js`).

The ATWorks signature container: a retro OS window with a 3px brand-blue border, red/amber/green
title-bar lights and a hard 6px offset shadow. Use it for every card, panel, form and dialog surface.

## Props

```ts
interface WindowProps {
  /** Text in the title bar, shown in spaced uppercase (e.g. "PROFILE.EXE"). Omit for lights only. */
  title?: React.ReactNode;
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
  children?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
}
```

## Examples

### Paper

```jsx
() => (
  <div style={{ maxWidth: 420 }}>
    <Window title="REQUIREMENTS.TXT">
      <p style={{ margin: 0 }}>Tell us what you need, your budget and your timeline. We reply within a day.</p>
    </Window>
  </div>
)
```

### Blue

```jsx
() => (
  <div style={{ maxWidth: 420 }}>
    <Window title="STUDIO.EXE" variant="blue">
      <DisplayHeading size="md" style={{ color: 'inherit' }}>Two devs. One studio.</DisplayHeading>
      <p style={{ margin: '10px 0 0' }}>You talk directly to the people who write the code.</p>
    </Window>
  </div>
)
```

### LightsOnly

```jsx
() => (
  <div style={{ maxWidth: 320 }}>
    <Window>
      <p style={{ margin: 0 }}>A window with no title shows just the three lights.</p>
    </Window>
  </div>
)
```

### DashedPlaceholder

```jsx
() => (
  <div style={{ maxWidth: 320, textAlign: 'center' }}>
    <Window dashed>
      <p style={{ margin: '0 0 14px', font: '400 1.7rem var(--atw-font-script)', color: 'var(--atw-venice)' }}>Your project could be next</p>
      <Button size="sm">Send requirements</Button>
    </Window>
  </div>
)
```
