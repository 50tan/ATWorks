import * as React from 'react';

/**
 * ChoiceChip — from @atworks/ui@0.1.0.
 */
export interface ChoiceChipProps {
  /** Visible label. */
  label: React.ReactNode;
  /** `checkbox` for multi-select (default), `radio` for single-select groups sharing a `name`. */
  type?: "checkbox" | "radio";
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const ChoiceChip: React.ComponentType<ChoiceChipProps>;
