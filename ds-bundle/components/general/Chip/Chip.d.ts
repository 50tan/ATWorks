import * as React from 'react';

/**
 * Chip — from @atworks/ui@0.1.0.
 */
export interface ChipProps {
  /** Selected state; fills the chip brand blue and sets aria-pressed. */
  selected?: boolean;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const Chip: React.ComponentType<ChipProps>;
