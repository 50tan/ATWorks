import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cx } from '../cx';
import { Eyebrow } from './Eyebrow';
import { DisplayHeading } from './DisplayHeading';

export interface SectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  /** Script line above the title. */
  eyebrow?: ReactNode;
  /** Section title (DisplayHeading lg). */
  title?: ReactNode;
  /** Short paragraph under the title. */
  intro?: ReactNode;
  /** `light` merino page, or `dark` brand-blue band with merino text. */
  tone?: 'light' | 'dark';
  children?: ReactNode;
}

/** Page section: 80px vertical rhythm, centred 1180px column, optional Eyebrow + DisplayHeading + intro header. */
export function Section({ eyebrow, title, intro, tone = 'light', children, className, ...rest }: SectionProps) {
  return (
    <section className={cx('atw-section', tone === 'dark' && 'atw-section--dark', className)} {...rest}>
      <div className="atw-section__inner">
        {(eyebrow || title || intro) && (
          <header className="atw-section__header">
            {eyebrow && <Eyebrow onDark={tone === 'dark'}>{eyebrow}</Eyebrow>}
            {title && <DisplayHeading>{title}</DisplayHeading>}
            {intro && <p className="atw-section__intro">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
