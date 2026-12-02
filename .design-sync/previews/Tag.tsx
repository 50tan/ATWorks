import { Tag } from '@atworks/ui';

export const Default = () => <Tag>React</Tag>;
export const Row = () => (
  <div style={{ display: 'flex', gap: 6 }}>
    <Tag>HTML</Tag><Tag>CSS</Tag><Tag>JavaScript</Tag><Tag>Vercel</Tag>
  </div>
);
export const OnBlue = () => (
  <div style={{ background: 'var(--atw-venice)', color: 'var(--atw-merino)', padding: 16, display: 'flex', gap: 6 }}>
    <Tag>Next.js</Tag><Tag>Supabase</Tag>
  </div>
);
