import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { EVENT_CATEGORIES, EVENTS } from '../../data/events';
import { getEventImage } from '../../config/assets';
import { cn } from '../../utils/helpers';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import EventDetails from '../events/EventDetails';
import ImagePlaceholder from '../common/ImagePlaceholder';
import Tilt3D from '../common/Tilt3D';
import { EDITORIAL_EASE } from '../common/MotionPrimitives';

/**
 * DUEDC-inspired Flagship & Upcoming Events showcase with interactive ledger.
 */
export default function EventsPreview() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeId, setActiveId] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const visibleEvents = useMemo(() => {
    const base =
      activeCategory === 'All'
        ? EVENTS.filter((ev) => ev.timeline === 'upcoming')
        : EVENTS.filter((ev) => ev.category === activeCategory);
    return base.slice(0, 5);
  }, [activeCategory]);

  const activeEvent =
    visibleEvents.find((e) => e.id === activeId) || visibleEvents[0] || null;

  return (
    <section className="relative bg-sand-bg py-14 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
          <SectionHeading
            eyebrow="Upcoming Events"
            title="Flagship gatherings &"
            highlight="skill labs."
            description="Browse upcoming conferences, workshops, career fairs, and networking evenings. All dates and details are Phase 1 demo content."
          />
          <Button
            to="/events"
            variant="outlineDark"
            size="sm"
            icon={ArrowRight}
            className="w-fit shrink-0"
          >
            View All Events
          </Button>
        </div>

        {/* Underline category filter strip */}
        <div
          className="flex items-center gap-5 overflow-x-auto no-scrollbar border-b border-forest/12 mb-7"
          role="tablist"
          aria-label="Filter events by category"
        >
          {EVENT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setActiveId(null);
                }}
                className={cn(
                  'relative pb-2.5 text-xs font-medium whitespace-nowrap transition-colors',
                  active
                    ? 'text-forest-dark font-semibold'
                    : 'text-muted hover:text-forest-dark'
                )}
              >
                {cat}
                {active && (
                  <motion.span
                    layoutId="events-ledger-underline"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-coral"
                  />
                )}
              </button>
            );
          })}
        </div>

        {visibleEvents.length > 0 ? (
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left: Featured Event Preview */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                {activeEvent && (
                  <motion.div
                    key={activeEvent.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  >
                    <Tilt3D maxTilt={7} scale={1.015} className="rounded-[1.75rem]">
                      <div
                        onClick={() => setSelectedEvent(activeEvent)}
                        className="group cursor-pointer bg-forest-dark text-sand-bg rounded-[1.75rem] overflow-hidden shadow-[0_22px_52px_rgba(35,25,66,0.2)]"
                      >
                        <div className="relative aspect-[16/9] overflow-hidden">
                          <ImagePlaceholder
                            src={getEventImage(activeEvent.imageKey)}
                            alt={activeEvent.title}
                            className="w-full h-full"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-transparent to-transparent" />
                          <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-coral text-white text-[9.5px] font-semibold uppercase tracking-[0.14em]">
                            {activeEvent.status}
                          </span>
                        </div>

                        <div className="p-5 sm:p-6 space-y-4">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-coral-light mb-1.5">
                              {activeEvent.category} · Demo Event
                            </p>
                            <h3 className="font-serif text-xl sm:text-2xl leading-[1.18] text-sand-bg">
                              {activeEvent.title}
                            </h3>
                            <p className="mt-2 text-xs sm:text-sm text-sand/78 leading-[1.65]">
                              {activeEvent.summary}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-sand-bg/12 flex flex-wrap items-center justify-between gap-3">
                            <span className="inline-flex items-center gap-1.5 text-xs text-sand/85 tabular-nums">
                              <Calendar className="w-3.5 h-3.5 text-coral" />
                              {activeEvent.displayDate}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedEvent(activeEvent);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full bg-sand-bg text-forest-dark font-semibold px-4 py-2 text-[10.5px] uppercase tracking-[0.08em] hover:bg-coral hover:text-white transition-colors"
                            >
                              <span>View Details</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </Tilt3D>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right: Compact Interactive Event Ledger */}
            <div className="lg:col-span-6 divide-y divide-forest/12 border-y border-forest/12">
              {visibleEvents.map((ev, idx) => {
                const isActive = ev.id === activeEvent?.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onMouseEnter={() => setActiveId(ev.id)}
                    onFocus={() => setActiveId(ev.id)}
                    onClick={() => {
                      setActiveId(ev.id);
                      if (window.innerWidth < 1024) setSelectedEvent(ev);
                    }}
                    className={cn(
                      'w-full text-left py-4 px-3 -mx-3 rounded-xl transition-colors flex items-start justify-between gap-4 group',
                      isActive ? 'bg-sand-light shadow-sm' : 'hover:bg-sand-light/60'
                    )}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={cn(
                          'font-serif text-lg tabular-nums leading-none pt-0.5 transition-colors',
                          isActive ? 'text-coral-dark' : 'text-forest/35'
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-forest font-semibold mb-1">
                          <span>{ev.category}</span>
                          <span className="text-muted font-normal tabular-nums">
                            · {ev.displayDate}
                          </span>
                        </div>
                        <h3 className="font-serif text-base sm:text-[1.08rem] text-forest-dark leading-snug">
                          {ev.title}
                        </h3>
                        <p className="mt-1 text-[11px] text-muted inline-flex items-center gap-1 truncate max-w-full">
                          <MapPin className="w-3 h-3 text-coral shrink-0" />
                          <span className="truncate">{ev.location}</span>
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 transition-colors',
                        isActive
                          ? 'bg-forest-dark text-sand-bg'
                          : 'bg-sand text-forest-dark/60 group-hover:bg-coral group-hover:text-white'
                      )}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-forest/25 bg-sand-light p-10 text-center">
            <p className="font-serif text-lg text-forest-dark">
              No demo events in this category right now.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-coral-dark hover:underline"
            >
              Show All Upcoming Events
            </button>
          </div>
        )}
      </div>

      <EventDetails
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
