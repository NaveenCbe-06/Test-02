import { useState } from 'react';
import { Expand, ImageOff, Palette } from 'lucide-react';
import type { ArtworkPatternKey, CraftExample } from '../../types/craft';
import { CraftArtwork } from './CraftArtwork';
import { Badge } from '../ui/Badge';

interface IllustrativeExampleCardProps {
  craftName: string;
  patternKey: ArtworkPatternKey;
  example: CraftExample;
  onInspect: (example: CraftExample, usingPlaceholder: boolean) => void;
}

export function IllustrativeExampleCard({
  craftName,
  patternKey,
  example,
  onInspect,
}: IllustrativeExampleCardProps) {
  const [imageError, setImageError] = useState(false);

  const showRealPhoto = Boolean(example.imageUrl) && !imageError && !example.imageUnavailable;
  const showPlaceholder = Boolean(example.imageUnavailable) || (Boolean(example.imageUrl) && imageError);
  const altText =
    example.alt ??
    `Conceptual motif illustration of ${example.title} (${example.motif}) inspired by ${craftName}, using ${example.palette.join(', ')}.`;

  return (
    <figure className="craft-card-interactive group flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-stone/60 bg-sand">
        {showRealPhoto ? (
          <img
            src={example.imageUrl}
            alt={altText}
            onError={() => setImageError(true)}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : showPlaceholder ? (
          <div
            role="img"
            aria-label={`Placeholder image for ${example.title} — no historical artifact photograph is available yet.`}
            className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sand via-parchment to-clay/60 px-6 text-center"
          >
            <span className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl border border-stone-strong/70 bg-cream text-taupe shadow-xs">
              <ImageOff className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="font-serif text-sm font-medium text-ink">Image preview unavailable</p>
            <p className="mt-1 max-w-[220px] text-[11px] leading-snug text-taupe">
              Design placeholder only — not a genuine historical artifact.
            </p>
          </div>
        ) : (
          <CraftArtwork
            patternKey={patternKey}
            palette={example.palette}
            variant={example.variant}
            label={altText}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}

        {/* Honest Media Source Label */}
        <div className="absolute left-3 top-3">
          {showRealPhoto ? (
            <Badge tone="neutral" className="bg-cream/95 text-[10px] shadow-xs backdrop-blur-xs">
              Reference photo
            </Badge>
          ) : showPlaceholder ? (
            <Badge tone="neutral" className="bg-cream/95 text-[10px] shadow-xs backdrop-blur-xs">
              Placeholder
            </Badge>
          ) : (
            <Badge tone="ochre" className="bg-cream/95 text-[10px] shadow-xs backdrop-blur-xs">
              <Palette className="h-3 w-3" aria-hidden="true" />
              Conceptual illustration
            </Badge>
          )}
        </div>

        <button
          type="button"
          onClick={() => onInspect(example, showPlaceholder)}
          aria-label={`Inspect ${example.title} in larger view`}
          className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone/80 bg-cream/92 text-ink shadow-xs transition-colors hover:border-terracotta/50 hover:text-terracotta cursor-pointer"
        >
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <figcaption className="flex flex-1 flex-col p-5">
        <p className="craft-eyebrow">{example.motif}</p>
        <h3 className="craft-h3 mt-1">{example.title}</h3>
        <p className="craft-body mt-1.5 flex-1 text-xs">{example.caption}</p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-stone/60 pt-3">
          <div className="flex items-center gap-1.5" aria-label={`Study color palette: ${example.palette.join(', ')}`}>
            {example.palette.map((color) => (
              <span
                key={color}
                title={color}
                style={{ backgroundColor: color }}
                className="h-4 w-4 rounded-full border border-ink/15"
              />
            ))}
            <span className="ml-1 text-[11px] text-taupe">Palette study</span>
          </div>

          <button
            type="button"
            onClick={() => onInspect(example, showPlaceholder)}
            className="text-[11px] font-semibold text-terracotta-dark hover:underline cursor-pointer"
          >
            View study
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
