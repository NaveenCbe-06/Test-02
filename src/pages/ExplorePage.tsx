import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  craftCategories,
  craftMaterialGroups,
  craftRegions,
  crafts,
  filterCrafts,
  getCraftMatchReasons,
  learningTimeOptions,
} from '../data/crafts';
import type {
  CraftCategory,
  CraftRegion,
  LearningTimeRange,
  MaterialGroup,
} from '../types/craft';
import { CraftCard } from '../components/craft/CraftCard';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { SearchInput } from '../components/ui/SearchInput';
import { SectionHeader } from '../components/ui/SectionHeader';

const quickSuggestions = ['indigo', 'clay', 'carving', 'Morocco', 'Ceramics', 'stitching'];

type SortOption =
  | 'curated'
  | 'alpha-asc'
  | 'alpha-desc'
  | 'recent'
  | 'shortest'
  | 'region';

const validSorts: SortOption[] = [
  'curated',
  'alpha-asc',
  'alpha-desc',
  'recent',
  'shortest',
  'region',
];

const validTimes: LearningTimeRange[] = ['All', 'quick', 'medium', 'deep'];

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') as CraftCategory | null;
  const initialRegion = searchParams.get('region') as CraftRegion | null;
  const initialMaterial = searchParams.get('material') as MaterialGroup | null;
  const initialTime = searchParams.get('time') as LearningTimeRange | null;
  const initialSort = searchParams.get('sort') as SortOption | null;
  const initialQuery = searchParams.get('q') ?? '';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CraftCategory | 'All'>(
    initialCategory && craftCategories.includes(initialCategory) ? initialCategory : 'All'
  );
  const [region, setRegion] = useState<CraftRegion | 'All'>(
    initialRegion && craftRegions.includes(initialRegion) ? initialRegion : 'All'
  );
  const [material, setMaterial] = useState<MaterialGroup | 'All'>(
    initialMaterial && craftMaterialGroups.includes(initialMaterial) ? initialMaterial : 'All'
  );
  const [learningTime, setLearningTime] = useState<LearningTimeRange>(
    initialTime && validTimes.includes(initialTime) ? initialTime : 'All'
  );
  const [sortBy, setSortBy] = useState<SortOption>(
    initialSort && validSorts.includes(initialSort) ? initialSort : 'curated'
  );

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

  const handleMaterialChange = (next: MaterialGroup | 'All') => {
    setMaterial(next);
    updateParam('material', next);
  };

  const handleTimeChange = (next: LearningTimeRange) => {
    setLearningTime(next);
    updateParam('time', next);
  };

  const handleSortChange = (next: SortOption) => {
    setSortBy(next);
    updateParam('sort', next, 'curated');
  };

  const applySuggestion = (term: string) => {
    setCategory('All');
    setRegion('All');
    setMaterial('All');
    setLearningTime('All');
    setQuery(term);
    const next = new URLSearchParams();
    next.set('q', term);
    if (sortBy !== 'curated') next.set('sort', sortBy);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setRegion('All');
    setMaterial('All');
    setLearningTime('All');
    setSortBy('curated');
    setSearchParams({}, { replace: true });
  };

  const filtered = useMemo(() => {
    const matches = filterCrafts({ query, category, region, material, learningTime });
    const sorted = [...matches];
    switch (sortBy) {
      case 'alpha-asc':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'alpha-desc':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      case 'recent':
        return sorted.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
      case 'shortest':
        return sorted.sort(
          (a, b) => a.estimatedLearningMinutes - b.estimatedLearningMinutes || a.name.localeCompare(b.name)
        );
      case 'region':
        return sorted.sort(
          (a, b) => a.region.localeCompare(b.region) || a.name.localeCompare(b.name)
        );
      default:
        return sorted;
    }
  }, [query, category, region, material, learningTime, sortBy]);

  const trimmedQuery = query.trim();

  // Build explicit active filter pill list so learners can see & clear each individually
  const activeFilterPills = useMemo(() => {
    const pills: { id: string; label: string; onRemove: () => void }[] = [];
    if (trimmedQuery) {
      pills.push({
        id: 'q',
        label: `Search: “${trimmedQuery}”`,
        onRemove: () => handleQueryChange(''),
      });
    }
    if (category !== 'All') {
      pills.push({
        id: 'category',
        label: `Category: ${category}`,
        onRemove: () => handleCategoryChange('All'),
      });
    }
    if (region !== 'All') {
      pills.push({
        id: 'region',
        label: `Region: ${region}`,
        onRemove: () => handleRegionChange('All'),
      });
    }
    if (material !== 'All') {
      pills.push({
        id: 'material',
        label: `Material: ${material}`,
        onRemove: () => handleMaterialChange('All'),
      });
    }
    if (learningTime !== 'All') {
      const opt = learningTimeOptions.find((o) => o.value === learningTime);
      pills.push({
        id: 'time',
        label: `Time: ${opt?.label ?? learningTime}`,
        onRemove: () => handleTimeChange('All'),
      });
    }
    return pills;
  }, [trimmedQuery, category, region, material, learningTime]);

  const hasActiveFilters = activeFilterPills.length > 0 || sortBy !== 'curated';

  return (
    <div className="space-y-7">
      <SectionHeader
        as="h1"
        eyebrow="Craft Directory"
        title="Explore traditional crafts"
        description={`Browse ${crafts.length} curated traditions across ${craftRegions.length} regions. Combine filters for region, category, material, and learning time—or sort to find your next read.`}
      />

      {/* Search, Filters & Sort Panel */}
      <div className="craft-card space-y-5 p-4 sm:p-6">
        {/* Search */}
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
                className={`min-h-[36px] rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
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

        {/* Region, Material, Learning Time & Sort Selects */}
        <div className="grid gap-3 border-t border-stone/60 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="filter-region" className="craft-label">
              Region
            </label>
            <select
              id="filter-region"
              value={region}
              onChange={(e) => handleRegionChange(e.target.value as CraftRegion | 'All')}
              className="craft-select min-h-[44px]"
            >
              <option value="All">All Regions</option>
              {craftRegions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-material" className="craft-label">
              Material
            </label>
            <select
              id="filter-material"
              value={material}
              onChange={(e) => handleMaterialChange(e.target.value as MaterialGroup | 'All')}
              className="craft-select min-h-[44px]"
            >
              <option value="All">All Materials</option>
              {craftMaterialGroups.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-time" className="craft-label">
              Estimated Learning Time
            </label>
            <select
              id="filter-time"
              value={learningTime}
              onChange={(e) => handleTimeChange(e.target.value as LearningTimeRange)}
              className="craft-select min-h-[44px]"
            >
              {learningTimeOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sort-crafts" className="craft-label">
              Sort By
            </label>
            <select
              id="sort-crafts"
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value as SortOption)}
              className="craft-select min-h-[44px]"
            >
              <option value="curated">Curated Order</option>
              <option value="recent">Recently Added</option>
              <option value="alpha-asc">Alphabetical (A–Z)</option>
              <option value="alpha-desc">Alphabetical (Z–A)</option>
              <option value="shortest">Shortest Learning Time</option>
              <option value="region">Region (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="space-y-2 border-t border-stone/60 pt-4">
          <p className="craft-label flex items-center gap-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            Category
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              className={`craft-chip min-h-[40px] ${category === 'All' ? 'craft-chip-active' : ''}`}
            >
              All Categories
            </button>
            {craftCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`craft-chip min-h-[40px] ${category === cat ? 'craft-chip-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Filters Summary & Result Count */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-taupe">
          <p aria-live="polite">
            Showing <span className="font-semibold text-ink">{filtered.length}</span> of{' '}
            <span className="font-semibold text-ink">{crafts.length}</span>{' '}
            {crafts.length === 1 ? 'craft' : 'crafts'}
            {activeFilterPills.length > 0 && (
              <>
                {' '}
                · <span className="text-terracotta-dark">{activeFilterPills.length} active</span>
              </>
            )}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-terracotta/25 bg-terracotta-soft px-3.5 py-1.5 text-xs font-semibold text-terracotta-dark transition-colors hover:bg-clay cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset all filters
            </button>
          )}
        </div>

        {activeFilterPills.length > 0 && (
          <div
            aria-label="Active filters"
            className="flex flex-wrap items-center gap-2 rounded-2xl border border-stone/70 bg-sand/60 px-4 py-3"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-sepia">
              Active filters:
            </span>
            {activeFilterPills.map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={pill.onRemove}
                aria-label={`Remove filter ${pill.label}`}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-indigo/25 bg-cream px-3.5 py-1.5 text-xs font-medium text-indigo shadow-xs transition-colors hover:border-terracotta/50 hover:text-terracotta-dark cursor-pointer"
              >
                <span>{pill.label}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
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
              : 'No crafts match these filters'
          }
          description="Try removing one of your active filters above, searching a broader keyword, or resetting everything to browse all 10 crafts."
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
              <Button onClick={resetFilters}>Reset all filters</Button>
            </div>
          }
        />
      )}
    </div>
  );
}
