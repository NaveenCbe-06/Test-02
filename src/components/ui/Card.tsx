import type { HTMLAttributes, ReactNode } from 'react';

export type CardTone = 'default' | 'interactive' | 'soft' | 'featured';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: CardTone;
  children: ReactNode;
}

const toneClasses: Record<CardTone, string> = {
  default: 'craft-card',
  interactive: 'craft-card-interactive',
  soft: 'craft-card-soft',
  featured: 'craft-card-featured',
};

export function Card({
  tone = 'default',
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div className={`${toneClasses[tone]} ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardBody({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`p-5 sm:p-6 ${className}`}>{children}</div>;
}

export function CardFooter({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`border-t border-stone/70 px-5 py-3.5 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}
