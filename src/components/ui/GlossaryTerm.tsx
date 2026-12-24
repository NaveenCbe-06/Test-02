import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { GlossaryEntry } from '../../types/craft';

interface GlossaryTermProps {
  entry: GlossaryEntry;
}

export function GlossaryTerm({ entry }: GlossaryTermProps) {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setOpen(false)}
        aria-expanded={open}
        className="inline-flex items-center gap-1 rounded-full border border-indigo/25 bg-indigo/5 px-3 py-1 text-sm font-medium text-indigo transition-colors hover:bg-indigo/10 cursor-pointer"
      >
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{entry.term}</span>
      </button>

      {open && (
        <div
          role="tooltip"
          className="absolute left-0 top-full z-30 mt-2 w-72 rounded-xl border border-stone bg-cream p-3.5 text-left shadow-lg"
        >
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-serif text-base font-medium text-ink">{entry.term}</span>
            {entry.pronunciation && (
              <span className="text-xs italic text-sepia">{entry.pronunciation}</span>
            )}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-sepia">{entry.definition}</p>
        </div>
      )}
    </span>
  );
}
