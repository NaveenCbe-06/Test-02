import { Bookmark } from 'lucide-react';
import { useCollection } from '../../context/CollectionContext';

interface SaveLessonButtonProps {
  lessonId: string;
  lessonTitle: string;
  variant?: 'icon' | 'pill';
  className?: string;
}

export function SaveLessonButton({
  lessonId,
  lessonTitle,
  variant = 'icon',
  className = '',
}: SaveLessonButtonProps) {
  const { isLessonSaved, toggleSaveLesson } = useCollection();
  const saved = isLessonSaved(lessonId);

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleSaveLesson(lessonId);
        }}
        aria-pressed={saved}
        className={`craft-btn craft-btn-md ${
          saved ? 'craft-btn-secondary' : 'craft-btn-outline'
        } ${className}`}
      >
        <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
        <span>{saved ? 'Saved for Later' : 'Save Lesson'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSaveLesson(lessonId);
      }}
      aria-label={
        saved ? `Remove ${lessonTitle} from collection` : `Save ${lessonTitle} to collection`
      }
      aria-pressed={saved}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all cursor-pointer ${
        saved
          ? 'border-indigo bg-indigo text-cream shadow-xs'
          : 'border-stone bg-cream text-sepia hover:border-indigo/50 hover:text-indigo'
      } ${className}`}
    >
      <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
    </button>
  );
}
