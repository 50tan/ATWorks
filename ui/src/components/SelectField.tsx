import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../cx';

export interface SelectFieldProps extends ComponentPropsWithoutRef<'select'> {
  /** Visible label above the select. */
  label: ReactNode;
  /** Options as plain strings, or value/label pairs. */
  options: Array<string | { value: string; label: string }>;
  /** Muted text after the label. */
  hint?: ReactNode;
}

/** Labelled native select styled like TextField (budget ranges, timelines). */
export function SelectField({ label, options, hint, className, id, ...rest }: SelectFieldProps) {
  const auto = useId(), fid = id ?? auto;
  return (
    <label className={cx('atw-field', className)} htmlFor={fid}>
      <span>{label}{hint && <> <span className="atw-field__hint">{hint}</span></>}</span>
      <select id={fid} className="atw-field__control" {...rest}>
        {options.map(o => typeof o === 'string' ? <option key={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}
