import { CheckCircle2, Circle, Clock3 } from 'lucide-react';
import type { LearningStatus } from '../../types/craft';
import { useCollection } from '../../context/CollectionContext';

const statusOptions: {
  value: LearningStatus;
  label: string;
  activeClass: string;
  badgeClass: string;
  icon: typeof Circle;
}[] = [
  {
    value: 'not-started',
    label: 'Not started',
    activeClass: 'border-stone-strong bg-sand text-ink',
    badgeClass: 'border-stone bg-sand/80 text-taupe',
    icon: Circle,
  },
  {
    value: 'in-progress',
    label: 'In progress',
    activeClass: 'border-ochre/50 bg-ochre-soft text-ochre-dark',
    badgeClass: 'border-ochre/30 bg-ochre-soft text-ochre-dark',
    icon: Clock3,
  },
  {
    value: 'completed',
    label: 'Completed',
    activeClass: 'border-sage/50 bg-sage-soft text-sage',
    badgeClass: 'border-sage/30 bg-sage-soft text-sage',
    icon: CheckCircle2,
  },
];

export function LearningStatusBadge({ status }: { status: LearningStatus }) {
  const meta = statusOptions.find((o) => o.value === status) ?? statusOptions[0];
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${meta.badgeClass}`}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {meta.label}
    </span>
  );
}

interface LearningStatusControlProps {
  lessonId: string;
  compact?: boolean;
}

export function LearningStatusControl({
  lessonId,
  compact = false,
}: LearningStatusControlProps) {
  const { getLessonStatus, setLessonStatus } = useCollection();
  const current = getLessonStatus(lessonId);

  return (
    <div
      role="group"
      aria-label="Optional learning progress"
      className="flex flex-wrap items-center gap-1.5"
    >
      {statusOptions.map(({ value, label, activeClass, icon: Icon }) => {
        const isActive = current === value;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={isActive}
            onClick={(e) => {
              e.stopPropagation();
              setLessonStatus(lessonId, value);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors cursor-pointer ${
              compact ? 'min-h-[30px] px-2.5 py-1 text-[11px]' : 'min-h-[36px] px-3.5 py-1.5 text-xs'
            } ${
              isActive
                ? activeClass
                : 'border-stone bg-cream text-taupe hover:border-stone-strong hover:text-ink'
            }`}
          >
            <Icon className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
