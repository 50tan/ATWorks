import * as React from 'react';

/**
 * Terminal — from @atworks/ui@0.1.0.
 */
export interface TerminalProps {
  /** Lines to show, top to bottom. */
  lines: string[];
  /** Type the lines out character by character and loop. Shows them all at once under reduced motion. */
  typing?: boolean;
  /** Milliseconds per character while typing. */
  speed?: number;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
}

export declare const Terminal: React.ComponentType<TerminalProps>;
