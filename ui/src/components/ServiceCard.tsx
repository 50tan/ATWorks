import type { ReactNode } from 'react';
import { cx } from '../cx';
import { Window, type WindowProps } from './Window';
import { DisplayHeading } from './DisplayHeading';

export interface ServiceCardProps extends Omit<WindowProps, 'title' | 'children'> {
  /** An SVG icon (24x24 viewBox, stroke currentColor), shown in a sky tile. */
  icon?: ReactNode;
  /** Service name, e.g. "Landing Pages". */
  title: string;
  /** One or two sentences on what the client gets. */
  description: string;
  /** Call to action, usually a small Button ("Request this"). */
  action?: ReactNode;
}

/** A service offering in a Window: icon tile, display title, description and an action pinned to the bottom. */
export function ServiceCard({ icon, title, description, action, className, ...rest }: ServiceCardProps) {
  return (
    <Window className={cx('atw-service', className)} {...rest}>
      {icon && <span className="atw-service__icon" aria-hidden="true">{icon}</span>}
      <DisplayHeading as="h3" size="md">{title}</DisplayHeading>
      <p className="atw-service__text">{description}</p>
      {action && <div>{action}</div>}
    </Window>
  );
}
