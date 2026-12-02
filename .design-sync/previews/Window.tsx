import { Window, DisplayHeading, Button } from '@atworks/ui';

export const Paper = () => (
  <div style={{ maxWidth: 420 }}>
    <Window title="REQUIREMENTS.TXT">
      <p style={{ margin: 0 }}>Tell us what you need, your budget and your timeline. We reply within a day.</p>
    </Window>
  </div>
);
export const Blue = () => (
  <div style={{ maxWidth: 420 }}>
    <Window title="STUDIO.EXE" variant="blue">
      <DisplayHeading size="md" style={{ color: 'inherit' }}>Two devs. One studio.</DisplayHeading>
      <p style={{ margin: '10px 0 0' }}>You talk directly to the people who write the code.</p>
    </Window>
  </div>
);
export const LightsOnly = () => (
  <div style={{ maxWidth: 320 }}>
    <Window>
      <p style={{ margin: 0 }}>A window with no title shows just the three lights.</p>
    </Window>
  </div>
);
export const DashedPlaceholder = () => (
  <div style={{ maxWidth: 320, textAlign: 'center' }}>
    <Window dashed>
      <p style={{ margin: '0 0 14px', font: '400 1.7rem var(--atw-font-script)', color: 'var(--atw-venice)' }}>Your project could be next</p>
      <Button size="sm">Send requirements</Button>
    </Window>
  </div>
);
