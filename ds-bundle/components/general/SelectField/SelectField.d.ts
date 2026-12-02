import * as React from 'react';

/**
 * SelectField — from @atworks/ui@0.1.0.
 */
export interface SelectFieldProps {
  /** Visible label above the select. */
  label: React.ReactNode;
  /** Options as plain strings, or value/label pairs. */
  options: (string | { value: string; label: string; })[];
  /** Muted text after the label. */
  hint?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const SelectField: React.ComponentType<SelectFieldProps>;
