import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  ExternalLink,
  Globe2,
  Hammer,
  History,
  ImageOff,
  Info,
  Leaf,
  Lightbulb,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import type { CraftExample } from '../types/craft';
import { craftsBySlug, getRelatedCrafts } from '../data/crafts';
import { EDITORIAL_NOTICES } from '../data/contentMeta';
import { glossaryById } from '../data/glossary';
import { lessonsById } from '../data/lessons';
import { useCollection } from '../context/CollectionContext';
import { CraftArtwork } from '../components/craft/CraftArtwork';
import { CraftCard } from '../components/craft/CraftCard';
import { IllustrativeExampleCard } from '../components/craft/IllustrativeExampleCard';
import { SaveButton } from '../components/craft/SaveButton';
import { Badge } from '../components/ui/Badge';
import { GlossaryTerm } from '../components/ui/GlossaryTerm';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePageTitle } from '../hooks/usePageTitle';
import { NotFoundPage } from './NotFoundPage';

const sectionLinks = [
  { id: 'story', label: 'Story' },
  { id: 'materials', label: 'Materials & Techniques' },
  { id: 'examples', label: 'Examples' },
  { id: 'process', label: 'Steps' },
  { id: 'learning', label: 'Learn' },
  { id: 'related', label: 'Related Crafts' },
];

export function CraftDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const craft = slug ? craftsBySlug[slug] : undefined;
  usePageTitle(craft ? craft.name : 'Craft Not Found');
  const { markCraftExplored, notes, setCraftNote, shelves, toggleCraftInShelf, isSaved } =
    useCollection();

  const [inspectedExample, setInspectedExample] = useState<{
    example: CraftExample;
    usingPlaceholder: boolean;
  } | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (craft) {
      markCraftExplored(craft.id);
    }
  }, [craft, markCraftExplored]);

  useEffect(() => {
    if (!inspectedExample) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    modalCloseRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedExample(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [inspectedExample]);

  const relatedCrafts = useMemo(
    () => (craft ? getRelatedCrafts(craft, 3) : []),
    [craft]
  );

  if (!craft) {
    return <NotFoundPage />;
  }

  const relatedGlossary = craft.glossaryIds
    .map((id) => glossaryById[id])
    .filter(Boolean);
  const lesson = lessonsById[craft.lessonId];
  const saved = isSaved(craft.id);

  return (
    <div className="space-y-12">
      {/* Breadcrumb & Section Quick Jump */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/explore"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-sepia transition-colors hover:text-terracotta-dark"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Craft Directory
        </Link>

        <nav aria-label="Jump to section" className="flex flex-wrap gap-1.5">
          {sectionLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex min-h-[36px] items-center rounded-full border border-stone/80 bg-cream px-3.5 py-1 text-xs font-medium text-sepia transition-colors hover:border-terracotta/50 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Hero */}
      <section className="craft-card-featured">
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col border-b border-stone/60 bg-sand lg:col-span-6 lg:border-b-0 lg:border-r">
            <div className="aspect-[16/10] min-h-[220px] sm:min-h-[280px] flex-1">
              <CraftArtwork
                patternKey={craft.illustration.patternKey}
                palette={craft.illustration.palette}
                label={craft.illustration.alt}
              />
            </div>
            <p className="border-t border-stone/50 bg-sand/75 px-5 py-2.5 text-xs italic text-sepia">
              {craft.illustration.caption}
            </p>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="terracotta">{craft.category}</Badge>
              <Badge tone={craft.difficulty === 'Beginner' ? 'sage' : 'ochre'}>
                {craft.difficulty}
              </Badge>
              <Badge tone="indigo">
                <Globe2 className="h-3 w-3" aria-hidden="true" />
                {craft.region}
              </Badge>
            </div>

            <h1 className="craft-h1 mt-4">{craft.name}</h1>
            <p className="craft-lead mt-3">{craft.shortDescription}</p>

            <dl className="mt-6 grid gap-3 border-t border-stone/60 pt-5 text-xs sm:grid-cols-2">
              <div className="flex items-start gap-2 text-sepia">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-ink">Origin</dt>
                  <dd>{craft.origin}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2 text-sepia">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-ink">Estimated Learning Time</dt>
                  <dd>{craft.estimatedLearningTime} ({craft.timeToRead})</dd>
                </div>
              </div>
              <div className="flex items-start gap-2 text-sepia sm:col-span-2">
                <History className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-ink">Heritage Span</dt>
                  <dd>{craft.era}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <SaveButton craftId={craft.id} craftName={craft.name} variant="pill" />
              {lesson && (
                <Link
                  to={`/learn/${lesson.id}`}
                  className="craft-btn craft-btn-outline craft-btn-md"
                >
                  <BookOpen className="h-4 w-4 text-indigo" aria-hidden="true" />
                  Open Lesson
                </Link>
              )}
            </div>
            <p className="mt-2.5 text-[11px] text-taupe">
              {saved
                ? 'Saved in your browser under My Collection.'
                : 'Bookmark this craft to keep notes and revisit anytime.'}
            </p>
          </div>
        </div>
      </section>

      {/* Story & Cultural Context */}
      <section id="story" className="scroll-mt-24 space-y-4">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="craft-card p-6 sm:p-7">
            <p className="craft-eyebrow">Overview</p>
            <h2 className="craft-h2 mt-1.5">The Story</h2>
            <p className="craft-body mt-3 text-[15px]">{craft.summary}</p>
          </div>
          <div className="craft-card p-6 sm:p-7">
            <p className="craft-eyebrow">Heritage</p>
            <h2 className="craft-h2 mt-1.5">Cultural Context</h2>
            <p className="craft-body mt-3 text-[15px]">{craft.culturalContext}</p>
          </div>
        </div>
        <p className="rounded-2xl border border-stone/70 bg-parchment/80 px-4 py-2.5 text-xs leading-relaxed text-taupe">
          {EDITORIAL_NOTICES.sampleCraftSummary}
        </p>
      </section>

      {/* Materials, Core Techniques & Tools */}
      <section id="materials" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionHeader
            eyebrow="What Goes Into It"
            title="Materials, techniques & tools"
          />
          <div className="flex flex-wrap gap-1.5">
            {craft.materialGroups.map((group) => (
              <Link
                key={group}
                to={`/explore?material=${encodeURIComponent(group)}`}
                className="craft-chip text-[11px]"
              >
                {group}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="craft-card p-6">
            <div className="flex items-center gap-2 text-terracotta-dark">
              <Leaf className="h-4.5 w-4.5" aria-hidden="true" />
              <h3 className="craft-h3">Materials</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {craft.materials.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-sepia">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="craft-card p-6">
            <div className="flex items-center gap-2 text-sage">
              <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
              <h3 className="craft-h3">Core Techniques</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {craft.techniques.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-sepia">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="craft-card p-6">
            <div className="flex items-center gap-2 text-indigo">
              <Hammer className="h-4.5 w-4.5" aria-hidden="true" />
              <h3 className="craft-h3">Traditional Tools</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {craft.tools.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-sepia">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Illustrative Examples */}
      <section id="examples" className="scroll-mt-24 space-y-5">
        <SectionHeader
          eyebrow="Visual Study"
          title="Illustrative examples"
          description={`Three motif studies exploring patterns, visual rhythm, and colorways inspired by ${craft.name}.`}
        />

        <p className="inline-flex items-start gap-2 rounded-2xl border border-stone/75 bg-sand/65 px-4 py-2.5 text-xs leading-relaxed text-sepia">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
          <span>{EDITORIAL_NOTICES.illustrationDisclaimer}</span>
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {craft.examples.map((ex) => (
            <IllustrativeExampleCard
              key={ex.id}
              craftName={craft.name}
              patternKey={craft.illustration.patternKey}
              example={ex}
              onInspect={(example, usingPlaceholder) =>
                setInspectedExample({ example, usingPlaceholder })
              }
            />
          ))}
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section id="process" className="scroll-mt-24 space-y-6">
        <SectionHeader
          eyebrow="How It Is Made"
          title="Step-by-step overview"
          description={`Follow how artisans create ${craft.name}, from raw preparation to finishing touches.`}
        />
        <div className="grid gap-4 md:grid-cols-2">
          {craft.processSteps.map((ps) => (
            <div key={ps.step} className="craft-card p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-terracotta-soft font-serif text-sm font-semibold text-terracotta-dark">
                  {ps.step}
                </span>
                <div>
                  <h3 className="craft-h3">{ps.title}</h3>
                  <p className="craft-body mt-1.5">{ps.description}</p>
                  <p className="mt-3 inline-flex items-start gap-1.5 rounded-xl bg-sand/75 px-3 py-2 text-xs text-sepia">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ochre" aria-hidden="true" />
                    <span>{ps.tip}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Links to Learning Material */}
      {craft.learningLinks.length > 0 && (
        <section id="learning" className="scroll-mt-24 space-y-5">
          <SectionHeader
            eyebrow="Keep Learning"
            title="Learning material for this craft"
            description={`Estimated introductory study: ${craft.estimatedLearningTime}. Explore curated guides and references below.`}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {craft.learningLinks.map((link) => {
              const cardInner = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={link.isInternal ? 'indigo' : 'neutral'} className="capitalize">
                      {link.type}
                    </Badge>
                    {link.duration && (
                      <span className="text-[11px] font-medium text-taupe">{link.duration}</span>
                    )}
                  </div>
                  <h3 className="craft-h3 mt-3 transition-colors group-hover:text-terracotta-dark">
                    {link.title}
                  </h3>
                  <p className="craft-body mt-1.5 flex-1">{link.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-dark">
                    {link.isInternal ? 'Open in Craftora' : 'External reference'}
                    {link.isInternal ? (
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                </>
              );

              return link.isInternal ? (
                <Link
                  key={link.id}
                  to={link.href}
                  className="craft-card-interactive group flex flex-col p-5"
                >
                  {cardInner}
                </Link>
              ) : (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="craft-card-interactive group flex flex-col p-5"
                >
                  {cardInner}
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Glossary Terms */}
      {relatedGlossary.length > 0 && (
        <section className="craft-card p-6 sm:p-7">
          <h2 className="craft-h3">Key terms to know</h2>
          <p className="craft-body mt-1.5">
            Tap any highlighted word for a quick plain-language definition.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {relatedGlossary.map((entry) => (
              <GlossaryTerm key={entry.id} entry={entry} />
            ))}
          </div>
        </section>
      )}

      {/* Personal Note & Shelves */}
      <section className="craft-card-soft p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="craft-h3">Your study note & shelves</h2>
            <p className="craft-body mt-1">
              Saved locally in your browser so you can capture ideas as you explore.
            </p>
          </div>
          {saved && (
            <Link
              to="/collection"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-dark hover:underline"
            >
              Open My Collection
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <label htmlFor="craft-note" className="craft-label">
              Personal reflection
            </label>
            <textarea
              id="craft-note"
              rows={3}
              value={notes[craft.id] ?? ''}
              onChange={(e) => setCraftNote(craft.id, e.target.value)}
              placeholder={`Write what caught your eye about ${craft.name}...`}
              className="craft-textarea"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="craft-label mb-2">Add to a shelf</p>
            <div className="flex flex-wrap gap-2">
              {shelves.map((shelf) => {
                const inShelf = shelf.craftIds.includes(craft.id);
                return (
                  <button
                    key={shelf.id}
                    type="button"
                    onClick={() => toggleCraftInShelf(shelf.id, craft.id)}
                    className={`craft-chip ${inShelf ? 'craft-chip-indigo-active' : ''}`}
                  >
                    {inShelf ? `✓ ${shelf.name}` : `+ ${shelf.name}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Crafts (Dynamically Selected from Data) */}
      {relatedCrafts.length > 0 && (
        <section id="related" className="scroll-mt-24 space-y-6 border-t border-stone/70 pt-10">
          <SectionHeader
            eyebrow="Continue Exploring"
            title="Related crafts you may enjoy"
            description={`Selected based on crafts that share ${craft.name}’s category, region, or materials.`}
            action={
              <Link to="/explore" className="craft-btn craft-btn-outline craft-btn-sm">
                View all crafts
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCrafts.map((item) => (
              <CraftCard key={item.id} craft={item} />
            ))}
          </div>
        </section>
      )}

      {/* Accessible Example Study Modal */}
      {inspectedExample && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="example-modal-title"
        >
          <div
            className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
            onClick={() => setInspectedExample(null)}
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone bg-cream shadow-2xl">
            <div className="relative aspect-[16/10] bg-sand">
              {inspectedExample.usingPlaceholder ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sand via-parchment to-clay/60 px-6 text-center">
                  <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-stone-strong/70 bg-cream text-taupe">
                    <ImageOff className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="font-serif text-base font-medium text-ink">Image preview unavailable</p>
                  <p className="mt-1 max-w-sm text-xs text-taupe">
                    This Craftora placeholder illustrates layout only and is not a genuine historical artifact.
                  </p>
                </div>
              ) : inspectedExample.example.imageUrl ? (
                <img
                  src={inspectedExample.example.imageUrl}
                  alt={
                    inspectedExample.example.alt ??
                    `Visual study of ${inspectedExample.example.title} (${craft.name})`
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <CraftArtwork
                  patternKey={craft.illustration.patternKey}
                  palette={inspectedExample.example.palette}
                  variant={inspectedExample.example.variant}
                  label={
                    inspectedExample.example.alt ??
                    `Conceptual illustration of ${inspectedExample.example.title} inspired by ${craft.name}`
                  }
                />
              )}

              <button
                ref={modalCloseRef}
                type="button"
                onClick={() => setInspectedExample(null)}
                aria-label="Close example view"
                className="absolute right-3.5 top-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone bg-cream/95 text-ink shadow-sm hover:bg-sand cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="terracotta">{inspectedExample.example.motif}</Badge>
                <Badge tone={inspectedExample.usingPlaceholder ? 'neutral' : 'ochre'}>
                  {inspectedExample.usingPlaceholder
                    ? 'Placeholder — not an artifact'
                    : inspectedExample.example.imageUrl
                    ? 'Reference photo'
                    : 'Conceptual illustration — not a historical artifact'}
                </Badge>
              </div>
              <div>
                <h2 id="example-modal-title" className="craft-h2">
                  {inspectedExample.example.title}
                </h2>
                <p className="craft-body mt-2">{inspectedExample.example.caption}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-stone/60 pt-4">
                {inspectedExample.example.palette.map((color) => (
                  <span
                    key={color}
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone bg-parchment px-2.5 py-1 text-[11px] font-mono text-sepia"
                  >
                    <span
                      style={{ backgroundColor: color }}
                      className="h-3.5 w-3.5 rounded-full border border-ink/15"
                    />
                    {color}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
