import { useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { GlossaryEntry } from '../../types/craft';

interface GlossaryTermProps {
  entry: GlossaryEntry;
}

export function GlossaryTerm({ entry }: GlossaryTermProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <span
      className="relative inline-block"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.stopPropagation();
          setOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        onBlur={(e) => {
          if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
            setOpen(false);
          }
        }}
        aria-expanded={open}
        aria-controls={`glossary-tip-${entry.id}`}
        className="inline-flex items-center gap-1 rounded-full border border-indigo/25 bg-indigo-soft/60 px-3 py-1 text-sm font-medium text-indigo transition-colors hover:bg-indigo-soft cursor-pointer"
      >
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{entry.term}</span>
      </button>

      {open && (
        <div
          id={`glossary-tip-${entry.id}`}
          role="region"
          aria-label={`Definition of ${entry.term}`}
          className="absolute left-0 top-full z-30 mt-2 w-[min(85vw,18rem)] max-w-[calc(100vw-2rem)] rounded-xl border border-stone bg-cream p-3.5 text-left shadow-lg"
        >
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-serif text-base font-medium text-ink">{entry.term}</span>
            {entry.pronunciation && (
              <span className="text-xs italic text-taupe">{entry.pronunciation}</span>
            )}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-sepia">{entry.definition}</p>
        </div>
      )}
    </span>
  );
}
