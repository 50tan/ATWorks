import { TextArea } from '@atworks/ui';

export const Default = () => (
  <div style={{ maxWidth: 480 }}>
    <TextArea label="Describe your project" name="message" placeholder="What should the site do? Who is it for? Pages or features you have in mind?" />
  </div>
);
export const Filled = () => (
  <div style={{ maxWidth: 480 }}>
    <TextArea label="Describe your project" name="message" defaultValue="A website for our café in Hyderabad: menu, photos, opening hours and a table booking form." />
  </div>
);
export const WithError = () => (
  <div style={{ maxWidth: 480 }}>
    <TextArea label="Describe your project" name="message" error="Tell us a little about the project so we can quote it." />
  </div>
);
