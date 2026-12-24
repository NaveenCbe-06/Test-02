import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone bg-cream/80 px-6 py-14 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sand text-terracotta">
        {icon}
      </div>
      <h3 className="text-xl font-medium text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-sepia">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
