import * as React from 'react';

/**
 * DisplayHeading — from @atworks/ui@0.1.0.
 */
export interface DisplayHeadingProps {
  /** Heading element to render. */
  as?: "h1" | "h2" | "h3" | "h4";
  /** `xl` hero (4-7.5rem), `lg` section title (2.6-4rem), `md` card title (1.8rem), `sm` label (1.3rem). */
  size?: "sm" | "md" | "lg" | "xl";
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const DisplayHeading: React.ComponentType<DisplayHeadingProps>;
