import { Section, Button } from '@atworks/ui';

export const Light = () => (
  <Section eyebrow="What we do" title="Services" intro="Pick what fits. Not sure? Describe your idea in the form and we will suggest the right approach.">
    <Button>Send requirements</Button>
  </Section>
);
export const Dark = () => (
  <Section tone="dark" eyebrow="How we work" title="From idea to live">
    <p style={{ margin: 0, maxWidth: '60ch' }}>Four steps, with a preview link at every stage so nothing surprises you at launch.</p>
  </Section>
);
