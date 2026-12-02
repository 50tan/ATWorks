import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../cx';

export interface DisplayHeadingProps extends ComponentPropsWithoutRef<'h2'> {
  /** Heading element to render. */
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  /** `xl` hero (4-7.5rem), `lg` section title (2.6-4rem), `md` card title (1.8rem), `sm` label (1.3rem). */
  size?: 'xl' | 'lg' | 'md' | 'sm';
}

/** Uppercase Bebas Neue heading in brand blue. The workhorse title style: sections, cards, dialogs. */
export function DisplayHeading({ as: Tag = 'h2', size = 'lg', className, ...rest }: DisplayHeadingProps) {
  return <Tag className={cx('atw-display', `atw-display--${size}`, className)} {...rest} />;
}
