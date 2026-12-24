import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, Compass, FolderPlus, Trash2 } from 'lucide-react';
import { craftsById } from '../data/crafts';
import { lessons } from '../data/lessons';
import { useCollection } from '../context/CollectionContext';
import { CraftCard } from '../components/craft/CraftCard';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { SectionHeader } from '../components/ui/SectionHeader';

export function CollectionPage() {
  const {
    savedCraftIds,
    shelves,
    notes,
    completedLessonIds,
    exploredCraftIds,
    createShelf,
    deleteShelf,
  } = useCollection();

  const [activeShelfId, setActiveShelfId] = useState<string>('all');
  const [newShelfName, setNewShelfName] = useState('');

  const handleCreateShelf = (e: FormEvent) => {
    e.preventDefault();
    if (!newShelfName.trim()) return;
    createShelf(newShelfName);
    setNewShelfName('');
  };

  const activeShelf = shelves.find((s) => s.id === activeShelfId);
  const displayedIds =
    activeShelfId === 'all' || !activeShelf ? savedCraftIds : activeShelf.craftIds;
  const displayedCrafts = displayedIds
    .map((id) => craftsById[id])
    .filter(Boolean);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="My Collection"
        title="Saved crafts & learning notes"
        description="Everything you bookmark, organize, and write is stored right in your browser—no account needed."
      />

      {/* Progress Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-stone bg-cream p-5">
          <p className="text-xs font-medium text-sepia">Saved Crafts</p>
          <p className="mt-1 font-serif text-3xl font-medium text-ink">{savedCraftIds.length}</p>
        </div>
        <div className="rounded-2xl border border-stone bg-cream p-5">
          <p className="text-xs font-medium text-sepia">Crafts Explored</p>
          <p className="mt-1 font-serif text-3xl font-medium text-ink">{exploredCraftIds.length}</p>
        </div>
        <div className="rounded-2xl border border-stone bg-cream p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-sepia">
            <CheckCircle2 className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            Lessons Completed
          </p>
          <p className="mt-1 font-serif text-3xl font-medium text-ink">
            {completedLessonIds.length}
            <span className="ml-1 text-base font-normal text-sepia">/ {lessons.length}</span>
          </p>
        </div>
      </div>

      {/* Shelves Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-stone bg-cream p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveShelfId('all')}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              activeShelfId === 'all'
                ? 'border-terracotta bg-terracotta text-cream'
                : 'border-stone bg-parchment text-sepia hover:border-terracotta/40 hover:text-ink'
            }`}
          >
            All Saved ({savedCraftIds.length})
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
                  className="rounded-r-full border border-l-0 border-stone bg-parchment px-2 py-1.5 text-sepia/70 hover:bg-sand hover:text-terracotta-dark cursor-pointer"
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
            className="w-full rounded-xl border border-stone bg-parchment px-3 py-1.5 text-xs text-ink placeholder:text-sepia/60 focus:border-terracotta/60 focus:outline-none sm:w-44"
          />
          <Button type="submit" size="sm" variant="outline">
            <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Shelf
          </Button>
        </form>
      </div>

      {/* Saved Grid */}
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
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Bookmark className="h-6 w-6" />}
          title={activeShelf ? `${activeShelf.name} is empty` : 'No saved crafts yet'}
          description="Tap the bookmark button on any craft card to collect favorites, add notes, and organize inspiration into shelves."
          action={
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-medium text-cream hover:bg-terracotta-dark"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Explore Crafts
            </Link>
          }
        />
      )}
    </div>
  );
}
