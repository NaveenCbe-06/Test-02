import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  FolderPlus,
  Lightbulb,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { craftsById } from '../data/crafts';
import { lessons, lessonsById } from '../data/lessons';
import type { LearningItemKind } from '../types/craft';
import { useCollection } from '../context/CollectionContext';
import { CraftCard } from '../components/craft/CraftCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { SectionHeader } from '../components/ui/SectionHeader';

type CollectionTab = 'all' | 'crafts' | 'learning';

const kindMeta: Record<
  LearningItemKind,
  { label: string; tone: 'indigo' | 'ochre' | 'sage'; icon: typeof BookOpen }
> = {
  guide: { label: 'Beginner Guide', tone: 'indigo', icon: BookOpen },
  explainer: { label: 'Technique Explainer', tone: 'ochre', icon: Lightbulb },
  activity: { label: 'Activity Idea', tone: 'sage', icon: Sparkles },
};

export function CollectionPage() {
  const {
    savedCraftIds,
    savedLessonIds,
    totalSavedCount,
    shelves,
    notes,
    completedLessonIds,
    exploredCraftIds,
    createShelf,
    deleteShelf,
    removeSavedCraft,
    removeSavedLesson,
    clearAllSaved,
    isLessonComplete,
  } = useCollection();

  const [tab, setTab] = useState<CollectionTab>('all');
  const [activeShelfId, setActiveShelfId] = useState<string>('all');
  const [newShelfName, setNewShelfName] = useState('');

  const handleCreateShelf = (e: FormEvent) => {
    e.preventDefault();
    if (!newShelfName.trim()) return;
    createShelf(newShelfName);
    setNewShelfName('');
  };

  const activeShelf = shelves.find((s) => s.id === activeShelfId);
  const displayedCraftIds =
    activeShelfId === 'all' || !activeShelf ? savedCraftIds : activeShelf.craftIds;
  const displayedCrafts = displayedCraftIds
    .map((id) => craftsById[id])
    .filter(Boolean);
  const savedLessons = savedLessonIds
    .map((id) => lessonsById[id])
    .filter(Boolean);

  const showCrafts = tab === 'all' || tab === 'crafts';
  const showLearning = tab === 'all' || tab === 'learning';

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="My Collection"
        title="Saved crafts & learning materials"
        description="Everything you bookmark, organize into shelves, and note down is saved privately in your browser—no account required."
        action={
          totalSavedCount > 0 ? (
            <Button variant="ghost" size="sm" onClick={clearAllSaved}>
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear all saved
            </Button>
          ) : undefined
        }
      />

      {/* Progress & Collection Summary */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="craft-card p-5">
          <p className="text-xs font-medium text-taupe">Saved Crafts</p>
          <p className="mt-1 font-serif text-3xl font-medium text-ink">{savedCraftIds.length}</p>
        </div>
        <div className="craft-card p-5">
          <p className="text-xs font-medium text-taupe">Saved Learning</p>
          <p className="mt-1 font-serif text-3xl font-medium text-ink">{savedLessonIds.length}</p>
        </div>
        <div className="craft-card p-5">
          <p className="text-xs font-medium text-taupe">Crafts Explored</p>
          <p className="mt-1 font-serif text-3xl font-medium text-ink">{exploredCraftIds.length}</p>
        </div>
        <div className="craft-card p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-taupe">
            <CheckCircle2 className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            Lessons Done
          </p>
          <p className="mt-1 font-serif text-3xl font-medium text-ink">
            {completedLessonIds.length}
            <span className="ml-1 text-base font-normal text-taupe">/ {lessons.length}</span>
          </p>
        </div>
      </div>

      {/* Global Empty State when nothing at all is saved */}
      {totalSavedCount === 0 ? (
        <EmptyState
          icon={<Bookmark className="h-6 w-6" />}
          title="Your collection is waiting for its first favorite"
          description="Tap the bookmark icon on any craft card or learning guide to keep it here for easy revisiting—along with custom shelves and study notes."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/explore" className="craft-btn craft-btn-primary craft-btn-md">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Crafts
              </Link>
              <Link to="/learn" className="craft-btn craft-btn-soft craft-btn-md">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Browse Learning Hub
              </Link>
            </div>
          }
        />
      ) : (
        <>
          {/* Section Tabs */}
          <div className="craft-tab-bar" role="tablist" aria-label="Saved collection views">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'all'}
              onClick={() => setTab('all')}
              className={`craft-tab ${tab === 'all' ? 'craft-tab-active' : ''}`}
            >
              All Saved ({totalSavedCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'crafts'}
              onClick={() => setTab('crafts')}
              className={`craft-tab ${tab === 'crafts' ? 'craft-tab-active' : ''}`}
            >
              Crafts ({savedCraftIds.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'learning'}
              onClick={() => setTab('learning')}
              className={`craft-tab ${tab === 'learning' ? 'craft-tab-active' : ''}`}
            >
              Learning ({savedLessonIds.length})
            </button>
          </div>

          {/* Saved Crafts Section */}
          {showCrafts && (
            <section className="space-y-5">
              <div className="flex flex-col gap-4 rounded-2xl border border-stone bg-cream p-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveShelfId('all')}
                    className={`craft-chip ${activeShelfId === 'all' ? 'craft-chip-active' : ''}`}
                  >
                    All Crafts ({savedCraftIds.length})
                  </button>

                  {shelves.map((shelf) => (
                    <div key={shelf.id} className="inline-flex items-center">
                      <button
                        type="button"
                        onClick={() => setActiveShelfId(shelf.id)}
                        className={`border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          shelves.length > 1 ? 'rounded-l-full' : 'rounded-full'
                        } ${
                          activeShelfId === shelf.id
                            ? 'border-indigo bg-indigo text-cream'
                            : 'border-stone bg-parchment text-sepia hover:border-indigo/40 hover:text-ink'
                        }`}
                      >
                        {shelf.name} ({shelf.craftIds.length})
                      </button>
                      {shelves.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            if (activeShelfId === shelf.id) setActiveShelfId('all');
                            deleteShelf(shelf.id);
                          }}
                          aria-label={`Delete shelf ${shelf.name}`}
                          className="rounded-r-full border border-l-0 border-stone bg-parchment px-2 py-1.5 text-taupe hover:bg-sand hover:text-terracotta-dark cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleCreateShelf} className="flex gap-2">
                  <input
                    type="text"
                    value={newShelfName}
                    onChange={(e) => setNewShelfName(e.target.value)}
                    placeholder="New shelf name..."
                    aria-label="New shelf name"
                    className="craft-input py-2 text-xs sm:w-44"
                  />
                  <Button type="submit" size="sm" variant="outline">
                    <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add Shelf
                  </Button>
                </form>
              </div>

              {displayedCrafts.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {displayedCrafts.map((craft) => (
                    <div key={craft.id} className="flex flex-col gap-2">
                      <CraftCard craft={craft} />
                      {notes[craft.id] && notes[craft.id].trim() !== '' && (
                        <p className="rounded-xl border border-stone/70 bg-sand/55 px-3.5 py-2.5 text-xs italic leading-relaxed text-sepia">
                          “{notes[craft.id]}”
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => removeSavedCraft(craft.id)}
                        className="inline-flex w-fit items-center gap-1 self-end rounded-lg px-2 py-1 text-[11px] font-medium text-taupe hover:bg-sand hover:text-terracotta-dark cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                        Remove from collection
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={<Compass className="h-6 w-6" />}
                  title={
                    activeShelf
                      ? `No crafts in “${activeShelf.name}” yet`
                      : 'No crafts saved yet'
                  }
                  description="Browse the Craft Directory to bookmark traditions you want to revisit or add to this shelf."
                  action={
                    <Link to="/explore" className="craft-btn craft-btn-primary craft-btn-md">
                      Explore Crafts
                    </Link>
                  }
                />
              )}
            </section>
          )}

          {/* Saved Learning Materials Section */}
          {showLearning && (
            <section className="space-y-5 border-t border-stone/65 pt-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="craft-eyebrow">Saved Study Queue</p>
                  <h2 className="craft-h2 mt-1">Learning materials</h2>
                </div>
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta-dark hover:underline"
                >
                  Browse more
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {savedLessons.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {savedLessons.map((item) => {
                    const meta = kindMeta[item.kind];
                    const Icon = meta.icon;
                    const done = isLessonComplete(item.id);
                    return (
                      <article key={item.id} className="craft-card flex flex-col p-5">
                        <div className="flex items-start justify-between gap-2">
                          <Badge tone={meta.tone}>
                            <Icon className="h-3 w-3" aria-hidden="true" />
                            {meta.label}
                          </Badge>
                          {done && (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-sage"
                              aria-label="Completed"
                            />
                          )}
                        </div>

                        <h3 className="craft-h3 mt-3">{item.title}</h3>
                        <p className="craft-body mt-1.5 flex-1 text-xs">{item.summary}</p>

                        <div className="mt-3 flex items-center justify-between text-[11px] text-taupe">
                          <span>{item.level}</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {item.estimatedTime}
                          </span>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-stone/60 pt-3.5">
                          <Link
                            to={`/learn/${item.id}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta-dark hover:underline"
                          >
                            Open Guide
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeSavedLesson(item.id)}
                            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-taupe hover:bg-sand hover:text-terracotta-dark cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" aria-hidden="true" />
                            Remove
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  icon={<BookOpen className="h-6 w-6" />}
                  title="No learning materials saved yet"
                  description="Bookmark beginner guides, technique explainers, or hands-on activity ideas to build your personal study queue."
                  action={
                    <Link to="/learn" className="craft-btn craft-btn-soft craft-btn-md">
                      Open Learning Hub
                    </Link>
                  }
                />
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}
