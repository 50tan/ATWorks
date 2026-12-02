ServiceCard from @atworks/ui. Use via `window.ATWorksUI.ServiceCard` (bundle loaded from the root `_ds_bundle.js`).

A service offering in a Window: icon tile, display title, description and an action pinned to the bottom.

## Props

```ts
interface ServiceCardProps {
  /** An SVG icon (24x24 viewBox, stroke currentColor), shown in a sky tile. */
  icon?: React.ReactNode;
  /** Service name, e.g. "Landing Pages". */
  title: string;
  /** One or two sentences on what the client gets. */
  description: string;
  /** Call to action, usually a small Button ("Request this"). */
  action?: React.ReactNode;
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

### WebApps

```jsx
() => (
  <div style={{ maxWidth: 340 }}>
    <ServiceCard icon={<Layout />} title="Web Apps" description="Dashboards, booking systems, trackers and tools with logins and a real database." action={<Button size="sm">Request this</Button>} />
  </div>
)
```

### Grid

```jsx
() => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 28 }}>
    <ServiceCard icon={<Wrench />} title="Redesign & Fixes" description="Give an old or broken site a modern look, better speed and working forms." action={<Button size="sm">Request this</Button>} />
    <ServiceCard icon={<Globe />} title="Domain & Hosting" description="We connect your domain, set up hosting and SSL, and keep the site online." action={<Button size="sm">Request this</Button>} />
  </div>
)
```

### NoAction

```jsx
() => (
  <div style={{ maxWidth: 340 }}>
    <ServiceCard icon={<Globe />} title="Domain & Hosting" description="We connect your domain, set up hosting and SSL, and keep the site online." />
  </div>
)
```
