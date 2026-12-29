import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { cn } from '../../utils/helpers';

export default function EventFilters({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  timeline,
  onTimelineChange,
  showSearch = true,
  showTimeline = false,
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Category pill bar */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="Filter events by category"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(cat)}
                className={cn(
                  'relative px-3.5 py-1.5 rounded-full text-[10.5px] uppercase tracking-[0.09em] font-medium whitespace-nowrap transition-colors duration-200 border',
                  active
                    ? 'text-sand-bg border-forest'
                    : 'bg-transparent text-charcoal/80 border-forest/15 hover:border-forest/40 hover:text-forest-dark'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="event-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-forest shadow-sm -z-0"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Optional search & timeline */}
        {(showSearch || showTimeline) && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {showTimeline && (
              <div className="inline-flex rounded-full border border-forest/15 p-1 bg-white/80">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'upcoming', label: 'Upcoming' },
                  { id: 'past', label: 'Past' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onTimelineChange(opt.id)}
                    className={cn(
                      'px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors',
                      timeline === opt.id
                        ? 'bg-forest-dark text-sand-bg'
                        : 'text-charcoal/75 hover:text-forest-dark'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {showSearch && (
              <div className="relative min-w-[220px] sm:w-64">
                <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search events..."
                  aria-label="Search events"
                  className="w-full rounded-full bg-white border border-forest/15 pl-10 pr-9 py-2.5 text-sm text-charcoal placeholder:text-muted/80 focus:border-forest focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-charcoal"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
