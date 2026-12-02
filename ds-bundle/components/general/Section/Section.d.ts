import * as React from 'react';

/**
 * Section — from @atworks/ui@0.1.0.
 */
export interface SectionProps {
  /** Script line above the title. */
  eyebrow?: React.ReactNode;
  /** Section title (DisplayHeading lg). */
  title?: React.ReactNode;
  /** Short paragraph under the title. */
  intro?: React.ReactNode;
  /** `light` merino page, or `dark` brand-blue band with merino text. */
  tone?: "light" | "dark";
  children?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
}

export declare const Section: React.ComponentType<SectionProps>;
