import * as React from 'react';

/**
 * TagList — from @atworks/ui@0.1.0.
 */
export interface TagListProps {
  /** Labels to render as Tags. */
  tags: string[];
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const TagList: React.ComponentType<TagListProps>;
