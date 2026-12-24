import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Layers, Sparkles } from 'lucide-react';
import { craftCategories, crafts } from '../data/crafts';
import { lessons } from '../data/lessons';
import { useCollection } from '../context/CollectionContext';
import { CraftArtwork } from '../components/craft/CraftArtwork';
import { CraftCard } from '../components/craft/CraftCard';
import { SaveButton } from '../components/craft/SaveButton';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';

export function HomePage() {
  const { savedCraftIds, completedLessonIds, exploredCraftIds } = useCollection();
  const featured = crafts[0];
  const starterCrafts = crafts.slice(1, 4);

  return (
    <div className="space-y-16">
      {/* Welcome Hero */}
      <section className="overflow-hidden rounded-3xl border border-stone bg-cream shadow-xs">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="p-7 sm:p-10 lg:col-span-7">
            <Badge tone="terracotta" className="mb-4">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Welcome to Craftora
            </Badge>
            <h1 className="font-serif text-3xl font-medium leading-[1.15] text-ink sm:text-5xl">
              Discover the quiet beauty of traditional crafts.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-sepia sm:text-base">
              Explore curated heritage crafts from around the world through plain-language stories,
              illustrative motifs, step-by-step beginner guides, and a personal collection saved
              right in your browser.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-5 py-3 text-sm font-medium text-cream shadow-sm transition-colors hover:bg-terracotta-dark"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Crafts
              </Link>
              <Link
                to="/learn"
                className="inline-flex items-center gap-2 rounded-xl border border-stone bg-parchment px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-terracotta/50 hover:bg-sand"
              >
                <BookOpen className="h-4 w-4 text-terracotta" aria-hidden="true" />
                Start Learning
              </Link>
            </div>

            <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-stone/70 pt-6">
              <div>
                <dt className="text-xs text-sepia">Curated Crafts</dt>
                <dd className="mt-0.5 font-serif text-2xl font-medium text-ink">{crafts.length}</dd>
              </div>
              <div>
                <dt className="text-xs text-sepia">Explored</dt>
                <dd className="mt-0.5 font-serif text-2xl font-medium text-ink">{exploredCraftIds.length}</dd>
              </div>
              <div>
                <dt className="text-xs text-sepia">Saved</dt>
                <dd className="mt-0.5 font-serif text-2xl font-medium text-ink">{savedCraftIds.length}</dd>
              </div>
            </dl>
          </div>

          <div className="relative flex flex-col border-t border-stone bg-sand/40 lg:col-span-5 lg:h-full lg:border-l lg:border-t-0">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1">
              <CraftArtwork
                patternKey={featured.patternKey}
                label={`${featured.name} featured motif`}
              />
              <div className="absolute left-4 top-4">
                <Badge tone="neutral" className="bg-cream/95 shadow-xs">
                  Craft of the Day
                </Badge>
              </div>
              <div className="absolute right-4 top-4">
                <SaveButton craftId={featured.id} craftName={featured.name} />
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-stone/70 bg-cream px-5 py-4">
              <div>
                <h2 className="font-serif text-lg font-medium text-ink">{featured.name}</h2>
                <p className="text-xs text-sepia">{featured.origin} · {featured.category}</p>
              </div>
              <Link
                to={`/crafts/${featured.slug}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-sand px-3 py-2 text-xs font-medium text-ink transition-colors hover:bg-terracotta hover:text-cream"
              >
                Read
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="space-y-5">
        <SectionHeader
          eyebrow="Quick Start"
          title="Browse by craft family"
          description="Pick a material or tradition that sparks your curiosity."
        />
        <div className="flex flex-wrap gap-2.5">
          {craftCategories.map((category) => (
            <Link
              key={category}
              to={`/explore?category=${encodeURIComponent(category)}`}
              className="inline-flex items-center gap-2 rounded-full border border-stone bg-cream px-4 py-2 text-sm font-medium text-ink shadow-xs transition-colors hover:border-terracotta/50 hover:bg-sand/80"
            >
              <Layers className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              {category}
            </Link>
          ))}
        </div>
      </section>

      {/* Curated Starter Picks */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="Curated Picks"
          title="Start your exploration"
          description="Three welcoming traditions packed with vivid patterns, tools, and step-by-step guides."
          action={
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta-dark hover:underline"
            >
              View all {crafts.length} crafts
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {starterCrafts.map((craft) => (
            <CraftCard key={craft.id} craft={craft} />
          ))}
        </div>
      </section>

      {/* Continue Learning */}
      <section className="rounded-3xl border border-stone bg-indigo p-7 text-cream sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E6B88A]">
              Learning Hub
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-medium sm:text-3xl">
              Bite-sized guides built for beginners
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-cream/80">
              Read calm 5-minute lessons, explore our A–Z glossary, and test your eye with gentle
              3-question recap quizzes.
            </p>
            <p className="mt-4 text-xs font-medium text-[#E6B88A]">
              Progress: {completedLessonIds.length} of {lessons.length} starter lessons completed
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 rounded-xl bg-cream px-5 py-3 text-sm font-medium text-indigo transition-colors hover:bg-sand"
            >
              Open Learning Hub
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
