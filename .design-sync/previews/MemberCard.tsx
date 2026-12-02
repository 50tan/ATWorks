import { MemberCard } from '@atworks/ui';

export const Single = () => (
  <div style={{ maxWidth: 360 }}>
    <MemberCard name="Tanishq" role="Co-founder · Developer" />
  </div>
);
export const Team = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 28 }}>
    <MemberCard name="Tanishq" role="Co-founder · Developer" />
    <MemberCard name="Anirudh" role="Co-founder · Developer" />
  </div>
);
