import { TextField } from '@atworks/ui';

export const Default = () => <div style={{ maxWidth: 360 }}><TextField label="Your name" name="name" placeholder="Priya Sharma" required /></div>;
export const Optional = () => <div style={{ maxWidth: 360 }}><TextField label="Phone / WhatsApp" hint="(optional)" type="tel" name="phone" /></div>;
export const WithError = () => <div style={{ maxWidth: 360 }}><TextField label="Email" type="email" name="email" defaultValue="priya@" error="Enter a full email address, like priya@example.com" /></div>;
export const TwoUp = () => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, maxWidth: 560 }}>
    <TextField label="Your name" name="name" />
    <TextField label="Email" type="email" name="email" />
  </div>
);
