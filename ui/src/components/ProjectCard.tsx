import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../cx';
import { DisplayHeading } from './DisplayHeading';
import { TagList } from './Tag';

export interface ProjectCardProps extends Omit<ComponentPropsWithoutRef<'button'>, 'title'> {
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
}

/** Clickable portfolio card: a Window with a 16:10 thumbnail, title, summary and tags. Renders as a button; open details in onClick. */
export function ProjectCard({ title, year, summary, tags = [], image, className, type = 'button', ...rest }: ProjectCardProps) {
  return (
    <button type={type} className={cx('atw-win atw-project', className)} aria-label={`Open ${title}`} {...rest}>
      <div className="atw-win__bar">
        <i className="atw-win__light" aria-hidden="true" /><i className="atw-win__light" aria-hidden="true" /><i className="atw-win__light" aria-hidden="true" />
        {year != null && <b className="atw-win__title">{year}</b>}
      </div>
      <div className="atw-project__thumb">
        {image ? <img src={image} alt="" loading="lazy" /> : <span className="atw-project__placeholder">{title.split(' ')[0]}</span>}
      </div>
      <div className="atw-win__body">
        <DisplayHeading as="h3" size="md">{title}</DisplayHeading>
        <p className="atw-project__summary">{summary}</p>
        {tags.length > 0 && <TagList tags={tags} />}
      </div>
    </button>
  );
}
