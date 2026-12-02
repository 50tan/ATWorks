import * as React from 'react';

/**
 * Timeline — from @atworks/ui@0.1.0.
 */
export interface TimelineProps {
  /** The steps, in order. 3-5 reads best; collapses to two columns on narrow screens. */
  steps: TimelineStep[];
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const Timeline: React.ComponentType<TimelineProps>;
