import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EVENT_CATEGORIES, EVENTS } from '../data/events';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHeader from '../components/common/PageHeader';
import EventFilters from '../components/events/EventFilters';
import EventCard from '../components/events/EventCard';
import EventDetails from '../components/events/EventDetails';

export default function Events() {
  useDocumentTitle('Events');
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTimeline = searchParams.get('timeline') || 'all';

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeline, setTimeline] = useState(
    ['all', 'upcoming', 'past'].includes(initialTimeline) ? initialTimeline : 'all'
  );
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const param = searchParams.get('timeline');
    if (param && ['all', 'upcoming', 'past'].includes(param)) {
      setTimeline(param);
    } else if (!param) {
      setTimeline('all');
    }
  }, [searchParams]);

  const handleTimelineChange = (next) => {
    setTimeline(next);
    if (next === 'all') {
      searchParams.delete('timeline');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ timeline: next }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EVENTS.filter((ev) => {
      if (timeline !== 'all' && ev.timeline !== timeline) return false;
      if (activeCategory !== 'All' && ev.category !== activeCategory) return false;
      if (
        q &&
        !`${ev.title} ${ev.summary} ${ev.location} ${ev.category}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, searchQuery, timeline]);

  const featuredEvent = useMemo(
    () =>
      filtered.find((ev) => ev.featured && ev.timeline === 'upcoming') ||
      (timeline !== 'past' && activeCategory === 'All' && !searchQuery
        ? filtered[0]
        : null),
    [filtered, timeline, activeCategory, searchQuery]
  );

  const upcomingList = filtered.filter(
    (ev) => ev.timeline === 'upcoming' && ev.id !== featuredEvent?.id
  );
  const pastList = filtered.filter(
    (ev) => ev.timeline === 'past' && ev.id !== featuredEvent?.id
  );

  const resetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
    handleTimelineChange('all');
  };

  return (
    <>
      <PageHeader
        breadcrumb="Events"
        eyebrow="Calendar & Highlights"
        title="Gatherings that spark"
        highlight="careers."
        description="Explore flagship summits, skill-building workshops, career fairs, and past milestones. All listings currently use clearly marked Phase 1 demo content."
      />

      <section className="py-14 sm:py-20 bg-sand-bg min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          {/* Controls */}
          <div className="pb-6 border-b border-line">
            <EventFilters
              categories={EVENT_CATEGORIES}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              timeline={timeline}
              onTimelineChange={handleTimelineChange}
              showSearch
              showTimeline
            />
            <div className="mt-4 flex items-center justify-between text-xs text-muted">
              <span>
                Showing <strong className="text-forest-dark tabular-nums">{filtered.length}</strong>{' '}
                demo {filtered.length === 1 ? 'event' : 'events'}
              </span>
              {(activeCategory !== 'All' || searchQuery || timeline !== 'all') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-semibold uppercase tracking-[0.12em] text-coral-dark hover:text-forest-dark"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-forest/25 bg-sand-light p-14 text-center">
              <p className="font-serif text-2xl text-forest-dark">
                No matching events found.
              </p>
              <p className="mt-2 text-sm text-charcoal/70">
                Try switching categories or clearing your search query.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-full bg-forest text-sand-bg px-6 py-2.5 text-xs uppercase tracking-[0.1em] font-semibold hover:bg-forest-dark transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="space-y-16">
              {featuredEvent && (
                <div>
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest mb-5">
                    Spotlight Event
                  </h2>
                  <EventCard
                    event={featuredEvent}
                    featured
                    onSelect={setSelectedEvent}
                  />
                </div>
              )}

              {upcomingList.length > 0 && (
                <div>
                  <div className="flex items-center gap-3 mb-7">
                    <span className="w-7 h-px bg-coral" />
                    <h2 className="font-serif text-2xl sm:text-3xl text-forest-dark">
                      Upcoming Events
                    </h2>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {upcomingList.map((ev, idx) => (
                      <EventCard
                        key={ev.id}
                        event={ev}
                        index={idx}
                        onSelect={setSelectedEvent}
                      />
                    ))}
                  </div>
                </div>
              )}

              {pastList.length > 0 && (
                <div>
                  <div className="flex items-center gap-3 mb-7">
                    <span className="w-7 h-px bg-forest/40" />
                    <h2 className="font-serif text-2xl sm:text-3xl text-forest-dark">
                      Past Highlights &amp; Archive
                    </h2>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {pastList.map((ev, idx) => (
                      <EventCard
                        key={ev.id}
                        event={ev}
                        index={idx}
                        onSelect={setSelectedEvent}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <EventDetails
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </>
  );
}
