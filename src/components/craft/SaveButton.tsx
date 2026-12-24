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
        className={`craft-btn craft-btn-md ${
          saved ? 'craft-btn-primary' : 'craft-btn-outline'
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
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm transition-all cursor-pointer sm:h-10 sm:w-10 ${
        saved
          ? 'border-terracotta bg-terracotta text-cream shadow-sm'
          : 'border-stone/80 bg-cream/90 text-ink hover:border-terracotta/50 hover:text-terracotta'
      } ${className}`}
    >
      <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
    </button>
  );
}
