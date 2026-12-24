import type { ReactNode } from 'react';

type BadgeTone = 'neutral' | 'terracotta' | 'indigo' | 'sage' | 'ochre';

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-sand text-sepia border-stone',
  terracotta: 'bg-terracotta/10 text-terracotta-dark border-terracotta/25',
  indigo: 'bg-indigo/10 text-indigo border-indigo/25',
  sage: 'bg-sage/10 text-sage border-sage/25',
  ochre: 'bg-ochre/12 text-[#865E20] border-ochre/30',
};

export function Badge({ tone = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
