import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  FolderPlus,
  HardDrive,
  Lightbulb,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { craftsById } from '../data/crafts';
import { lessonsById } from '../data/lessons';
import type { LearningItemKind } from '../types/craft';
import { useCollection } from '../context/CollectionContext';
import { CraftCard } from '../components/craft/CraftCard';
import {
  LearningStatusBadge,
  LearningStatusControl,
} from '../components/craft/LearningStatusControl';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePageTitle } from '../hooks/usePageTitle';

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
  usePageTitle('My Collection');
  const {
    savedCraftIds,
    savedLessonIds,
    totalSavedCount,
    shelves,
    notes,
    completedLessonIds,
    inProgressLessonIds,
    exploredCraftIds,
    createShelf,
    deleteShelf,
    toggleCraftInShelf,
    toggleLessonInShelf,
    removeSavedCraft,
    removeSavedLesson,
    clearAllSaved,
    getLessonStatus,
    exportCollectionJson,
    importCollectionJson,
    storageError,
    dismissStorageError,
  } = useCollection();

  const [tab, setTab] = useState<CollectionTab>('all');
  const [activeShelfId, setActiveShelfId] = useState<string>('all');
  const [newShelfName, setNewShelfName] = useState('');
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [backupFeedback, setBackupFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const json = exportCollectionJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'craftora-collection-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    setBackupFeedback({ ok: true, message: 'Backup downloaded as craftora-collection-backup.json.' });
  };

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const result = importCollectionJson(text);
    setBackupFeedback(result);
    e.target.value = '';
  };

  const handleCreateShelf = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newShelfName.trim();
    if (!trimmed) return;
    createShelf(trimmed);
    setNewShelfName('');
  };

  const activeShelf = shelves.find((s) => s.id === activeShelfId);

  const scopedCraftIds =
    activeShelfId === 'all' || !activeShelf ? savedCraftIds : activeShelf.craftIds;
  const scopedLessonIds =
    activeShelfId === 'all' || !activeShelf ? savedLessonIds : activeShelf.lessonIds;

  const displayedCrafts = scopedCraftIds.map((id) => craftsById[id]).filter(Boolean);
  const displayedLessons = scopedLessonIds.map((id) => lessonsById[id]).filter(Boolean);
  const scopedTotal = displayedCrafts.length + displayedLessons.length;

  const showCrafts = tab === 'all' || tab === 'crafts';
  const showLearning = tab === 'all' || tab === 'learning';

  return (
    <div className="space-y-8">
      <SectionHeader
        as="h1"
        eyebrow="My Collection"
        title="Saved crafts & learning lists"
        description="View everything you bookmarked, remove items anytime, and group crafts and guides into simple lists saved privately in your browser."
        action={
          totalSavedCount > 0 ? (
            confirmClearAll ? (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    clearAllSaved();
                    setConfirmClearAll(false);
                    setActiveShelfId('all');
                    setTab('all');
                  }}
                >
                  Yes, clear all
                </Button>
                <Button variant="outline" size="sm" onClick={() => setConfirmClearAll(false)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setConfirmClearAll(true)}>
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Clear all saved
              </Button>
            )
          ) : undefined
        }
      />

      {/* Quick Progress Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="craft-card p-4 sm:p-5">
          <p className="text-xs font-medium text-taupe">Saved Crafts</p>
          <p className="mt-1 font-serif text-2xl font-medium text-ink sm:text-3xl">
            {savedCraftIds.length}
          </p>
        </div>
        <div className="craft-card p-4 sm:p-5">
          <p className="text-xs font-medium text-taupe">Saved Learning</p>
          <p className="mt-1 font-serif text-2xl font-medium text-ink sm:text-3xl">
            {savedLessonIds.length}
          </p>
        </div>
        <div className="craft-card p-4 sm:p-5">
          <p className="text-xs font-medium text-taupe">Crafts Explored</p>
          <p className="mt-1 font-serif text-2xl font-medium text-ink sm:text-3xl">
            {exploredCraftIds.length}
          </p>
        </div>
        <div className="craft-card p-4 sm:p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-taupe">
            <CheckCircle2 className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            Optional Progress
          </p>
          <p className="mt-1 font-serif text-lg font-medium text-ink sm:text-xl">
            {completedLessonIds.length} completed
          </p>
          <p className="text-[11px] text-taupe">
            {inProgressLessonIds.length} in progress
          </p>
        </div>
      </div>

      {/* Storage Write Warning (if localStorage is blocked or full) */}
      {storageError && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-2xl border border-terracotta/35 bg-terracotta-soft/60 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5 text-xs leading-relaxed text-ink">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-dark" aria-hidden="true" />
            <span>
              <strong>Local saving issue:</strong> {storageError}
            </span>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button variant="outline" size="sm" onClick={handleExport}>
              Export Backup
            </Button>
            <Button variant="ghost" size="sm" onClick={dismissStorageError}>
              Dismiss
            </Button>
          </div>
        </div>
      )}

      {/* Local Storage Notice & Portable Backup */}
      <section className="craft-card-soft flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream text-indigo shadow-xs">
            <HardDrive className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">No account required — saved locally</p>
            <p className="mt-0.5 text-xs leading-relaxed text-sepia">
              Your saved items, lists, notes, and optional progress stay in this browser via local
              storage. No backend authentication is configured, so export a backup anytime to move
              them to another device.
            </p>
            {backupFeedback && (
              <p
                role={backupFeedback.ok ? 'status' : 'alert'}
                className={`mt-2 inline-flex items-start gap-1.5 text-xs font-medium ${
                  backupFeedback.ok ? 'text-sage' : 'text-terracotta-dark'
                }`}
              >
                {backupFeedback.ok ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {backupFeedback.ok ? 'Backup updated: ' : 'Could not import: '}
                  {backupFeedback.message}
                </span>
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export Backup
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Import Backup
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImport}
            className="sr-only"
            aria-label="Import Craftora backup file"
          />
        </div>
      </section>

      {/* Simple Lists / Collections Manager (Mobile-Friendly) */}
      <section className="craft-card space-y-4 p-4 sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-serif text-lg font-medium text-ink">Your lists</h2>
            <p className="text-xs text-taupe">
              Pick a list to view its items, or create a new list to organize crafts and guides.
            </p>
          </div>

          <form onSubmit={handleCreateShelf} className="flex w-full gap-2 lg:w-auto">
            <input
              type="text"
              value={newShelfName}
              onChange={(e) => setNewShelfName(e.target.value)}
              placeholder="New list name..."
              aria-label="New list name"
              className="craft-input min-h-[44px] flex-1 text-base sm:text-sm lg:w-52"
            />
            <Button type="submit" variant="outline" className="min-h-[44px] shrink-0 px-4">
              <FolderPlus className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Create List</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </form>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-stone/60 pt-4">
          <button
            type="button"
            onClick={() => setActiveShelfId('all')}
            className={`craft-chip min-h-[42px] ${
              activeShelfId === 'all' ? 'craft-chip-active' : ''
            }`}
          >
            All Saved ({totalSavedCount})
          </button>

          {shelves.map((shelf) => {
            const count = shelf.craftIds.length + shelf.lessonIds.length;
            const isSelected = activeShelfId === shelf.id;
            return (
              <div key={shelf.id} className="inline-flex items-center">
                <button
                  type="button"
                  onClick={() => setActiveShelfId(shelf.id)}
                  className={`min-h-[42px] border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    shelves.length > 1 ? 'rounded-l-full' : 'rounded-full'
                  } ${
                    isSelected
                      ? 'border-indigo bg-indigo text-cream'
                      : 'border-stone bg-parchment text-sepia hover:border-indigo/40 hover:text-ink'
                  }`}
                >
                  {shelf.name} ({count})
                </button>
                {shelves.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (isSelected) setActiveShelfId('all');
                      deleteShelf(shelf.id);
                    }}
                    aria-label={`Delete list ${shelf.name}`}
                    className="inline-flex min-h-[42px] items-center rounded-r-full border border-l-0 border-stone bg-parchment px-3 text-taupe hover:bg-sand hover:text-terracotta-dark cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Global Empty State when nothing at all is saved */}
      {totalSavedCount === 0 ? (
        <EmptyState
          icon={<Bookmark className="h-6 w-6" />}
          title="Your collection is waiting for its first favorite"
          description="Tap the bookmark icon on any craft card or learning guide to save it here, remove it anytime, and sort favorites into your lists above."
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
          {/* View Tabs (Mobile-Friendly Horizontal Wrap) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="craft-tab-bar" role="tablist" aria-label="Filter collection view">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'all'}
                onClick={() => setTab('all')}
                className={`craft-tab min-h-[40px] px-3.5 text-xs sm:px-4 sm:text-sm ${
                  tab === 'all' ? 'craft-tab-active' : ''
                }`}
              >
                All ({scopedTotal})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'crafts'}
                onClick={() => setTab('crafts')}
                className={`craft-tab min-h-[40px] px-3.5 text-xs sm:px-4 sm:text-sm ${
                  tab === 'crafts' ? 'craft-tab-active' : ''
                }`}
              >
                Crafts ({displayedCrafts.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'learning'}
                onClick={() => setTab('learning')}
                className={`craft-tab min-h-[40px] px-3.5 text-xs sm:px-4 sm:text-sm ${
                  tab === 'learning' ? 'craft-tab-active' : ''
                }`}
              >
                Learning ({displayedLessons.length})
              </button>
            </div>

            {activeShelf && (
              <p className="text-xs font-medium text-indigo">
                Viewing list: <span className="font-semibold">{activeShelf.name}</span>
              </p>
            )}
          </div>

          {/* Saved Crafts */}
          {showCrafts && (
            <section className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="craft-h2">
                  {activeShelf ? `Crafts in ${activeShelf.name}` : 'Saved crafts'}
                </h2>
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta-dark hover:underline"
                >
                  Add more
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {displayedCrafts.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {displayedCrafts.map((craft) => (
                    <div key={craft.id} className="flex flex-col gap-2.5">
                      <CraftCard craft={craft} />

                      {notes[craft.id] && notes[craft.id].trim() !== '' && (
                        <p className="rounded-xl border border-stone/70 bg-sand/55 px-3.5 py-2.5 text-xs italic leading-relaxed text-sepia">
                          “{notes[craft.id]}”
                        </p>
                      )}

                      {/* Simple Touch-Friendly List Organization & Remove Bar */}
                      <div className="rounded-2xl border border-stone/75 bg-cream/90 p-3 space-y-2.5">
                        <div className="flex flex-wrap gap-1.5">
                          {shelves.map((shelf) => {
                            const inShelf = shelf.craftIds.includes(craft.id);
                            return (
                              <button
                                key={shelf.id}
                                type="button"
                                onClick={() => toggleCraftInShelf(shelf.id, craft.id)}
                                className={`inline-flex min-h-[40px] items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                                  inShelf
                                    ? 'border-indigo bg-indigo-soft text-indigo'
                                    : 'border-stone bg-parchment text-sepia hover:border-indigo/40'
                                }`}
                              >
                                {inShelf && <Check className="h-3 w-3" aria-hidden="true" />}
                                <span>{inShelf ? shelf.name : `+ ${shelf.name}`}</span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex justify-end border-t border-stone/50 pt-2">
                          <button
                            type="button"
                            onClick={() => removeSavedCraft(craft.id)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-taupe hover:bg-sand hover:text-terracotta-dark cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Remove
                          </button>
                        </div>
                      </div>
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
                  description="Switch to All Saved to organize existing crafts into this list, or browse the Craft Directory to save new ones."
                  action={
                    <div className="flex flex-wrap justify-center gap-2.5">
                      {activeShelf && (
                        <Button variant="outline" onClick={() => setActiveShelfId('all')}>
                          View All Saved
                        </Button>
                      )}
                      <Link to="/explore" className="craft-btn craft-btn-primary craft-btn-md">
                        Explore Crafts
                      </Link>
                    </div>
                  }
                />
              )}
            </section>
          )}

          {/* Saved Learning Materials */}
          {showLearning && (
            <section className={`space-y-5 ${showCrafts ? 'border-t border-stone/65 pt-8' : ''}`}>
              <div className="flex items-center justify-between gap-2">
                <h2 className="craft-h2">
                  {activeShelf ? `Learning in ${activeShelf.name}` : 'Saved learning materials'}
                </h2>
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta-dark hover:underline"
                >
                  Add more
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {displayedLessons.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {displayedLessons.map((item) => {
                    const meta = kindMeta[item.kind];
                    const Icon = meta.icon;
                    const itemStatus = getLessonStatus(item.id);
                    return (
                      <article key={item.id} className="craft-card flex flex-col p-5">
                        <div className="flex items-start justify-between gap-2">
                          <Badge tone={meta.tone}>
                            <Icon className="h-3 w-3" aria-hidden="true" />
                            {meta.label}
                          </Badge>
                          <LearningStatusBadge status={itemStatus} />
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

                        {/* Optional Progress Control */}
                        <div className="mt-3.5 border-t border-stone/50 pt-3">
                          <p className="mb-1.5 text-[10px] font-medium uppercase tracking-wide text-taupe">
                            Progress (optional)
                          </p>
                          <LearningStatusControl lessonId={item.id} compact />
                        </div>

                        {/* Organize Learning Item into Lists */}
                        <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-stone/50 pt-3">
                          {shelves.map((shelf) => {
                            const inShelf = shelf.lessonIds.includes(item.id);
                            return (
                              <button
                                key={shelf.id}
                                type="button"
                                onClick={() => toggleLessonInShelf(shelf.id, item.id)}
                                className={`inline-flex min-h-[40px] items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                                  inShelf
                                    ? 'border-indigo bg-indigo-soft text-indigo'
                                    : 'border-stone bg-parchment text-sepia hover:border-indigo/40'
                                }`}
                              >
                                {inShelf && <Check className="h-3 w-3" aria-hidden="true" />}
                                <span>{inShelf ? shelf.name : `+ ${shelf.name}`}</span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-stone/60 pt-3">
                          <Link
                            to={`/learn/${item.id}`}
                            className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-terracotta-dark hover:underline"
                          >
                            Open Guide
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeSavedLesson(item.id)}
                            className="inline-flex min-h-[40px] items-center gap-1 rounded-lg px-3 text-xs font-medium text-taupe hover:bg-sand hover:text-terracotta-dark cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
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
                  title={
                    activeShelf
                      ? `No learning items in “${activeShelf.name}” yet`
                      : 'No learning materials saved yet'
                  }
                  description="Switch to All Saved to assign guides to this list, or visit the Learning Hub to save new material."
                  action={
                    <div className="flex flex-wrap justify-center gap-2.5">
                      {activeShelf && (
                        <Button variant="outline" onClick={() => setActiveShelfId('all')}>
                          View All Saved
                        </Button>
                      )}
                      <Link to="/learn" className="craft-btn craft-btn-soft craft-btn-md">
                        Open Learning Hub
                      </Link>
                    </div>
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
