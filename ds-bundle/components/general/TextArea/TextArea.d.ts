import * as React from 'react';

/**
 * TextArea — from @atworks/ui@0.1.0.
 * @replaces textarea
 */
export interface TextAreaProps {
  /** Visible label above the textarea. */
  label: React.ReactNode;
  /** Muted text after the label, e.g. "(optional)". */
  hint?: React.ReactNode;
  /** Error message; turns the border red. */
  error?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const TextArea: React.ComponentType<TextAreaProps>;
