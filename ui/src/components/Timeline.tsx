import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import { cx } from '../cx';

export interface TimelineStep {
  /** Small label above the title, e.g. "Step 01". */
  label?: string;
  title: string;
  text?: string;
}

export interface TimelineProps extends ComponentPropsWithoutRef<'ol'> {
  /** The steps, in order. 3-5 reads best; collapses to two columns on narrow screens. */
  steps: TimelineStep[];
}

/** Horizontal process timeline: dashed sky connector with a dot per step. Best on a dark Section. */
export function Timeline({ steps, className, style, ...rest }: TimelineProps) {
  return (
    <ol className={cx('atw-timeline', className)} style={{ '--atw-steps': steps.length, ...style } as CSSProperties} {...rest}>
      {steps.map((s, i) => (
        <li key={i} className="atw-timeline__step">
          {s.label && <span className="atw-timeline__label">{s.label}</span>}
          <h3 className="atw-timeline__title">{s.title}</h3>
          {s.text && <p className="atw-timeline__text">{s.text}</p>}
        </li>
      ))}
    </ol>
  );
}
