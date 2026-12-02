import { useRef, type ComponentPropsWithoutRef, type ReactNode, type PointerEvent } from 'react';
import { cx } from '../cx';

export interface WindowProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** Text in the title bar, shown in spaced uppercase (e.g. "PROFILE.EXE"). Omit for lights only. */
  title?: ReactNode;
  /** `paper` = merino body; `blue` = brand-blue body with merino text and a sky title bar. */
  variant?: 'paper' | 'blue';
  /** Dashed border and no shadow: for empty states and "add new" placeholders. */
  dashed?: boolean;
  /** Tilt the window in 3D toward the pointer. Ignored when the user prefers reduced motion. */
  tilt?: boolean;
  /** Elements placed at the right end of the title bar, such as a close button. */
  actions?: ReactNode;
  /** Remove the 24px body padding, e.g. when the body starts with a full-bleed image. */
  flush?: boolean;
  children?: ReactNode;
}

/**
 * The ATWorks signature container: a retro OS window with a 3px brand-blue border, red/amber/green
 * title-bar lights and a hard 6px offset shadow. Use it for every card, panel, form and dialog surface.
 */
export function Window({ title, variant = 'paper', dashed, tilt, actions, flush, children, className, onPointerMove, onPointerLeave, ...rest }: WindowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const el = ref.current;
    if (!tilt || !el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--atw-ry', ((e.clientX - r.left) / r.width - 0.5) * 14 + 'deg');
    el.style.setProperty('--atw-rx', ((e.clientY - r.top) / r.height - 0.5) * -14 + 'deg');
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    ref.current?.style.setProperty('--atw-rx', '0deg');
    ref.current?.style.setProperty('--atw-ry', '0deg');
  };
  return (
    <div ref={ref} className={cx('atw-win', variant === 'blue' && 'atw-win--blue', dashed && 'atw-win--dashed', tilt && 'atw-tilt', className)}
      onPointerMove={move} onPointerLeave={leave} {...rest}>
      <div className="atw-win__bar">
        <i className="atw-win__light" aria-hidden="true" /><i className="atw-win__light" aria-hidden="true" /><i className="atw-win__light" aria-hidden="true" />
        {title != null && <b className="atw-win__title">{title}</b>}
        {actions && <span className="atw-win__actions">{actions}</span>}
      </div>
      {flush ? children : <div className="atw-win__body">{children}</div>}
    </div>
  );
}
