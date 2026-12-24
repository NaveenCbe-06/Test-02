import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Globe2, MapPin } from 'lucide-react';
import type { Craft } from '../../types/craft';
import { Badge } from '../ui/Badge';
import { CraftArtwork } from './CraftArtwork';
import { SaveButton } from './SaveButton';

interface CraftCardProps {
  craft: Craft;
}

export function CraftCard({ craft }: CraftCardProps) {
  return (
    <article className="craft-card-interactive group relative flex flex-col overflow-hidden">
      {/* Craft Image / Illustration */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-stone/60 bg-sand">
        <Link
          to={`/crafts/${craft.slug}`}
          className="block h-full w-full"
          aria-label={`Open details for ${craft.name}`}
        >
          <CraftArtwork
            patternKey={craft.illustration.patternKey}
            palette={craft.illustration.palette}
            label={craft.illustration.alt}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
          <Badge
            tone={craft.difficulty === 'Beginner' ? 'sage' : 'ochre'}
            className="bg-cream/95 shadow-xs backdrop-blur-xs"
          >
            {craft.difficulty}
          </Badge>
        </div>
        <div className="absolute right-3.5 top-3.5">
          <SaveButton craftId={craft.id} craftName={craft.name} />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="craft-eyebrow">{craft.category}</p>
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-soft px-2.5 py-0.5 text-[11px] font-semibold text-indigo">
            <Globe2 className="h-3 w-3" aria-hidden="true" />
            {craft.region}
          </span>
        </div>

        <h3 className="craft-h3 mt-2 transition-colors group-hover:text-terracotta-dark">
          <Link to={`/crafts/${craft.slug}`} className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta rounded-md">
            {craft.name}
          </Link>
        </h3>

        <p className="craft-body mt-2 line-clamp-3 flex-1">
          {craft.shortDescription}
        </p>

        {/* Origin & Learning Time */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-taupe">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
            <span className="truncate">{craft.origin}</span>
          </span>
          <span className="inline-flex items-center gap-1 shrink-0">
            <Clock className="h-3.5 w-3.5 text-taupe/80" aria-hidden="true" />
            {craft.estimatedLearningTime}
          </span>
        </div>

        {/* Clear Action to Open Detail Page */}
        <div className="mt-5 border-t border-stone/65 pt-4">
          <Link
            to={`/crafts/${craft.slug}`}
            className="craft-btn craft-btn-soft craft-btn-sm w-full justify-between px-4 py-2.5"
          >
            <span>Explore Craft</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
