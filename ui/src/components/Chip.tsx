import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../cx';

export interface ChipProps extends ComponentPropsWithoutRef<'button'> {
  /** Selected state; fills the chip brand blue and sets aria-pressed. */
  selected?: boolean;
}

/** Rounded uppercase toggle button for filters (e.g. project tags). Group several in a row with an aria-label on the group. */
export function Chip({ selected = false, className, type = 'button', ...rest }: ChipProps) {
  return <button type={type} aria-pressed={selected} className={cx('atw-chip', className)} {...rest} />;
}
