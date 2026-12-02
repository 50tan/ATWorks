import * as React from 'react';

/**
 * TextField — from @atworks/ui@0.1.0.
 * @replaces input
 */
export interface TextFieldProps {
  /** Visible label above the input. */
  label: React.ReactNode;
  /** Muted text after the label, e.g. "(optional)". */
  hint?: React.ReactNode;
  /** Error message; turns the border red and links it with aria-describedby. */
  error?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const TextField: React.ComponentType<TextFieldProps>;
