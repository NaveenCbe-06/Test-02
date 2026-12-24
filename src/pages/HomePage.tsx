import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Clock,
  Compass,
  Eye,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { craftCategories, crafts } from '../data/crafts';
import { lessons } from '../data/lessons';
import { useCollection } from '../context/CollectionContext';
import { CraftArtwork } from '../components/craft/CraftArtwork';
import { CraftCard } from '../components/craft/CraftCard';
import { SaveButton } from '../components/craft/SaveButton';
import { Badge } from '../components/ui/Badge';
import { Card, CardBody } from '../components/ui/Card';
import { Heading } from '../components/ui/Heading';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePageTitle } from '../hooks/usePageTitle';

const discoveryPillars = [
  {
    title: 'Curated Craft Stories',
    description:
      'Learn where each tradition began, who keeps it alive today, and the tools and materials behind every piece—written in plain, welcoming language.',
    icon: Compass,
    toneClass: 'bg-terracotta-soft text-terracotta-dark',
    to: '/explore',
    cta: 'Browse crafts',
  },
  {
    title: 'Illustrative Examples',
    description:
      'Study signature motifs, color palettes, and calm step-by-step making sequences that help your eye recognize what makes each craft distinct.',
    icon: Eye,
    toneClass: 'bg-ochre-soft text-ochre-dark',
    to: '/crafts/jaipur-block-printing',
    cta: 'See an example',
  },
  {
    title: 'Guided Learning Material',
    description:
      'Read bite-sized 5-minute lessons, look up unfamiliar terms in our A–Z glossary, and try gentle 3-question check-ins with no pressure.',
    icon: BookOpen,
    toneClass: 'bg-indigo-soft text-indigo',
    to: '/learn',
    cta: 'Open lessons',
  },
  {
    title: 'Your Saved Collection',
    description:
      'Bookmark favorite crafts, group inspiration into custom shelves, and jot down personal study notes saved directly in your browser.',
    icon: Bookmark,
    toneClass: 'bg-sage-soft text-sage',
    to: '/collection',
    cta: 'View collection',
  },
];

export function HomePage() {
  usePageTitle();
  const { savedCraftIds, completedLessonIds, inProgressLessonIds, exploredCraftIds } =
    useCollection();
  const featured = crafts[0];
  const discoveryCrafts = crafts.slice(1, 5);
  const previewLessons = lessons.slice(0, 2);

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* 1. Welcoming Introduction + Featured Craft Area */}
      <section className="craft-card-featured">
        <div className="grid gap-0 lg:grid-cols-12">
          {/* Left: Welcome & Prominent Links */}
          <div className="flex flex-col justify-center p-7 sm:p-11 lg:col-span-7">
            <Badge tone="terracotta" className="mb-5 w-fit">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Welcome to Craftora
            </Badge>

            <Heading as="h1" lead="Your calm, beginner-friendly guide to traditional crafts from around the world. Explore rich stories, visual motifs, bite-sized lessons, and save your favorites—no account needed.">
              Explore traditional crafts, one story at a time.
            </Heading>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/explore" className="craft-btn craft-btn-primary craft-btn-lg">
                <Compass className="h-4.5 w-4.5" aria-hidden="true" />
                Explore Crafts
              </Link>
              <Link to="/learn" className="craft-btn craft-btn-soft craft-btn-lg">
                <BookOpen className="h-4.5 w-4.5" aria-hidden="true" />
                Learning Material
              </Link>
            </div>

            <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-stone/70 pt-6">
              <div>
                <dt className="text-xs font-medium text-taupe">Curated Crafts</dt>
                <dd className="mt-0.5 font-serif text-2xl font-medium text-ink">{crafts.length}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-taupe">Explored</dt>
                <dd className="mt-0.5 font-serif text-2xl font-medium text-ink">{exploredCraftIds.length}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-taupe">Saved</dt>
                <dd className="mt-0.5 font-serif text-2xl font-medium text-ink">{savedCraftIds.length}</dd>
              </div>
            </dl>
          </div>

          {/* Right: Featured Craft Area */}
          <div className="flex flex-col border-t border-stone bg-sand/45 lg:col-span-5 lg:border-l lg:border-t-0">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-sand lg:aspect-auto lg:min-h-[280px] lg:flex-1">
              <Link to={`/crafts/${featured.slug}`} className="block h-full w-full">
                <CraftArtwork
                  patternKey={featured.patternKey}
                  label={`${featured.name} featured craft motif`}
                  className="transition-transform duration-300 hover:scale-[1.03]"
                />
              </Link>
              <div className="absolute left-4 top-4">
                <Badge tone="ochre" className="bg-cream/95 shadow-xs backdrop-blur-xs">
                  Featured Craft
                </Badge>
              </div>
              <div className="absolute right-4 top-4">
                <SaveButton craftId={featured.id} craftName={featured.name} />
              </div>
            </div>

            <div className="space-y-4 border-t border-stone/70 bg-cream p-6">
              <div>
                <p className="craft-eyebrow">{featured.category}</p>
                <h2 className="craft-h3 mt-1">{featured.name}</h2>
                <p className="craft-body mt-1.5">{featured.shortDescription}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {featured.materials.slice(0, 2).map((mat) => (
                  <span
                    key={mat}
                    className="rounded-full bg-sand px-2.5 py-1 text-[11px] font-medium text-sepia"
                  >
                    {mat.split(' (')[0]}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-stone/60 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-taupe">
                  <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  {featured.origin}
                </span>
                <Link
                  to={`/crafts/${featured.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-terracotta-dark hover:underline"
                >
                  Read Story
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What Learners Can Discover */}
      <section className="space-y-8">
        <SectionHeader
          eyebrow="How Craftora Works"
          title="What you can discover here"
          description="Whether you have five minutes or an afternoon, Craftora brings together four simple ways to learn about living traditions."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {discoveryPillars.map(({ title, description, icon: Icon, toneClass, to, cta }) => (
            <Card key={title} tone="interactive" className="flex flex-col">
              <CardBody className="flex flex-1 flex-col">
                <span
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl ${toneClass}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="craft-h3">{title}</h3>
                <p className="craft-body mt-2 flex-1">{description}</p>
                <Link
                  to={to}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-dark hover:underline"
                >
                  {cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. Small Set of Discovery Cards */}
      <section className="space-y-7">
        <SectionHeader
          eyebrow="Start Exploring"
          title="Curated discovery cards"
          description="A welcoming sampler across ceramics, weaving, tilework, and needlework. Tap any card to dive in, or bookmark it for later."
          action={
            <Link
              to="/explore"
              className="craft-btn craft-btn-outline craft-btn-sm"
            >
              View all {crafts.length} crafts
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {discoveryCrafts.map((craft) => (
            <CraftCard key={craft.id} craft={craft} />
          ))}
        </div>

        {/* Quick Category Jump Chips */}
        <div className="craft-card-soft flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-sepia">
            Jump by craft family
          </p>
          <div className="flex flex-wrap gap-2">
            {craftCategories.map((category) => (
              <Link
                key={category}
                to={`/explore?category=${encodeURIComponent(category)}`}
                className="craft-chip"
              >
                <Layers className="h-3 w-3 text-terracotta" aria-hidden="true" />
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Learning Material Spotlight */}
      <section className="overflow-hidden rounded-[28px] border border-indigo-dark/15 bg-indigo text-cream shadow-sm">
        <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F1C999]">
              Learning Material
            </p>
            <h2 className="font-serif text-2xl font-medium leading-tight text-cream sm:text-3xl">
              Learn at your own pace with friendly starter lessons
            </h2>
            <p className="text-sm leading-relaxed text-cream/85 sm:text-base">
              Short illustrated guides, plain-language definitions in our A–Z glossary, and gentle
              3-question check-ins help new ideas stick without jargon.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/learn"
                className="craft-btn craft-btn-md bg-cream text-indigo hover:bg-sand"
              >
                Open Learning Hub
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="text-xs font-medium text-[#F1C999]">
                {completedLessonIds.length} completed · {inProgressLessonIds.length} in progress (optional)
              </span>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-6">
            {previewLessons.map((lesson) => (
              <Link
                key={lesson.id}
                to={`/learn/${lesson.id}`}
                className="group flex items-start justify-between gap-4 rounded-2xl border border-cream/15 bg-cream/10 p-5 transition-colors hover:bg-cream/16"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F1C999]">
                    {lesson.level}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-medium text-cream">
                    {lesson.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-cream/80">{lesson.subtitle}</p>
                  <p className="mt-2.5 inline-flex items-center gap-1 text-[11px] text-cream/75">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {lesson.duration}
                  </p>
                </div>
                <ArrowRight
                  className="mt-1 h-4 w-4 shrink-0 text-[#F1C999] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About Craftora's Purpose */}
      <section className="craft-card-soft flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="max-w-2xl">
          <p className="craft-eyebrow">About Craftora</p>
          <h2 className="craft-h3 mt-1">A calm starting point for living craft traditions</h2>
          <p className="craft-body mt-2">
            Craftora brings together curated craft introductions, conceptual motif illustrations,
            friendly learning guides, and a locally saved collection so anyone can explore global
            heritage at their own pace—with respect for the communities behind each tradition.
          </p>
        </div>
        <Link
          to="/collection"
          className="craft-btn craft-btn-outline craft-btn-md shrink-0"
        >
          <Bookmark className="h-4 w-4 text-terracotta" aria-hidden="true" />
          Open My Collection
        </Link>
      </section>
    </div>
  );
}
