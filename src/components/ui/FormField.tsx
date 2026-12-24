import { AlertCircle } from 'lucide-react';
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
        <p
          id={`${id}-error`}
          className="craft-field-error inline-flex items-start gap-1.5"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : (
        helper && (
          <p id={`${id}-helper`} className="craft-helper">
            {helper}
          </p>
        )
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
      aria-invalid={hasError || undefined}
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
      aria-invalid={hasError || undefined}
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
      aria-invalid={hasError || undefined}
      className={`craft-textarea ${hasError ? 'craft-input-error' : ''} ${className}`}
      {...props}
    />
  );
}
