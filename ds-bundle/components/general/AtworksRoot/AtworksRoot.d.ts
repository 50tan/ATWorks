import * as React from 'react';

/**
 * AtworksRoot — from @atworks/ui@0.1.0.
 */
export interface AtworksRootProps {
  /** Set false to keep the parent's background instead of the merino page colour. */
  background?: boolean;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const AtworksRoot: React.ComponentType<AtworksRootProps>;
