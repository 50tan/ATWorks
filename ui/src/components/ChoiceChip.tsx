import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../cx';

export interface ChoiceChipProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type'> {
  /** Visible label. */
  label: ReactNode;
  /** `checkbox` for multi-select (default), `radio` for single-select groups sharing a `name`. */
  type?: 'checkbox' | 'radio';
}

/**
 * Form pill backed by a real checkbox or radio input, so it submits with the form and works with the keyboard.
 * Fills brand blue when checked. Wrap a set in a fieldset with a legend.
 */
export function ChoiceChip({ label, type = 'checkbox', className, ...rest }: ChoiceChipProps) {
  return (
    <label className={cx('atw-choice', className)}>
      <input type={type} className="atw-choice__input" {...rest} />
      <span className="atw-choice__label">{label}</span>
    </label>
  );
}
