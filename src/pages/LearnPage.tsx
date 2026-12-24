import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock, HelpCircle } from 'lucide-react';
import { lessons } from '../data/lessons';
import { glossaryEntries } from '../data/glossary';
import { craftsBySlug } from '../data/crafts';
import { useCollection } from '../context/CollectionContext';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SearchInput } from '../components/ui/SearchInput';
import { SectionHeader } from '../components/ui/SectionHeader';

export function LearnPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialLessonId = searchParams.get('lesson');
  const [activeTab, setActiveTab] = useState<'lessons' | 'glossary'>('lessons');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialLessonId && lessons.some((l) => l.id === initialLessonId)
      ? initialLessonId
      : lessons[0].id
  );
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [answers, setAnswers] = useState<Record<string, Record<number, number>>>({});

  const { isLessonComplete, markLessonComplete, completedLessonIds } = useCollection();

  const activeLesson = lessons.find((l) => l.id === selectedLessonId) ?? lessons[0];
  const lessonAnswers = answers[activeLesson.id] ?? {};
  const completed = isLessonComplete(activeLesson.id);
  const linkedCraft = craftsBySlug[activeLesson.craftSlug];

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
    searchParams.set('lesson', id);
    setSearchParams(searchParams, { replace: true });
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

  const allQuestionsAnswered = activeLesson.quiz.every(
    (_, idx) => lessonAnswers[idx] !== undefined
  );

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Learning Hub"
        title="Guided lessons & craft glossary"
        description="Learn at your own pace with short, friendly reading tracks and plain-language definitions."
        action={
          <Badge tone="sage" className="px-3 py-1 text-xs">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {completedLessonIds.length} / {lessons.length} completed
          </Badge>
        }
      />

      {/* Tabs */}
      <div className="inline-flex rounded-xl border border-stone bg-cream p-1">
        <button
          type="button"
          onClick={() => setActiveTab('lessons')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
            activeTab === 'lessons' ? 'bg-sand text-ink' : 'text-sepia hover:text-ink'
          }`}
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          Starter Lessons
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('glossary')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
            activeTab === 'glossary' ? 'bg-sand text-ink' : 'text-sepia hover:text-ink'
          }`}
        >
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          A–Z Glossary ({glossaryEntries.length})
        </button>
      </div>

      {activeTab === 'lessons' ? (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Lesson List */}
          <aside className="space-y-3 lg:col-span-4">
            {lessons.map((lesson) => {
              const isSelected = lesson.id === activeLesson.id;
              const done = isLessonComplete(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleSelectLesson(lesson.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-terracotta bg-cream shadow-xs'
                      : 'border-stone bg-cream/70 hover:border-terracotta/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-terracotta">
                      {lesson.level}
                    </span>
                    {done && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sage" aria-label="Completed" />
                    )}
                  </div>
                  <h3 className="mt-1 font-serif text-lg font-medium text-ink">{lesson.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-sepia">{lesson.subtitle}</p>
                  <p className="mt-2.5 inline-flex items-center gap-1 text-[11px] text-sepia/80">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {lesson.duration}
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Active Lesson */}
          <article className="space-y-6 rounded-3xl border border-stone bg-cream p-6 sm:p-8 lg:col-span-8">
            <div className="border-b border-stone/70 pb-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="indigo">{activeLesson.level}</Badge>
                <span className="text-xs text-sepia">{activeLesson.duration}</span>
                {completed && (
                  <Badge tone="sage">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Completed
                  </Badge>
                )}
              </div>
              <h2 className="mt-3 font-serif text-2xl font-medium text-ink sm:text-3xl">
                {activeLesson.title}
              </h2>
              <p className="mt-2 text-sm text-sepia">{activeLesson.subtitle}</p>
              {linkedCraft && (
                <Link
                  to={`/crafts/${linkedCraft.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-terracotta-dark hover:underline"
                >
                  Explore {linkedCraft.name}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className="space-y-5">
              {activeLesson.sections.map((section) => (
                <section key={section.heading} className="space-y-2">
                  <h3 className="font-serif text-xl font-medium text-ink">{section.heading}</h3>
                  <p className="text-sm leading-relaxed text-sepia">{section.body}</p>
                  <p className="rounded-xl bg-sand/70 px-4 py-2.5 text-xs font-medium text-ink">
                    Key takeaway: <span className="font-normal text-sepia">{section.keyTakeaway}</span>
                  </p>
                </section>
              ))}
            </div>

            {/* Checklist */}
            <div className="rounded-2xl border border-stone/80 bg-parchment/70 p-5">
              <h3 className="font-serif text-lg font-medium text-ink">What you should recognize</h3>
              <ul className="mt-3 space-y-2">
                {activeLesson.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-sepia">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Friendly Recap Quiz */}
            <div className="space-y-4 border-t border-stone/70 pt-6">
              <div>
                <h3 className="font-serif text-xl font-medium text-ink">Quick 3-question check</h3>
                <p className="mt-1 text-xs text-sepia">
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
                            style = 'border-sage bg-sage/10 text-sage';
                          } else if (isPicked) {
                            style = 'border-terracotta bg-terracotta/10 text-terracotta-dark';
                          }
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleAnswer(qIdx, optIdx)}
                            className={`w-full rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${style}`}
                          >
                            {opt}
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

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Button
                  variant={completed ? 'outline' : 'primary'}
                  onClick={() => markLessonComplete(activeLesson.id)}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {completed ? 'Lesson Completed' : 'Mark Lesson Complete'}
                </Button>
                {allQuestionsAnswered && !completed && (
                  <span className="text-xs font-medium text-sage">
                    All questions answered — ready to mark complete!
                  </span>
                )}
              </div>
            </div>
          </article>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="max-w-md">
            <SearchInput
              value={glossaryQuery}
              onChange={setGlossaryQuery}
              placeholder="Search terms like mordant, urushi, warp..."
              ariaLabel="Search glossary terms"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGlossary.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col rounded-2xl border border-stone bg-cream p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-ink">{entry.term}</h3>
                    {entry.pronunciation && (
                      <p className="text-xs italic text-sepia/80">{entry.pronunciation}</p>
                    )}
                  </div>
                  <Badge tone="neutral">{entry.category}</Badge>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-sepia">{entry.definition}</p>
                {entry.relatedCraftSlugs.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-stone/60 pt-3">
                    {entry.relatedCraftSlugs.map((slug) => {
                      const craft = craftsBySlug[slug];
                      if (!craft) return null;
                      return (
                        <Link
                          key={slug}
                          to={`/crafts/${slug}`}
                          className="text-xs font-medium text-terracotta-dark hover:underline"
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
        </div>
      )}
    </div>
  );
}
