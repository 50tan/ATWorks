import { Chip } from '@atworks/ui';

export const Default = () => <Chip>Landing Page</Chip>;
export const Selected = () => <Chip selected>All</Chip>;
export const FilterRow = () => (
  <div role="group" aria-label="Filter builds" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
    <Chip selected>All</Chip>
    <Chip>Landing Page</Chip>
    <Chip>Web App</Chip>
    <Chip>Animation</Chip>
  </div>
);
