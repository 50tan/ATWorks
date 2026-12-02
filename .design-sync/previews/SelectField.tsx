import { SelectField } from '@atworks/ui';

export const Budget = () => (
  <div style={{ maxWidth: 320 }}>
    <SelectField label="Budget" name="budget" options={['Under ₹10k', '₹10k – ₹25k', '₹25k – ₹50k', '₹50k+', 'Not sure yet']} />
  </div>
);
export const Timeline = () => (
  <div style={{ maxWidth: 320 }}>
    <SelectField label="Timeline" name="timeline" defaultValue="2 – 4 weeks" options={['ASAP (under 2 weeks)', '2 – 4 weeks', '1 – 2 months', 'Flexible']} />
  </div>
);
export const ValueLabelPairs = () => (
  <div style={{ maxWidth: 320 }}>
    <SelectField label="I want to" name="role" options={[{ value: 'client', label: 'Hire ATWorks' }, { value: 'collab', label: 'Collaborate on a project' }]} />
  </div>
);
