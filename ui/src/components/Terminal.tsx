import { useEffect, useState, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../cx';

export interface TerminalProps extends Omit<ComponentPropsWithoutRef<'pre'>, 'children'> {
  /** Lines to show, top to bottom. */
  lines: string[];
  /** Type the lines out character by character and loop. Shows them all at once under reduced motion. */
  typing?: boolean;
  /** Milliseconds per character while typing. */
  speed?: number;
}

/**
 * Dark monospace panel in deep ink with a sky border. Its height is fixed to the number of lines, so typing
 * never resizes the surrounding layout. Lines do not wrap: keep them under about 28 characters for phones.
 */
export function Terminal({ lines, typing = false, speed = 38, className, style, ...rest }: TerminalProps) {
  const [text, setText] = useState(typing ? '' : lines.join('\n'));
  useEffect(() => {
    if (!typing || matchMedia('(prefers-reduced-motion: reduce)').matches) { setText(lines.join('\n')); return; }
    let alive = true;
    const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
    (async () => {
      while (alive) {
        let out = '';
        for (const line of lines) {
          for (const ch of line) { if (!alive) return; out += ch; setText(out); await wait(speed); }
          out += '\n'; setText(out); await wait(speed * 10);
        }
        await wait(2600);
      }
    })();
    return () => { alive = false; };
  }, [typing, speed, lines.join('\n')]);
  return <pre className={cx('atw-term', className)} style={{ height: `${lines.length * 1.5}em`, boxSizing: 'content-box', ...style }} {...rest}>{text}</pre>;
}
