import type { ReactNode } from 'react';

interface SectionHeaderProps {
  as?: 'h1' | 'h2';
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  as = 'h2',
  eyebrow,
  title,
  description,
  action,
  className = '',
}: SectionHeaderProps) {
  const Tag = as;
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="max-w-2xl">
        {eyebrow && <p className="craft-eyebrow mb-2">{eyebrow}</p>}
        <Tag className={as === 'h1' ? 'craft-h1' : 'craft-h2'}>{title}</Tag>
        {description && (
          <p className="mt-2.5 text-sm leading-relaxed text-sepia sm:text-base">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
