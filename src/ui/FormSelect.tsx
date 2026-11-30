import { JSX } from 'preact';

export interface OptionItem {
  label: string;
  value: string;
}

export interface FormSelectProps {
  id: string;
  label: string;
  value: string;
  options: OptionItem[];
  error?: string | null;
  helperText?: string;
  required?: boolean;
  onChange: (e: JSX.TargetedEvent<HTMLSelectElement>) => void;
  className?: string;
}

export function FormSelect({
  id,
  label,
  value,
  options,
  error,
  helperText,
  required,
  onChange,
  className = '',
}: FormSelectProps): JSX.Element {
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  let describedBy = '';
  if (error) describedBy = errorId;
  else if (helperText) describedBy = helperId;

  return (
    <div className={`form-group ${error ? 'has-error' : ''} ${className}`.trim()}>
      <label htmlFor={id} className="form-label">
        {label}
        {required && (
          <span className="text-danger" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      <select
        id={id}
        value={value}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        onChange={onChange}
        className="form-control"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <div id={errorId} className="form-error-msg" role="alert">
          {error}
        </div>
      )}
      {!error && helperText && (
        <div id={helperId} className="form-helper-text">
          {helperText}
        </div>
      )}
    </div>
  );
}
