import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, RotateCcw, Search } from 'lucide-react';
import {
  craftCategories,
  craftRegions,
  crafts,
  filterCrafts,
  getCraftMatchReasons,
} from '../data/crafts';
import type { CraftCategory, CraftRegion, DifficultyLevel } from '../types/craft';
import { CraftCard } from '../components/craft/CraftCard';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { SearchInput } from '../components/ui/SearchInput';
import { SectionHeader } from '../components/ui/SectionHeader';

const difficulties: DifficultyLevel[] = ['Beginner', 'Intermediate'];
const quickSuggestions = ['indigo', 'clay', 'carving', 'Morocco', 'Ceramics', 'stitching'];
type SortOption = 'curated' | 'name' | 'region';

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as CraftCategory | null;
  const initialRegion = searchParams.get('region') as CraftRegion | null;
  const initialQuery = searchParams.get('q') ?? '';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CraftCategory | 'All'>(
    initialCategory && craftCategories.includes(initialCategory) ? initialCategory : 'All'
  );
  const [region, setRegion] = useState<CraftRegion | 'All'>(
    initialRegion && craftRegions.includes(initialRegion) ? initialRegion : 'All'
  );
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('curated');

  const updateParam = (key: string, value: string, emptyValue = 'All') => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === emptyValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const handleQueryChange = (next: string) => {
    setQuery(next);
    updateParam('q', next.trim(), '');
  };

  const handleCategoryChange = (next: CraftCategory | 'All') => {
    setCategory(next);
    updateParam('category', next);
  };

  const handleRegionChange = (next: CraftRegion | 'All') => {
    setRegion(next);
    updateParam('region', next);
  };

  const applySuggestion = (term: string) => {
    setCategory('All');
    setRegion('All');
    setDifficulty('All');
    setQuery(term);
    setSearchParams({ q: term }, { replace: true });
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
      return [...matches].sort(
        (a, b) => a.region.localeCompare(b.region) || a.name.localeCompare(b.name)
      );
    }
    return matches;
  }, [query, category, region, difficulty, sortBy]);

  const trimmedQuery = query.trim();
  const hasActiveFilters =
    trimmedQuery !== '' || category !== 'All' || region !== 'All' || difficulty !== 'All';

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Craft Directory"
        title="Explore traditional crafts"
        description={`Browse ${crafts.length} curated traditions across ${craftRegions.length} regions. Search by name, region, material, technique, or category.`}
      />

      {/* Search, Quick Suggestions, Filters & Sort */}
      <div className="craft-card space-y-4 p-4 sm:p-6">
        <div className="space-y-2.5">
          <SearchInput
            value={query}
            onChange={handleQueryChange}
            placeholder="Search name, region, material, technique, or category..."
            ariaLabel="Search craft directory by name, region, material, technique, or category"
          />

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-taupe">Try:</span>
            {quickSuggestions.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => handleQueryChange(term)}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  trimmedQuery.toLowerCase() === term.toLowerCase()
                    ? 'border-indigo bg-indigo-soft text-indigo'
                    : 'border-stone/80 bg-parchment text-sepia hover:border-terracotta/40 hover:text-ink'
                }`}
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 border-t border-stone/60 pt-4 sm:grid-cols-3">
          <select
            value={region}
            onChange={(e) => handleRegionChange(e.target.value as CraftRegion | 'All')}
            aria-label="Filter by region"
            className="craft-select min-h-[44px]"
          >
            <option value="All">All Regions</option>
            {craftRegions.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as DifficultyLevel | 'All')}
            aria-label="Filter by level"
            className="craft-select min-h-[44px]"
          >
            <option value="All">All Levels</option>
            {difficulties.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort crafts"
            className="craft-select min-h-[44px]"
          >
            <option value="curated">Sort: Curated</option>
            <option value="name">Sort: A–Z</option>
            <option value="region">Sort: Region</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-stone/60 pt-4">
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            className={`craft-chip min-h-[36px] ${category === 'All' ? 'craft-chip-active' : ''}`}
          >
            All Categories
          </button>
          {craftCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`craft-chip min-h-[36px] ${category === cat ? 'craft-chip-active' : ''}`}
            >
              {cat}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-terracotta-dark hover:bg-sand cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset all
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-taupe">
        <p aria-live="polite">
          Showing <span className="font-semibold text-ink">{filtered.length}</span> of{' '}
          <span className="font-semibold text-ink">{crafts.length}</span>{' '}
          {crafts.length === 1 ? 'craft' : 'crafts'}
          {trimmedQuery && (
            <>
              {' '}for <span className="font-semibold text-terracotta-dark">“{trimmedQuery}”</span>
            </>
          )}
        </p>
        {hasActiveFilters && <p className="text-sepia">Filtered view active</p>}
      </div>

      {/* Directory Grid or Helpful Empty State */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((craft) => {
            const reasons = trimmedQuery ? getCraftMatchReasons(craft, trimmedQuery) : [];
            return (
              <div key={craft.id} className="flex flex-col gap-2">
                <CraftCard craft={craft} />
                {reasons.length > 0 && (
                  <p className="flex items-center gap-1.5 px-2 text-[11px] text-taupe">
                    <Search className="h-3 w-3 text-terracotta" aria-hidden="true" />
                    Matched in: <span className="font-medium text-sepia">{reasons.join(', ')}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<Compass className="h-6 w-6" />}
          title={
            trimmedQuery
              ? `No crafts matched “${trimmedQuery}”`
              : 'No matching crafts found'
          }
          description="Try a shorter keyword like a material (indigo, clay), a technique (carving, stitching), a region (Morocco, Japan), or reset your filters."
          action={
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-2">
                {quickSuggestions.slice(0, 4).map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => applySuggestion(term)}
                    className="craft-chip min-h-[38px]"
                  >
                    Search “{term}”
                  </button>
                ))}
              </div>
              <Button onClick={resetFilters}>Reset search & filters</Button>
            </div>
          }
        />
      )}
    </div>
  );
}
