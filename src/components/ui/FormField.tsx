import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  helper?: string;
  error?: string;
  children: ReactNode;
}

export function FormField({ id, label, helper, error, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="craft-label">
        {label}
      </label>
      {children}
      {error ? (
        <p className="craft-field-error" role="alert">
          {error}
        </p>
      ) : (
        helper && <p className="craft-helper">{helper}</p>
      )}
    </div>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function Input({ hasError = false, className = '', ...props }: InputProps) {
  return (
    <input
      className={`craft-input ${hasError ? 'craft-input-error' : ''} ${className}`}
      {...props}
    />
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export function Select({ hasError = false, className = '', children, ...props }: SelectProps) {
  return (
    <select
      className={`craft-select ${hasError ? 'craft-input-error' : ''} ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function Textarea({ hasError = false, className = '', ...props }: TextareaProps) {
  return (
    <textarea
      className={`craft-textarea ${hasError ? 'craft-input-error' : ''} ${className}`}
      {...props}
    />
  );
}
