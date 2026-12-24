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
    <article className="craft-card-interactive group relative flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-stone/60 bg-sand">
        <Link to={`/crafts/${craft.slug}`} className="block h-full w-full">
          <CraftArtwork
            patternKey={craft.illustration.patternKey}
            palette={craft.illustration.palette}
            label={craft.illustration.alt}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="absolute left-3.5 top-3.5">
          <Badge tone={craft.difficulty === 'Beginner' ? 'sage' : 'ochre'} className="bg-cream/95 shadow-xs backdrop-blur-xs">
            {craft.difficulty}
          </Badge>
        </div>
        <div className="absolute right-3.5 top-3.5">
          <SaveButton craftId={craft.id} craftName={craft.name} />
        </div>
      </div>

      <Link to={`/crafts/${craft.slug}`} className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="craft-eyebrow">{craft.category}</p>
        <h3 className="craft-h3 mt-1.5 transition-colors group-hover:text-terracotta-dark">
          {craft.name}
        </h3>
        <p className="craft-body mt-2 line-clamp-2 flex-1">
          {craft.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-stone/60 pt-3.5 text-xs text-taupe">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            {craft.origin}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-taupe/80" aria-hidden="true" />
            {craft.estimatedLearningTime}
          </span>
        </div>
      </Link>
    </article>
  );
}
