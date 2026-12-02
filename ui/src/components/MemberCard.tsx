import { cx } from '../cx';
import { Window, type WindowProps } from './Window';
import { Avatar } from './Avatar';
import { DisplayHeading } from './DisplayHeading';

export interface MemberCardProps extends Omit<WindowProps, 'title' | 'children'> {
  /** Person's name. Also used, uppercased, as the window title ("TANISHQ.EXE"). */
  name: string;
  /** Role line under the name. */
  role: string;
  /** Avatar letters; defaults to the first letter of the name. */
  initials?: string;
}

/** Team member card: a Window titled NAME.EXE with a large Avatar, name and role. */
export function MemberCard({ name, role, initials, className, ...rest }: MemberCardProps) {
  return (
    <Window title={`${name.toUpperCase()}.EXE`} className={cx('atw-member', className)} {...rest}>
      <Avatar initials={initials ?? name.charAt(0)} size="lg" />
      <div>
        <DisplayHeading as="h3" size="md">{name}</DisplayHeading>
        <p className="atw-member__role">{role}</p>
      </div>
    </Window>
  );
}
