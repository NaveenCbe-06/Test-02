import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Lightbulb,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { lessons, lessonsById } from '../data/lessons';
import { EDITORIAL_NOTICES } from '../data/contentMeta';
import { craftsBySlug } from '../data/crafts';
import type { LearningItemKind } from '../types/craft';
import { useCollection } from '../context/CollectionContext';
import { CraftCard } from '../components/craft/CraftCard';
import { SaveLessonButton } from '../components/craft/SaveLessonButton';
import {
  LearningStatusBadge,
  LearningStatusControl,
} from '../components/craft/LearningStatusControl';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { usePageTitle } from '../hooks/usePageTitle';
import { NotFoundPage } from './NotFoundPage';

const kindMeta: Record<
  LearningItemKind,
  { label: string; badgeTone: 'indigo' | 'ochre' | 'sage'; icon: typeof BookOpen }
> = {
  guide: { label: 'Beginner Guide', badgeTone: 'indigo', icon: BookOpen },
  explainer: { label: 'Technique Explainer', badgeTone: 'ochre', icon: Lightbulb },
  activity: { label: 'Activity Idea', badgeTone: 'sage', icon: Sparkles },
};

export function LearningDetailPage() {
  const { id } = useParams<{ id: string }>();
  const item = id ? lessonsById[id] : undefined;
  usePageTitle(item ? item.title : 'Lesson Not Found');
  const { getLessonStatus, setLessonStatus } = useCollection();
  const [answers, setAnswers] = useState<Record<number, number>>({});

  if (!item) {
    return <NotFoundPage />;
  }

  const meta = kindMeta[item.kind];
  const KindIcon = meta.icon;
  const status = getLessonStatus(item.id);
  const completed = status === 'completed';

  const primaryCraft = craftsBySlug[item.craftSlug];
  const relatedCrafts = [
    ...(primaryCraft ? [primaryCraft] : []),
    ...(item.relatedCraftSlugs ?? [])
      .map((slug) => craftsBySlug[slug])
      .filter((c): c is NonNullable<typeof c> => Boolean(c) && c.slug !== item.craftSlug),
  ];

  const currentIndex = lessons.findIndex((l) => l.id === item.id);
  const prevItem = currentIndex > 0 ? lessons[currentIndex - 1] : undefined;
  const nextItem =
    currentIndex >= 0 && currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : undefined;

  const hasSupplies = Boolean(item.supplies && item.supplies.length > 0);
  const hasQuiz = item.quiz.length > 0;
  const allQuestionsAnswered =
    hasQuiz && item.quiz.every((_, idx) => answers[idx] !== undefined);

  return (
    <div className="space-y-10">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/learn"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sepia transition-colors hover:text-terracotta-dark"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Learning Hub
        </Link>
        <LearningStatusBadge status={status} />
      </div>

      {/* Header Panel */}
      <header className="craft-card-featured p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={meta.badgeTone}>
            <KindIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {meta.label}
          </Badge>
          <Badge tone={item.level === 'Beginner' ? 'sage' : 'ochre'}>{item.level}</Badge>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-taupe">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {item.estimatedTime}
          </span>
        </div>

        <h1 className="craft-h1 mt-4 max-w-3xl">{item.title}</h1>
        <p className="craft-lead mt-3 max-w-2xl">{item.summary}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-stone bg-sand/75 px-3 py-1 text-xs font-medium text-sepia"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-7 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <SaveLessonButton lessonId={item.id} lessonTitle={item.title} variant="pill" />
            {primaryCraft && (
              <Link
                to={`/crafts/${primaryCraft.slug}`}
                className="craft-btn craft-btn-soft craft-btn-md"
              >
                Explore {primaryCraft.name}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="rounded-2xl border border-stone/75 bg-parchment/75 p-4">
            <p className="mb-2 text-xs font-medium text-sepia">
              Optional progress <span className="text-taupe">— move at your own pace, no scores</span>
            </p>
            <LearningStatusControl lessonId={item.id} />
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left / Main Reading Column */}
        <div className="space-y-8 lg:col-span-8">
          {/* Required Materials / Supplies */}
          <section className="craft-card p-6 sm:p-7">
            <div className="flex items-center gap-2 text-sage">
              <Wrench className="h-4.5 w-4.5" aria-hidden="true" />
              <h2 className="craft-h3">
                {hasSupplies ? 'Materials needed' : 'Materials referenced in this craft'}
              </h2>
            </div>
            <p className="craft-body mt-1.5 text-xs">
              {hasSupplies
                ? 'Gather these simple everyday supplies before starting your calm practice.'
                : 'No tools required to read this guide—here are the traditional materials discussed.'}
            </p>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {(hasSupplies ? item.supplies! : primaryCraft?.materials ?? []).map((entry) => (
                <li
                  key={entry}
                  className="flex items-start gap-2.5 rounded-xl bg-parchment/80 px-3.5 py-2.5 text-sm text-sepia"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden="true" />
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Short, Easy-to-Follow Sections / Steps */}
          <section className="space-y-4">
            <h2 className="craft-h2">
              {item.kind === 'activity' ? 'Step-by-step guide' : 'Short reading sections'}
            </h2>

            {item.sections.map((section, idx) => (
              <article key={section.heading} className="craft-card p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta-soft font-serif text-sm font-semibold text-terracotta-dark">
                    {idx + 1}
                  </span>
                  <div className="space-y-2.5">
                    <h3 className="craft-h3">{section.heading}</h3>
                    <p className="craft-body text-[15px]">{section.body}</p>
                    <p className="rounded-xl bg-sand/75 px-4 py-2.5 text-xs font-medium text-ink">
                      Key takeaway:{' '}
                      <span className="font-normal text-sepia">{section.keyTakeaway}</span>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Checklist */}
          <section className="craft-card-soft p-6">
            <h2 className="craft-h3">
              {item.kind === 'activity' ? 'Activity checklist' : 'Quick reflection checklist'}
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              {item.checklist.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-sepia">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Optional Friendly Quiz */}
          {hasQuiz && (
            <section className="craft-card space-y-4 p-6 sm:p-7">
              <div>
                <h2 className="craft-h3">Gentle 3-question check</h2>
                <p className="mt-1 text-xs text-taupe">
                  No scores or pressure—use these prompts to reinforce what stood out to you.
                </p>
              </div>
              {item.quiz.map((q, qIdx) => {
                const chosen = answers[qIdx];
                return (
                  <div key={q.question} className="rounded-2xl border border-stone bg-parchment/55 p-4">
                    <p className="text-sm font-medium text-ink">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="mt-3 space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const isRight = optIdx === q.correctIndex;
                        let style = 'border-stone bg-cream text-ink hover:border-terracotta/40';
                        if (chosen !== undefined) {
                          if (isRight) style = 'border-sage bg-sage-soft text-sage';
                          else if (isPicked) style = 'border-terracotta bg-terracotta-soft text-terracotta-dark';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            aria-pressed={isPicked}
                            onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))}
                            className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${style}`}
                          >
                            <span>{opt}</span>
                            {chosen !== undefined && isRight && (
                              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold">
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Correct
                              </span>
                            )}
                            {chosen !== undefined && isPicked && !isRight && (
                              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold">
                                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                Not quite
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {chosen !== undefined && (
                      <p className="mt-2.5 text-xs leading-relaxed text-sepia">
                        {chosen === q.correctIndex ? 'Nice catch — ' : 'Good try — '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}

              {allQuestionsAnswered && !completed && (
                <Button onClick={() => setLessonStatus(item.id, 'completed')}>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Mark as Completed
                </Button>
              )}
            </section>
          )}
        </div>

        {/* Right Sidebar: Respectful Cultural Learning Note & At-a-Glance */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-ochre/30 bg-ochre-soft/70 p-6">
            <div className="flex items-center gap-2 text-ochre-dark">
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-serif text-lg font-medium text-ink">
                Learn with cultural respect
              </h2>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-sepia">
              {primaryCraft ? (
                <>
                  <strong>{primaryCraft.name}</strong> carries living histories rooted in{' '}
                  <strong>{primaryCraft.origin}</strong> ({primaryCraft.region}). Treat these
                  introductory notes as a doorway for appreciation—credit the communities and
                  artisans who sustain these traditions, avoid copying sacred symbols casually, and
                  support local makers whenever you explore further.
                </>
              ) : (
                <>
                  Traditional crafts carry living stories, patience, and community knowledge passed
                  across generations. Approach them with curiosity, credit their origins, and seek
                  voices from practicing artisans whenever possible.
                </>
              )}
            </p>
            <p className="mt-3 border-t border-ochre/20 pt-2.5 text-[11px] leading-relaxed text-taupe">
              {item.kind === 'activity'
                ? EDITORIAL_NOTICES.activityDisclaimer
                : EDITORIAL_NOTICES.distinctTraditionsNote}
            </p>
          </div>

          <div className="craft-card space-y-3 p-6">
            <h2 className="font-serif text-lg font-medium text-ink">At a glance</h2>
            <dl className="space-y-2.5 text-xs">
              <div className="flex justify-between gap-2 border-b border-stone/60 pb-2">
                <dt className="text-taupe">Format</dt>
                <dd className="font-semibold text-ink">{meta.label}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-stone/60 pb-2">
                <dt className="text-taupe">Difficulty</dt>
                <dd className="font-semibold text-ink">{item.level}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-stone/60 pb-2">
                <dt className="text-taupe">Estimated time</dt>
                <dd className="font-semibold text-ink">{item.estimatedTime}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-taupe">Sections</dt>
                <dd className="font-semibold text-ink">{item.sections.length}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      {/* Links to Relevant Craft Pages */}
      {relatedCrafts.length > 0 && (
        <section className="space-y-6 border-t border-stone/70 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="craft-eyebrow">Relevant Crafts</p>
              <h2 className="craft-h2 mt-1">Explore the crafts behind this lesson</h2>
            </div>
            <Link to="/explore" className="craft-btn craft-btn-outline craft-btn-sm">
              View directory
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCrafts.map((craft) => (
              <CraftCard key={craft.id} craft={craft} />
            ))}
          </div>
        </section>
      )}

      {/* Previous / Next Learning Material Navigation */}
      <nav
        aria-label="Adjacent learning materials"
        className="flex flex-col gap-3 border-t border-stone/70 pt-6 sm:flex-row sm:justify-between"
      >
        {prevItem ? (
          <Link
            to={`/learn/${prevItem.id}`}
            className="craft-card-interactive flex items-center gap-3 px-5 py-4 sm:max-w-sm"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-taupe">Previous</p>
              <p className="truncate font-serif text-base font-medium text-ink">{prevItem.title}</p>
            </div>
          </Link>
        ) : (
          <span />
        )}

        {nextItem && (
          <Link
            to={`/learn/${nextItem.id}`}
            className="craft-card-interactive flex items-center justify-end gap-3 px-5 py-4 text-right sm:max-w-sm"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-taupe">Next</p>
              <p className="truncate font-serif text-base font-medium text-ink">{nextItem.title}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}
