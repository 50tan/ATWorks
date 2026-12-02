import { Timeline } from '@atworks/ui';

const steps = [
  { label: 'Step 01', title: 'Share requirements', text: 'Fill in the form with what you need, your budget and your timeline.' },
  { label: 'Step 02', title: 'We talk', text: 'We get back to you, ask questions and agree on scope and a quote.' },
  { label: 'Step 03', title: 'We build', text: 'You get preview links along the way and tell us what to change.' },
  { label: 'Step 04', title: 'Launch', text: 'We put it live on your domain and stay around for fixes.' },
];

export const OnDark = () => (
  <div style={{ background: 'var(--atw-venice)', color: 'var(--atw-merino)', padding: 32 }}>
    <Timeline steps={steps} />
  </div>
);
export const ThreeSteps = () => (
  <div style={{ padding: 8 }}>
    <Timeline steps={steps.slice(0, 3)} />
  </div>
);
