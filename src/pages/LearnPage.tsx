import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { learningTags, lessons } from '../data/lessons';
import { glossaryEntries } from '../data/glossary';
import { craftsBySlug } from '../data/crafts';
import type { LearningItemKind } from '../types/craft';
import { useCollection } from '../context/CollectionContext';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { SaveLessonButton } from '../components/craft/SaveLessonButton';
import {
  LearningStatusBadge,
  LearningStatusControl,
} from '../components/craft/LearningStatusControl';
import { SearchInput } from '../components/ui/SearchInput';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePageTitle } from '../hooks/usePageTitle';

type LearnTab = 'all' | LearningItemKind | 'glossary';

const kindMeta: Record<
  LearningItemKind,
  { label: string; badgeTone: 'indigo' | 'ochre' | 'sage'; icon: typeof BookOpen }
> = {
  guide: { label: 'Beginner Guide', badgeTone: 'indigo', icon: BookOpen },
  explainer: { label: 'Technique Explainer', badgeTone: 'ochre', icon: Lightbulb },
  activity: { label: 'Activity Idea', badgeTone: 'sage', icon: Sparkles },
};

export function LearnPage() {
  usePageTitle('Learning Hub');
  const [searchParams, setSearchParams] = useSearchParams();
  const initialLessonId = searchParams.get('lesson');
  const [activeTab, setActiveTab] = useState<LearnTab>('all');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [learnQuery, setLearnQuery] = useState('');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialLessonId && lessons.some((l) => l.id === initialLessonId)
      ? initialLessonId
      : lessons[0].id
  );

  useEffect(() => {
    if (initialLessonId && lessons.some((l) => l.id === initialLessonId)) {
      setSelectedLessonId(initialLessonId);
      setActiveTab('all');
    }
  }, [initialLessonId]);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [answers, setAnswers] = useState<Record<string, Record<number, number>>>({});

  const { getLessonStatus, inProgressLessonIds, completedLessonIds } = useCollection();

  const filteredItems = useMemo(() => {
    const q = learnQuery.trim().toLowerCase();
    return lessons.filter((item) => {
      if (activeTab !== 'all' && activeTab !== 'glossary' && item.kind !== activeTab) {
        return false;
      }
      if (selectedTag !== 'All' && !item.tags.includes(selectedTag)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeTab, selectedTag, learnQuery]);

  const activeLesson =
    filteredItems.find((l) => l.id === selectedLessonId) ??
    lessons.find((l) => l.id === selectedLessonId) ??
    filteredItems[0] ??
    lessons[0];

  const lessonAnswers = answers[activeLesson.id] ?? {};
  const activeStatus = getLessonStatus(activeLesson.id);
  const completed = activeStatus === 'completed';
  const linkedCraft = craftsBySlug[activeLesson.craftSlug];
  const relatedCrafts = (activeLesson.relatedCraftSlugs ?? [])
    .map((slug) => craftsBySlug[slug])
    .filter(Boolean);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return [...glossaryEntries]
      .sort((a, b) => a.term.localeCompare(b.term))
      .filter((entry) => {
        if (!q) return true;
        return (
          entry.term.toLowerCase().includes(q) ||
          entry.definition.toLowerCase().includes(q) ||
          entry.category.toLowerCase().includes(q)
        );
      });
  }, [glossaryQuery]);

  const handleSelectLesson = (id: string) => {
    setSelectedLessonId(id);
    const next = new URLSearchParams(searchParams);
    next.set('lesson', id);
    setSearchParams(next, { replace: true });
    // Smoothly scroll reader into view on narrow screens
    if (window.innerWidth < 1024) {
      document.getElementById('learning-reader')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAnswer = (qIndex: number, optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [activeLesson.id]: {
        ...(prev[activeLesson.id] ?? {}),
        [qIndex]: optionIndex,
      },
    }));
  };

  const allQuestionsAnswered =
    activeLesson.quiz.length > 0 &&
    activeLesson.quiz.every((_, idx) => lessonAnswers[idx] !== undefined);

  const counts = {
    guide: lessons.filter((l) => l.kind === 'guide').length,
    explainer: lessons.filter((l) => l.kind === 'explainer').length,
    activity: lessons.filter((l) => l.kind === 'activity').length,
  };

  const ActiveKindIcon = kindMeta[activeLesson.kind].icon;

  return (
    <div className="space-y-8">
      <SectionHeader
        as="h1"
        eyebrow="Learning Hub"
        title="Guides, explainers & activity ideas"
        description="Explore beginner-friendly reading guides, clear technique explainers, and simple hands-on activities that complement the Craft Directory."
        action={
          <div className="flex flex-wrap items-center gap-2">
            {inProgressLessonIds.length > 0 && (
              <Badge tone="ochre" className="px-3 py-1 text-xs">
                {inProgressLessonIds.length} in progress
              </Badge>
            )}
            <Badge tone="sage" className="px-3 py-1 text-xs">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {completedLessonIds.length} completed · optional
            </Badge>
          </div>
        }
      />

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Learning hub sections">
        {(
          [
            { id: 'all', label: `All (${lessons.length})`, icon: BookOpen },
            { id: 'guide', label: `Beginner Guides (${counts.guide})`, icon: BookOpen },
            { id: 'explainer', label: `Explainers (${counts.explainer})`, icon: Lightbulb },
            { id: 'activity', label: `Activities (${counts.activity})`, icon: Sparkles },
            { id: 'glossary', label: `A–Z Glossary (${glossaryEntries.length})`, icon: HelpCircle },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            onClick={() => setActiveTab(id)}
            className={`craft-chip min-h-[38px] ${
              activeTab === id ? 'craft-chip-active' : ''
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {activeTab !== 'glossary' ? (
        <div className="space-y-6">
          {/* Search & Tag Filter Strip */}
          <div className="craft-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full sm:max-w-sm">
              <SearchInput
                value={learnQuery}
                onChange={setLearnQuery}
                placeholder="Search guides, techniques, or activities..."
                ariaLabel="Search learning material"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedTag('All')}
                className={`min-h-[36px] rounded-full border px-3 py-1 text-xs font-medium cursor-pointer ${
                  selectedTag === 'All'
                    ? 'border-indigo bg-indigo text-cream'
                    : 'border-stone bg-parchment text-sepia hover:border-indigo/40'
                }`}
              >
                All Tags
              </button>
              {learningTags.slice(0, 7).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`min-h-[36px] rounded-full border px-3 py-1 text-xs font-medium cursor-pointer ${
                    selectedTag === tag
                      ? 'border-indigo bg-indigo text-cream'
                      : 'border-stone bg-parchment text-sepia hover:border-indigo/40'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <EmptyState
              icon={<BookOpen className="h-6 w-6" />}
              title="No learning items match your filter"
              description="Clear the tag or try another search term like weaving, dye, activity, or Zellige."
              action={
                <Button
                  onClick={() => {
                    setLearnQuery('');
                    setSelectedTag('All');
                    setActiveTab('all');
                  }}
                >
                  Show all learning items
                </Button>
              }
            />
          ) : (
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Item List */}
              <aside className="grid gap-3 md:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:content-start">
                {filteredItems.map((item) => {
                  const isSelected = item.id === activeLesson.id;
                  const itemStatus = getLessonStatus(item.id);
                  const meta = kindMeta[item.kind];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectLesson(item.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-terracotta bg-cream shadow-sm'
                          : 'border-stone bg-cream/75 hover:border-terracotta/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <Badge tone={meta.badgeTone} className="text-[10px]">
                          {meta.label}
                        </Badge>
                        <SaveLessonButton lessonId={item.id} lessonTitle={item.title} />
                      </div>

                      <h3 className="craft-h3 mt-2 text-lg">{item.title}</h3>
                      <p className="craft-body mt-1 line-clamp-2 text-xs">{item.summary}</p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        <LearningStatusBadge status={itemStatus} />
                        {item.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-sand px-2 py-0.5 text-[10px] font-medium text-sepia"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-3 flex items-center justify-between text-[11px] text-taupe">
                        <span>{item.level}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {item.estimatedTime}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </aside>

              {/* Active Reader Panel */}
              <article
                id="learning-reader"
                className="craft-card scroll-mt-24 space-y-6 p-6 sm:p-8 lg:col-span-8"
              >
                <div className="border-b border-stone/70 pb-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={kindMeta[activeLesson.kind].badgeTone}>
                      <ActiveKindIcon className="h-3 w-3" aria-hidden="true" />
                      {kindMeta[activeLesson.kind].label}
                    </Badge>
                    <Badge tone={activeLesson.level === 'Beginner' ? 'sage' : 'ochre'}>
                      {activeLesson.level}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-taupe">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {activeLesson.estimatedTime}
                    </span>
                    {completed && (
                      <Badge tone="sage">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Completed
                      </Badge>
                    )}
                  </div>

                  <h2 className="craft-h2 mt-3">{activeLesson.title}</h2>
                  <p className="craft-lead mt-2 text-sm sm:text-base">{activeLesson.summary}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <Link
                      to={`/learn/${activeLesson.id}`}
                      className="craft-btn craft-btn-soft craft-btn-sm"
                    >
                      Open Full Lesson Page
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <SaveLessonButton
                      lessonId={activeLesson.id}
                      lessonTitle={activeLesson.title}
                      variant="pill"
                      className="craft-btn-sm"
                    />
                  </div>

                  {/* Craft / Technique Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activeLesson.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-stone bg-sand/70 px-2.5 py-0.5 text-[11px] font-medium text-sepia"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Linked Directory Crafts */}
                  {(linkedCraft || relatedCrafts.length > 0) && (
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                      {linkedCraft && (
                        <Link
                          to={`/crafts/${linkedCraft.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta-dark hover:underline"
                        >
                          View {linkedCraft.name}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                      {relatedCrafts.map((rc) => (
                        <Link
                          key={rc.id}
                          to={`/crafts/${rc.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-indigo hover:underline"
                        >
                          Also see: {rc.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Simple Supplies (for Activity Ideas) */}
                {activeLesson.supplies && activeLesson.supplies.length > 0 && (
                  <div className="rounded-2xl border border-sage/25 bg-sage-soft/55 p-5">
                    <h3 className="flex items-center gap-2 font-serif text-lg font-medium text-ink">
                      <Wrench className="h-4 w-4 text-sage" aria-hidden="true" />
                      Suggested simple supplies
                    </h3>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {activeLesson.supplies.map((supply) => (
                        <li key={supply} className="flex items-center gap-2 text-sm text-sepia">
                          <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
                          {supply}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Sections */}
                <div className="space-y-5">
                  {activeLesson.sections.map((section) => (
                    <section key={section.heading} className="space-y-2">
                      <h3 className="craft-h3">{section.heading}</h3>
                      <p className="craft-body text-[15px]">{section.body}</p>
                      <p className="rounded-xl bg-sand/75 px-4 py-2.5 text-xs font-medium text-ink">
                        Key takeaway:{' '}
                        <span className="font-normal text-sepia">{section.keyTakeaway}</span>
                      </p>
                    </section>
                  ))}
                </div>

                {/* Checklist */}
                <div className="rounded-2xl border border-stone/80 bg-parchment/75 p-5">
                  <h3 className="craft-h3">
                    {activeLesson.kind === 'activity' ? 'Activity checklist' : 'What you should recognize'}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {activeLesson.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-sepia">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Friendly Recap Quiz (when present) */}
                {activeLesson.quiz.length > 0 && (
                  <div className="space-y-4 border-t border-stone/70 pt-6">
                    <div>
                      <h3 className="craft-h3">Quick 3-question check</h3>
                      <p className="mt-1 text-xs text-taupe">
                        No scores or pressure—just a friendly way to reinforce what you read.
                      </p>
                    </div>

                    {activeLesson.quiz.map((q, qIdx) => {
                      const chosen = lessonAnswers[qIdx];
                      return (
                        <div key={q.question} className="rounded-2xl border border-stone bg-parchment/50 p-4">
                          <p className="text-sm font-medium text-ink">
                            {qIdx + 1}. {q.question}
                          </p>
                          <div className="mt-3 space-y-2">
                            {q.options.map((opt, optIdx) => {
                              const isPicked = chosen === optIdx;
                              const isRight = optIdx === q.correctIndex;
                              let style = 'border-stone bg-cream text-ink hover:border-terracotta/40';
                              if (chosen !== undefined) {
                                if (isRight) {
                                  style = 'border-sage bg-sage-soft text-sage';
                                } else if (isPicked) {
                                  style = 'border-terracotta bg-terracotta-soft text-terracotta-dark';
                                }
                              }
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  aria-pressed={isPicked}
                                  onClick={() => handleAnswer(qIdx, optIdx)}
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
                  </div>
                )}

                <div className="flex flex-col gap-3 border-t border-stone/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="mb-1.5 text-[11px] font-medium text-taupe">
                      Track your pace (optional):
                    </p>
                    <LearningStatusControl lessonId={activeLesson.id} />
                  </div>
                  {allQuestionsAnswered && !completed && (
                    <span className="text-xs font-medium text-sage">
                      Ready to mark completed whenever you like!
                    </span>
                  )}
                </div>
              </article>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="max-w-md">
            <SearchInput
              value={glossaryQuery}
              onChange={setGlossaryQuery}
              placeholder="Search terms like mordant, canting, fritware..."
              ariaLabel="Search glossary terms"
            />
          </div>

          {filteredGlossary.length === 0 ? (
            <EmptyState
              icon={<HelpCircle className="h-6 w-6" />}
              title={`No glossary terms matched “${glossaryQuery.trim()}”`}
              description="Try searching a shorter word like dye, clay, stitch, or loom—or clear your search to browse all terms A–Z."
              action={
                <Button onClick={() => setGlossaryQuery('')}>
                  Clear glossary search
                </Button>
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredGlossary.map((entry) => (
                <div
                  key={entry.id}
                  className="craft-card flex flex-col p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="craft-h3">{entry.term}</h3>
                      {entry.pronunciation && (
                        <p className="text-xs italic text-taupe">{entry.pronunciation}</p>
                      )}
                    </div>
                    <Badge tone="neutral">{entry.category}</Badge>
                  </div>
                  <p className="craft-body mt-3 flex-1">{entry.definition}</p>
                  {entry.relatedCraftSlugs.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-stone/60 pt-3">
                      {entry.relatedCraftSlugs.map((slug) => {
                        const craft = craftsBySlug[slug];
                        if (!craft) return null;
                        return (
                          <Link
                            key={slug}
                            to={`/crafts/${slug}`}
                            className="text-xs font-semibold text-terracotta-dark hover:underline"
                          >
                            {craft.name} →
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
