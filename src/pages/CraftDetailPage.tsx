import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Hammer,
  History,
  Leaf,
  Lightbulb,
  MapPin,
} from 'lucide-react';
import { craftsBySlug } from '../data/crafts';
import { glossaryById } from '../data/glossary';
import { lessonsById } from '../data/lessons';
import { useCollection } from '../context/CollectionContext';
import { CraftArtwork } from '../components/craft/CraftArtwork';
import { SaveButton } from '../components/craft/SaveButton';
import { Badge } from '../components/ui/Badge';
import { GlossaryTerm } from '../components/ui/GlossaryTerm';
import { SectionHeader } from '../components/ui/SectionHeader';
import { NotFoundPage } from './NotFoundPage';

export function CraftDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const craft = slug ? craftsBySlug[slug] : undefined;
  const { markCraftExplored, notes, setCraftNote, shelves, toggleCraftInShelf, isSaved } =
    useCollection();

  useEffect(() => {
    if (craft) {
      markCraftExplored(craft.id);
    }
  }, [craft, markCraftExplored]);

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
      {/* Breadcrumb */}
      <div>
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sepia transition-colors hover:text-terracotta-dark"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Explore
        </Link>
      </div>

      {/* Hero */}
      <section className="overflow-hidden rounded-3xl border border-stone bg-cream shadow-xs">
        <div className="grid lg:grid-cols-12">
          <div className="aspect-[16/10] bg-sand lg:col-span-6 lg:aspect-auto">
            <CraftArtwork patternKey={craft.patternKey} label={`${craft.name} motif artwork`} />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="terracotta">{craft.category}</Badge>
              <Badge tone={craft.difficulty === 'Beginner' ? 'sage' : 'ochre'}>
                {craft.difficulty}
              </Badge>
            </div>
            <h1 className="mt-4 font-serif text-3xl font-medium text-ink sm:text-4xl">
              {craft.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-sepia">{craft.tagline}</p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-sepia">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                {craft.origin}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <History className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                {craft.era}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                {craft.timeToRead}
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <SaveButton craftId={craft.id} craftName={craft.name} variant="pill" />
              {lesson && (
                <Link
                  to={`/learn?lesson=${lesson.id}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-stone bg-parchment px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-indigo/40 hover:bg-sand"
                >
                  <BookOpen className="h-4 w-4 text-indigo" aria-hidden="true" />
                  Open Lesson
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Cultural Context */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-stone bg-cream p-6 sm:p-7">
          <h2 className="font-serif text-xl font-medium text-ink">In Plain Words</h2>
          <p className="mt-3 text-sm leading-relaxed text-sepia">{craft.summary}</p>
        </div>
        <div className="rounded-2xl border border-stone bg-cream p-6 sm:p-7">
          <h2 className="font-serif text-xl font-medium text-ink">Cultural Context</h2>
          <p className="mt-3 text-sm leading-relaxed text-sepia">{craft.culturalContext}</p>
        </div>
      </section>

      {/* Materials & Tools */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-stone bg-cream p-6">
          <div className="flex items-center gap-2 text-terracotta-dark">
            <Leaf className="h-4.5 w-4.5" aria-hidden="true" />
            <h2 className="font-serif text-xl font-medium text-ink">Common Materials</h2>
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

        <div className="rounded-2xl border border-stone bg-cream p-6">
          <div className="flex items-center gap-2 text-indigo">
            <Hammer className="h-4.5 w-4.5" aria-hidden="true" />
            <h2 className="font-serif text-xl font-medium text-ink">Traditional Tools</h2>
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
      </section>

      {/* Illustrative Examples */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="Visual Study"
          title="Illustrative examples"
          description="Notice how color palettes, repeating geometry, and focal motifs give this craft its signature feel."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {craft.examples.map((ex) => (
            <figure
              key={ex.id}
              className="overflow-hidden rounded-2xl border border-stone bg-cream shadow-xs"
            >
              <div className="aspect-[16/10] border-b border-stone/60 bg-sand">
                <CraftArtwork
                  patternKey={craft.patternKey}
                  palette={ex.palette}
                  variant={ex.variant}
                  label={`${ex.title} motif example`}
                />
              </div>
              <figcaption className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-terracotta">
                  {ex.motif}
                </p>
                <h3 className="mt-1 font-serif text-lg font-medium text-ink">{ex.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-sepia">{ex.caption}</p>
                <div className="mt-3.5 flex items-center gap-2">
                  {ex.palette.map((color) => (
                    <span
                      key={color}
                      title={color}
                      style={{ backgroundColor: color }}
                      className="h-4 w-4 rounded-full border border-ink/15"
                    />
                  ))}
                  <span className="text-[11px] text-sepia/80">Study palette</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="How It Is Made"
          title="Step-by-step overview"
          description="A calm breakdown of the core stages from raw materials to finished piece."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {craft.processSteps.map((ps) => (
            <div key={ps.step} className="rounded-2xl border border-stone bg-cream p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta/12 font-serif text-sm font-semibold text-terracotta-dark">
                  {ps.step}
                </span>
                <div>
                  <h3 className="font-serif text-lg font-medium text-ink">{ps.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-sepia">{ps.description}</p>
                  <p className="mt-3 inline-flex items-start gap-1.5 rounded-xl bg-sand/70 px-3 py-2 text-xs text-sepia">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ochre" aria-hidden="true" />
                    <span>{ps.tip}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Glossary Terms */}
      {relatedGlossary.length > 0 && (
        <section className="rounded-2xl border border-stone bg-cream p-6 sm:p-7">
          <h2 className="font-serif text-xl font-medium text-ink">Key terms to know</h2>
          <p className="mt-1.5 text-sm text-sepia">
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
      <section className="rounded-2xl border border-stone bg-sand/50 p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-xl font-medium text-ink">Your study note & shelves</h2>
            <p className="mt-1 text-sm text-sepia">
              Saved locally in your browser so you can capture ideas as you explore.
            </p>
          </div>
          {saved && (
            <Link
              to="/collection"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-terracotta-dark hover:underline"
            >
              Open My Collection
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <label htmlFor="craft-note" className="mb-1.5 block text-xs font-medium text-sepia">
              Personal reflection
            </label>
            <textarea
              id="craft-note"
              rows={3}
              value={notes[craft.id] ?? ''}
              onChange={(e) => setCraftNote(craft.id, e.target.value)}
              placeholder={`Write what caught your eye about ${craft.name}...`}
              className="w-full rounded-xl border border-stone bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-sepia/60 focus:border-terracotta/60 focus:outline-none"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="mb-2 text-xs font-medium text-sepia">Add to a shelf</p>
            <div className="flex flex-wrap gap-2">
              {shelves.map((shelf) => {
                const inShelf = shelf.craftIds.includes(craft.id);
                return (
                  <button
                    key={shelf.id}
                    type="button"
                    onClick={() => toggleCraftInShelf(shelf.id, craft.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      inShelf
                        ? 'border-indigo bg-indigo text-cream'
                        : 'border-stone bg-cream text-sepia hover:border-indigo/40 hover:text-ink'
                    }`}
                  >
                    {inShelf ? `✓ ${shelf.name}` : `+ ${shelf.name}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
