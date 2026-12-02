import { ProjectCard } from '@atworks/ui';

export const Placeholder = () => (
  <div style={{ maxWidth: 340 }}>
    <ProjectCard title="ATWorks Studio Site" year={2026} summary="A studio portal with a live particle swarm, 3D cards and a requirements form." tags={['Landing Page', 'Animation']} />
  </div>
);
export const Grid = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 28 }}>
    <ProjectCard title="ATWorks Studio Site" year={2026} summary="Studio portal with services, builds and a requirements form." tags={['Landing Page']} />
    <ProjectCard title="Café Booking Page" year={2026} summary="Menu, photos and a table booking form for a neighbourhood café." tags={['Business Website', 'Forms']} />
  </div>
);
