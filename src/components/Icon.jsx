import { Globe, LayoutDashboard, Palette, Rocket, Store, Wrench } from 'lucide-react';

// icons that src/data.js may name; add one here before using it there
const SERVICE_ICONS = { globe: Globe, 'layout-dashboard': LayoutDashboard, palette: Palette, rocket: Rocket, store: Store, wrench: Wrench };

export default function ServiceIcon({ name }) {
  const I = SERVICE_ICONS[name];
  return I ? <I /> : null;
}
