import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'craft-btn-primary',
  secondary: 'craft-btn-secondary',
  soft: 'craft-btn-soft',
  outline: 'craft-btn-outline',
  ghost: 'craft-btn-ghost',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'craft-btn-sm',
  md: 'craft-btn-md',
  lg: 'craft-btn-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`craft-btn ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
