import { Button } from '@atworks/ui';

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
);

export const Primary = () => <Button>Send requirements</Button>;
export const Secondary = () => <Button variant="secondary">See our builds</Button>;
export const Pair = () => (
  <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
    <Button href="#start">Send requirements</Button>
    <Button href="#work" variant="secondary">See our builds</Button>
  </div>
);
export const Small = () => <Button size="sm">Request this</Button>;
export const WithIcon = () => <Button href="https://atworks.co.in" icon={<Arrow />}>Visit live site</Button>;
