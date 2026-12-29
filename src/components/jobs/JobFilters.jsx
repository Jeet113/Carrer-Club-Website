import { Search, X } from 'lucide-react';
import { cn } from '../../utils/helpers';

export default function JobFilters({
  searchQuery,
  onSearchChange,
  categories,
  activeCategory,
  onCategoryChange,
  types,
  activeType,
  onTypeChange,
  locations,
  activeLocation,
  onLocationChange,
  onReset,
  hasActiveFilters,
}) {
  return (
    <div className="bg-white rounded-[1.75rem] border border-forest/10 p-5 sm:p-6 shadow-[0_8px_30px_rgba(35,25,66,0.04)] space-y-5">
      <div className="grid md:grid-cols-12 gap-4">
        {/* Search */}
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search role, organization, or skill..."
            aria-label="Search jobs"
            className="w-full rounded-full bg-sand-bg border border-forest/15 pl-11 pr-9 py-3 text-sm text-charcoal placeholder:text-muted/80 focus:border-forest focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear job search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-charcoal"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category */}
        <div className="md:col-span-4">
          <label htmlFor="job-category-select" className="sr-only">
            Job Category
          </label>
          <select
            id="job-category-select"
            value={activeCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full rounded-full bg-sand-bg border border-forest/15 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div className="md:col-span-3">
          <label htmlFor="job-location-select" className="sr-only">
            Location
          </label>
          <select
            id="job-location-select"
            value={activeLocation}
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-full rounded-full bg-sand-bg border border-forest/15 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc === 'All' ? 'All Locations' : loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          {types.map((t) => {
            const active = activeType === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => onTypeChange(t)}
                className={cn(
                  'px-3.5 py-1.5 rounded-full text-xs uppercase tracking-[0.08em] font-medium border transition-colors',
                  active
                    ? 'bg-forest text-sand-bg border-forest'
                    : 'bg-transparent text-charcoal/80 border-forest/15 hover:border-forest/40'
                )}
              >
                {t}
              </button>
            );
          })}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold uppercase tracking-[0.1em] text-coral-dark hover:text-forest-dark transition-colors"
          >
            Reset Filters
          </button>
        )}
      </div>
    </div>
  );
}
