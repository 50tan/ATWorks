import * as React from 'react';

/**
 * ProjectCard — from @atworks/ui@0.1.0.
 */
export interface ProjectCardProps {
  /** Project name. */
  title: string;
  /** Shown in the title bar. */
  year?: string | number;
  /** One-line description. */
  summary: string;
  /** Category labels shown as Tags. */
  tags?: string[];
  /** Screenshot URL (16:10 works best). Without it, the first word of the title fills the thumbnail. */
  image?: string;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const ProjectCard: React.ComponentType<ProjectCardProps>;
