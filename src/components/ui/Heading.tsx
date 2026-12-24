import type { ReactNode } from 'react';

export type HeadingLevel = 'h1' | 'h2' | 'h3';

interface HeadingProps {
  as?: HeadingLevel;
  eyebrow?: string;
  lead?: string;
  children: ReactNode;
  className?: string;
}

const levelClasses: Record<HeadingLevel, string> = {
  h1: 'craft-h1',
  h2: 'craft-h2',
  h3: 'craft-h3',
};

export function Heading({
  as = 'h2',
  eyebrow,
  lead,
  children,
  className = '',
}: HeadingProps) {
  const Tag = as;
  return (
    <div className={className}>
      {eyebrow && <p className="craft-eyebrow mb-2">{eyebrow}</p>}
      <Tag className={levelClasses[as]}>{children}</Tag>
      {lead && <p className="craft-lead mt-3 max-w-2xl">{lead}</p>}
    </div>
  );
}
