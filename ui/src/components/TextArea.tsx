import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '../cx';

export interface TextAreaProps extends ComponentPropsWithoutRef<'textarea'> {
  /** Visible label above the textarea. */
  label: ReactNode;
  /** Muted text after the label, e.g. "(optional)". */
  hint?: ReactNode;
  /** Error message; turns the border red. */
  error?: ReactNode;
}

/** Labelled multi-line input (min 120px, vertically resizable) for project descriptions and messages. */
export function TextArea({ label, hint, error, className, id, ...rest }: TextAreaProps) {
  const auto = useId(), fid = id ?? auto, eid = `${fid}-err`;
  return (
    <label className={cx('atw-field', !!error && 'atw-field--invalid', className)} htmlFor={fid}>
      <span>{label}{hint && <> <span className="atw-field__hint">{hint}</span></>}</span>
      <textarea id={fid} className="atw-field__control" aria-invalid={!!error || undefined} aria-describedby={error ? eid : undefined} {...rest} />
      {error && <span id={eid} className="atw-field__error">{error}</span>}
    </label>
  );
}
