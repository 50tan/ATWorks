import { ChoiceChip } from '@atworks/ui';

export const Unchecked = () => <ChoiceChip label="Web Apps" name="services" value="webapp" />;
export const Checked = () => <ChoiceChip label="Landing Pages" name="services" value="landing" defaultChecked />;
export const ServicePicker = () => (
  <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
    <legend style={{ fontWeight: 600, marginBottom: 10 }}>What do you need? (pick any)</legend>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <ChoiceChip label="Landing Pages" name="services" value="landing" defaultChecked />
      <ChoiceChip label="Business Websites" name="services" value="business" />
      <ChoiceChip label="Portfolios" name="services" value="portfolio" />
      <ChoiceChip label="Web Apps" name="services" value="webapp" defaultChecked />
      <ChoiceChip label="Domain & Hosting" name="services" value="launch" />
    </div>
  </fieldset>
);
export const RadioGroup = () => (
  <div style={{ display: 'flex', gap: 8 }}>
    <ChoiceChip type="radio" label="Hire us" name="role" value="client" defaultChecked />
    <ChoiceChip type="radio" label="Just saying hi" name="role" value="hello" />
  </div>
);
