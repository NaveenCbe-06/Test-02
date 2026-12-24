import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, RotateCcw } from 'lucide-react';
import { craftCategories, craftRegions, crafts } from '../data/crafts';
import type { CraftCategory, CraftRegion, DifficultyLevel } from '../types/craft';
import { CraftCard } from '../components/craft/CraftCard';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { SearchInput } from '../components/ui/SearchInput';
import { SectionHeader } from '../components/ui/SectionHeader';

const difficulties: DifficultyLevel[] = ['Beginner', 'Intermediate'];

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as CraftCategory | null;

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CraftCategory | 'All'>(
    initialCategory && craftCategories.includes(initialCategory) ? initialCategory : 'All'
  );
  const [region, setRegion] = useState<CraftRegion | 'All'>('All');
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'All'>('All');

  const handleCategoryChange = (next: CraftCategory | 'All') => {
    setCategory(next);
    if (next === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', next);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setRegion('All');
    setDifficulty('All');
    handleCategoryChange('All');
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return crafts.filter((craft) => {
      if (category !== 'All' && craft.category !== category) return false;
      if (region !== 'All' && craft.region !== region) return false;
      if (difficulty !== 'All' && craft.difficulty !== difficulty) return false;
      if (!q) return true;
      return (
        craft.name.toLowerCase().includes(q) ||
        craft.origin.toLowerCase().includes(q) ||
        craft.tagline.toLowerCase().includes(q) ||
        craft.category.toLowerCase().includes(q) ||
        craft.materials.some((m) => m.toLowerCase().includes(q))
      );
    });
  }, [query, category, region, difficulty]);

  const hasActiveFilters =
    query.trim() !== '' || category !== 'All' || region !== 'All' || difficulty !== 'All';

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Craft Library"
        title="Explore traditional crafts"
        description="Search by name, region, or material, or tap a filter chip to discover something new."
      />

      {/* Search & Filters */}
      <div className="space-y-4 rounded-2xl border border-stone bg-cream p-5 shadow-xs">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-6">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search e.g. indigo, clay, Kyoto, weaving..."
              ariaLabel="Search traditional crafts"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as CraftRegion | 'All')}
              aria-label="Filter by region"
              className="w-full rounded-xl border border-stone bg-parchment px-3.5 py-2.5 text-sm text-ink focus:border-terracotta/60 focus:outline-none"
            >
              <option value="All">All Regions</option>
              {craftRegions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyLevel | 'All')}
              aria-label="Filter by difficulty"
              className="w-full rounded-xl border border-stone bg-parchment px-3.5 py-2.5 text-sm text-ink focus:border-terracotta/60 focus:outline-none"
            >
              <option value="All">All Levels</option>
              {difficulties.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-stone/60 pt-4">
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              category === 'All'
                ? 'border-terracotta bg-terracotta text-cream'
                : 'border-stone bg-parchment text-sepia hover:border-terracotta/40 hover:text-ink'
            }`}
          >
            All Categories
          </button>
          {craftCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                category === cat
                  ? 'border-terracotta bg-terracotta text-cream'
                  : 'border-stone bg-parchment text-sepia hover:border-terracotta/40 hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-terracotta-dark hover:bg-sand cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <p className="text-xs font-medium text-sepia">
        Showing {filtered.length} {filtered.length === 1 ? 'craft' : 'crafts'}
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((craft) => (
            <CraftCard key={craft.id} craft={craft} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Compass className="h-6 w-6" />}
          title="No matching crafts found"
          description="Try clearing a filter or searching for broader terms like clay, wood, cotton, or indigo."
          action={<Button onClick={resetFilters}>Reset all filters</Button>}
        />
      )}
    </div>
  );
}
