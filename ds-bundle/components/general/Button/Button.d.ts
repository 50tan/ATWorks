import * as React from 'react';

/**
 * Button — from @atworks/ui@0.1.0.
 * @replaces button
 */
export interface ButtonProps {
  /** `primary` = solid brand blue with a sky offset shadow; `secondary` = merino with a blue offset shadow. */
  variant?: "primary" | "secondary";
  /** `sm` for card actions and dense rows. */
  size?: "sm" | "md";
  /** Optional icon rendered after the label (e.g. an arrow). */
  icon?: React.ReactNode;
  children?: React.ReactNode;
  href?: string;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
}

export declare const Button: React.ComponentType<ButtonProps>;
