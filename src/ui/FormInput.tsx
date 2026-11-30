import { JSX } from 'preact';

export interface FormInputProps {
  id: string;
  label: string;
  value: string | number;
  type?: 'text' | 'date' | 'number' | 'email';
  placeholder?: string;
  error?: string | null;
  helperText?: string;
  required?: boolean;
  min?: number | string;
  max?: number | string;
  step?: number | string;
  onChange: (e: JSX.TargetedEvent<HTMLInputElement>) => void;
  className?: string;
}

export function FormInput({
  id,
  label,
  value,
  type = 'text',
  placeholder,
  error,
  helperText,
  required,
  min,
  max,
  step,
  onChange,
  className = '',
}: FormInputProps): JSX.Element {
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
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        step={step}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        onInput={onChange}
        className="form-control"
      />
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
