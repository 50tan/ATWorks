import { AtworksRoot, Eyebrow, DisplayHeading, Button } from '@atworks/ui';

export const PageShell = () => (
  <AtworksRoot style={{ padding: 32 }}>
    <Eyebrow>You dream it,</Eyebrow>
    <DisplayHeading as="h1" size="lg">We build it</DisplayHeading>
    <p style={{ maxWidth: '36ch', fontSize: '1.1rem' }}>ATWorks is a two-person web studio. Send us your idea, and we design, build and launch it.</p>
    <Button>Send requirements</Button>
  </AtworksRoot>
);
export const Transparent = () => (
  <div style={{ background: 'var(--atw-rock)', padding: 24 }}>
    <AtworksRoot background={false}>
      <DisplayHeading size="md">Keeps the parent background</DisplayHeading>
    </AtworksRoot>
  </div>
);
