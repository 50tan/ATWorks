import type { ReactNode } from 'react';
import { ServiceCard, Button } from '@atworks/ui';

// Icons: Lucide (ISC licence), 24x24, stroke currentColor.
const svg = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);
const Globe = () => svg(<><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></>);
const Wrench = () => svg(<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />);
const Layout = () => svg(<><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></>);

export const WebApps = () => (
  <div style={{ maxWidth: 340 }}>
    <ServiceCard icon={<Layout />} title="Web Apps" description="Dashboards, booking systems, trackers and tools with logins and a real database." action={<Button size="sm">Request this</Button>} />
  </div>
);
export const Grid = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 28 }}>
    <ServiceCard icon={<Wrench />} title="Redesign & Fixes" description="Give an old or broken site a modern look, better speed and working forms." action={<Button size="sm">Request this</Button>} />
    <ServiceCard icon={<Globe />} title="Domain & Hosting" description="We connect your domain, set up hosting and SSL, and keep the site online." action={<Button size="sm">Request this</Button>} />
  </div>
);
export const NoAction = () => (
  <div style={{ maxWidth: 340 }}>
    <ServiceCard icon={<Globe />} title="Domain & Hosting" description="We connect your domain, set up hosting and SSL, and keep the site online." />
  </div>
);
