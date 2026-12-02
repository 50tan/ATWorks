ProjectCard from @atworks/ui. Use via `window.ATWorksUI.ProjectCard` (bundle loaded from the root `_ds_bundle.js`).

Clickable portfolio card: a Window with a 16:10 thumbnail, title, summary and tags. Renders as a button; open details in onClick.

## Props

```ts
interface ProjectCardProps {
  /** Project name. */
  title: string;
  /** Shown in the title bar. */
  year?: string | number;
  /** One-line description. */
  summary: string;
  /** Category labels shown as Tags. */
  tags?: string[];
  /** Screenshot URL (16:10 works best). Without it, the first word of the title fills the thumbnail. */
  image?: string;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}
```

## Examples

### Placeholder

```jsx
() => (
  <div style={{ maxWidth: 340 }}>
    <ProjectCard title="ATWorks Studio Site" year={2026} summary="A studio portal with a live particle swarm, 3D cards and a requirements form." tags={['Landing Page', 'Animation']} />
  </div>
)
```

### Grid

```jsx
() => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 28 }}>
    <ProjectCard title="ATWorks Studio Site" year={2026} summary="Studio portal with services, builds and a requirements form." tags={['Landing Page']} />
    <ProjectCard title="Café Booking Page" year={2026} summary="Menu, photos and a table booking form for a neighbourhood café." tags={['Business Website', 'Forms']} />
  </div>
)
```
