import * as React from 'react';

/**
 * Avatar — from @atworks/ui@0.1.0.
 */
export interface AvatarProps {
  /** One or two letters shown in Bebas Neue. */
  initials: string;
  /** `sm` 36px, `md` 56px, `lg` 76px. */
  size?: "sm" | "md" | "lg";
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const Avatar: React.ComponentType<AvatarProps>;
