import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../cx';

export interface AtworksRootProps extends ComponentPropsWithoutRef<'div'> {
  /** Set false to keep the parent's background instead of the merino page colour. */
  background?: boolean;
}

/**
 * Root wrapper for anything built with ATWorks components. Applies the Barlow body font, ink text colour,
 * merino background, border-box sizing and the dashed focus ring. Wrap each page or screen in it once.
 */
export function AtworksRoot({ background = true, className, style, ...rest }: AtworksRootProps) {
  return <div className={cx('atw-root', className)} style={background ? style : { background: 'transparent', ...style }} {...rest} />;
}
