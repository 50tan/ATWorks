import { Avatar } from '@atworks/ui';

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
    <Avatar initials="T" size="sm" />
    <Avatar initials="T" size="md" />
    <Avatar initials="T" size="lg" />
  </div>
);
export const Founders = () => (
  <div style={{ display: 'flex', gap: 14 }}>
    <span style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600 }}><Avatar initials="T" size="sm" />Tanishq</span>
    <span style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600 }}><Avatar initials="A" size="sm" />Anirudh</span>
  </div>
);
