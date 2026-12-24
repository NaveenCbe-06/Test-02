import { Bookmark } from 'lucide-react';
import { useCollection } from '../../context/CollectionContext';

interface SaveButtonProps {
  craftId: string;
  craftName: string;
  variant?: 'icon' | 'pill';
  className?: string;
}

export function SaveButton({
  craftId,
  craftName,
  variant = 'icon',
  className = '',
}: SaveButtonProps) {
  const { isSaved, toggleSaveCraft } = useCollection();
  const saved = isSaved(craftId);

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleSaveCraft(craftId);
        }}
        aria-pressed={saved}
        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
          saved
            ? 'border-terracotta bg-terracotta text-cream hover:bg-terracotta-dark'
            : 'border-stone bg-cream text-ink hover:border-terracotta/50 hover:bg-sand/70'
        } ${className}`}
      >
        <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
        <span>{saved ? 'Saved to Collection' : 'Save Craft'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSaveCraft(craftId);
      }}
      aria-label={saved ? `Remove ${craftName} from collection` : `Save ${craftName} to collection`}
      aria-pressed={saved}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-all cursor-pointer ${
        saved
          ? 'border-terracotta bg-terracotta text-cream shadow-sm'
          : 'border-stone/80 bg-cream/90 text-ink hover:border-terracotta/50 hover:text-terracotta'
      } ${className}`}
    >
      <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
    </button>
  );
}
