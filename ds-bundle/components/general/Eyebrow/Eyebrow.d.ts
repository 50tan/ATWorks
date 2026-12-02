import * as React from 'react';

/**
 * Eyebrow — from @atworks/ui@0.1.0.
 */
export interface EyebrowProps {
  /** Use merino text on brand-blue backgrounds. */
  onDark?: boolean;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const Eyebrow: React.ComponentType<EyebrowProps>;
