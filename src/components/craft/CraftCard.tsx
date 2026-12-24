import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import type { Craft } from '../../types/craft';
import { Badge } from '../ui/Badge';
import { CraftArtwork } from './CraftArtwork';
import { SaveButton } from './SaveButton';

interface CraftCardProps {
  craft: Craft;
}

export function CraftCard({ craft }: CraftCardProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone bg-cream shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/35 hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-stone/60 bg-sand">
        <Link to={`/crafts/${craft.slug}`} className="block h-full w-full">
          <CraftArtwork
            patternKey={craft.patternKey}
            label={`${craft.name} decorative motif`}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="absolute left-3 top-3">
          <Badge tone={craft.difficulty === 'Beginner' ? 'sage' : 'ochre'} className="bg-cream/92 backdrop-blur-xs">
            {craft.difficulty}
          </Badge>
        </div>
        <div className="absolute right-3 top-3">
          <SaveButton craftId={craft.id} craftName={craft.name} />
        </div>
      </div>

      <Link to={`/crafts/${craft.slug}`} className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-terracotta">
          {craft.category}
        </p>
        <h3 className="mt-1 font-serif text-xl font-medium text-ink transition-colors group-hover:text-terracotta-dark">
          {craft.name}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-sepia">
          {craft.tagline}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone/60 pt-3.5 text-xs text-sepia">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-terracotta/80" aria-hidden="true" />
            {craft.origin}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-sepia/70" aria-hidden="true" />
            {craft.timeToRead}
          </span>
        </div>
      </Link>
    </article>
  );
}
