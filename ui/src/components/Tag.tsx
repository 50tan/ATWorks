import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../cx';

export interface TagProps extends ComponentPropsWithoutRef<'span'> {}

/** Small outlined pill for non-interactive labels such as tech stack or project type. Inherits the text colour. */
export function Tag({ className, ...rest }: TagProps) {
  return <span className={cx('atw-tag', className)} {...rest} />;
}

export interface TagListProps extends ComponentPropsWithoutRef<'div'> {
  /** Labels to render as Tags. */
  tags: string[];
}

/** A wrapping row of Tags. */
export function TagList({ tags, className, ...rest }: TagListProps) {
  return <div className={cx('atw-tags', className)} {...rest}>{tags.map(t => <Tag key={t}>{t}</Tag>)}</div>;
}
