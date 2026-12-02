import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../cx';

export interface AvatarProps extends ComponentPropsWithoutRef<'span'> {
  /** One or two letters shown in Bebas Neue. */
  initials: string;
  /** `sm` 36px, `md` 56px, `lg` 76px. */
  size?: 'sm' | 'md' | 'lg';
}

/** Circular sky-blue initials badge with a brand-blue ring. Decorative by default: pair it with the person's name in text. */
export function Avatar({ initials, size = 'md', className, ...rest }: AvatarProps) {
  return <span aria-hidden="true" className={cx('atw-avatar', `atw-avatar--${size}`, className)} {...rest}>{initials}</span>;
}
