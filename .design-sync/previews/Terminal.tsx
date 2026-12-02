import { Terminal } from '@atworks/ui';

export const StudioLog = () => (
  <div style={{ maxWidth: 420 }}>
    <Terminal lines={['> atworks new --client you', '[ok] requirements received', '[ok] design approved', '[ok] built & tested', '[ok] live on your domain']} />
  </div>
);
export const Short = () => (
  <div style={{ maxWidth: 420 }}>
    <Terminal lines={['> npm run deploy', '[ok] deployed to atworks.co.in']} />
  </div>
);
