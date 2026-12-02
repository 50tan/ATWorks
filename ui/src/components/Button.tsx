import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../cx';

type Common = {
  /** `primary` = solid brand blue with a sky offset shadow; `secondary` = merino with a blue offset shadow. */
  variant?: 'primary' | 'secondary';
  /** `sm` for card actions and dense rows. */
  size?: 'md' | 'sm';
  /** Optional icon rendered after the label (e.g. an arrow). */
  icon?: ReactNode;
  children?: ReactNode;
};

export type ButtonProps = Common &
  (({ href?: undefined } & ComponentPropsWithoutRef<'button'>) | ({ href: string } & ComponentPropsWithoutRef<'a'>));

/**
 * Uppercase Bebas Neue button with a hard offset shadow that lifts on hover. Pass `href` to render a link
 * that looks identical. Use one `primary` per group and `secondary` for the alternative action.
 */
export function Button({ variant = 'primary', size = 'md', icon, children, className, ...rest }: ButtonProps) {
  const cls = cx('atw-btn', variant === 'secondary' && 'atw-btn--secondary', size === 'sm' && 'atw-btn--sm', className);
  const content = <>{children}{icon}</>;
  if ('href' in rest && rest.href !== undefined) return <a className={cls} {...(rest as ComponentPropsWithoutRef<'a'>)}>{content}</a>;
  const { type = 'button', ...btn } = rest as ComponentPropsWithoutRef<'button'>;
  return <button type={type} className={cls} {...btn}>{content}</button>;
}
