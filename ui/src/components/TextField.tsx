import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../cx';

export interface TextFieldProps extends ComponentPropsWithoutRef<'input'> {
  /** Visible label above the input. */
  label: ReactNode;
  /** Muted text after the label, e.g. "(optional)". */
  hint?: ReactNode;
  /** Error message; turns the border red and links it with aria-describedby. */
  error?: ReactNode;
}

/** Labelled single-line input: paper background, 2.5px brand-blue border, square corners. */
export function TextField({ label, hint, error, className, id, ...rest }: TextFieldProps) {
  const auto = useId(), fid = id ?? auto, eid = `${fid}-err`;
  return (
    <label className={cx('atw-field', !!error && 'atw-field--invalid', className)} htmlFor={fid}>
      <span>{label}{hint && <> <span className="atw-field__hint">{hint}</span></>}</span>
      <input id={fid} className="atw-field__control" aria-invalid={!!error || undefined} aria-describedby={error ? eid : undefined} {...rest} />
      {error && <span id={eid} className="atw-field__error">{error}</span>}
    </label>
  );
}
