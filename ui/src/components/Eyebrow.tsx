import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../cx';

export interface EyebrowProps extends ComponentPropsWithoutRef<'p'> {
  /** Use merino text on brand-blue backgrounds. */
  onDark?: boolean;
}

/** Yellowtail script line placed above a DisplayHeading ("What we do", "Things we made"). Keep it short and friendly. */
export function Eyebrow({ onDark, className, ...rest }: EyebrowProps) {
  return <p className={cx('atw-eyebrow', onDark && 'atw-eyebrow--onDark', className)} {...rest} />;
}
