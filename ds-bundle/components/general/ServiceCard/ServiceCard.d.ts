import * as React from 'react';

/**
 * ServiceCard — from @atworks/ui@0.1.0.
 */
export interface ServiceCardProps {
  /** An SVG icon (24x24 viewBox, stroke currentColor), shown in a sky tile. */
  icon?: React.ReactNode;
  /** Service name, e.g. "Landing Pages". */
  title: string;
  /** One or two sentences on what the client gets. */
  description: string;
  /** Call to action, usually a small Button ("Request this"). */
  action?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  /** `paper` = merino body; `blue` = brand-blue body with merino text and a sky title bar. */
  variant?: "paper" | "blue";
  /** Dashed border and no shadow: for empty states and "add new" placeholders. */
  dashed?: boolean;
  /** Tilt the window in 3D toward the pointer. Ignored when the user prefers reduced motion. */
  tilt?: boolean;
  /** Elements placed at the right end of the title bar, such as a close button. */
  actions?: React.ReactNode;
  /** Remove the 24px body padding, e.g. when the body starts with a full-bleed image. */
  flush?: boolean;
}

export declare const ServiceCard: React.ComponentType<ServiceCardProps>;
