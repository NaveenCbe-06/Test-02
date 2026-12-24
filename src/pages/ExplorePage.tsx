import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, RotateCcw } from 'lucide-react';
import { craftCategories, craftRegions, crafts, filterCrafts } from '../data/crafts';
import type { CraftCategory, CraftRegion, DifficultyLevel } from '../types/craft';
import { CraftCard } from '../components/craft/CraftCard';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { SearchInput } from '../components/ui/SearchInput';
import { SectionHeader } from '../components/ui/SectionHeader';

const difficulties: DifficultyLevel[] = ['Beginner', 'Intermediate'];
type SortOption = 'curated' | 'name' | 'region';

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as CraftCategory | null;
  const initialRegion = searchParams.get('region') as CraftRegion | null;

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CraftCategory | 'All'>(
    initialCategory && craftCategories.includes(initialCategory) ? initialCategory : 'All'
  );
  const [region, setRegion] = useState<CraftRegion | 'All'>(
    initialRegion && craftRegions.includes(initialRegion) ? initialRegion : 'All'
  );
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('curated');

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'All') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (next: CraftCategory | 'All') => {
    setCategory(next);
    updateParam('category', next);
  };

  const handleRegionChange = (next: CraftRegion | 'All') => {
    setRegion(next);
    updateParam('region', next);
  };

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setRegion('All');
    setDifficulty('All');
    setSortBy('curated');
    setSearchParams({}, { replace: true });
  };

  const filtered = useMemo(() => {
    const matches = filterCrafts({ query, category, region, difficulty });
    if (sortBy === 'name') {
      return [...matches].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'region') {
      return [...matches].sort((a, b) => a.region.localeCompare(b.region) || a.name.localeCompare(b.name));
    }
    return matches;
  }, [query, category, region, difficulty, sortBy]);

  const hasActiveFilters =
    query.trim() !== '' || category !== 'All' || region !== 'All' || difficulty !== 'All';

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Craft Directory"
        title="Explore traditional crafts"
        description={`Browse ${crafts.length} curated traditions across ${craftRegions.length} regions. Filter by category, region, or level, then open any card to learn the full story.`}
      />

      {/* Search, Filters & Sort */}
      <div className="craft-card space-y-4 p-5 sm:p-6">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-5">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search name, material, or technique..."
              ariaLabel="Search craft directory"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={region}
              onChange={(e) => handleRegionChange(e.target.value as CraftRegion | 'All')}
              aria-label="Filter by region"
              className="craft-select"
            >
              <option value="All">All Regions</option>
              {craftRegions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyLevel | 'All')}
              aria-label="Filter by level"
              className="craft-select"
            >
              <option value="All">All Levels</option>
              {difficulties.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort crafts"
              className="craft-select"
            >
              <option value="curated">Sort: Curated</option>
              <option value="name">Sort: A–Z</option>
              <option value="region">Sort: Region</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-stone/60 pt-4">
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            className={`craft-chip ${category === 'All' ? 'craft-chip-active' : ''}`}
          >
            All Categories
          </button>
          {craftCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`craft-chip ${category === cat ? 'craft-chip-active' : ''}`}
            >
              {cat}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-terracotta-dark hover:bg-sand cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-taupe">
        <p>
          Showing <span className="font-semibold text-ink">{filtered.length}</span> of{' '}
          <span className="font-semibold text-ink">{crafts.length}</span>{' '}
          {crafts.length === 1 ? 'craft' : 'crafts'}
        </p>
        {hasActiveFilters && (
          <p className="text-sepia">Filtered view active</p>
        )}
      </div>

      {/* Directory Grid */}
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
          description="Try clearing a filter or searching for broader terms like clay, indigo, wax, or weaving."
          action={<Button onClick={resetFilters}>Reset all filters</Button>}
        />
      )}
    </div>
  );
}
