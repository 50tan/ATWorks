import { Eyebrow, DisplayHeading } from '@atworks/ui';

export const Default = () => <Eyebrow>What we do</Eyebrow>;
export const AboveHeading = () => (
  <div>
    <Eyebrow>Things we made</Eyebrow>
    <DisplayHeading>Our builds</DisplayHeading>
  </div>
);
export const OnDark = () => (
  <div style={{ background: 'var(--atw-venice)', padding: 24 }}>
    <Eyebrow onDark>How we work</Eyebrow>
    <DisplayHeading style={{ color: 'var(--atw-merino)' }}>From idea to live</DisplayHeading>
  </div>
);
