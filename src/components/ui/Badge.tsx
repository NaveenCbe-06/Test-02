import type { ReactNode } from 'react';

type BadgeTone = 'neutral' | 'terracotta' | 'indigo' | 'sage' | 'ochre';

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-sand text-sepia border-stone-strong/60',
  terracotta: 'bg-terracotta-soft text-terracotta-dark border-terracotta/25',
  indigo: 'bg-indigo-soft text-indigo border-indigo/20',
  sage: 'bg-sage-soft text-sage border-sage/25',
  ochre: 'bg-ochre-soft text-ochre-dark border-ochre/30',
};

export function Badge({ tone = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wide ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
