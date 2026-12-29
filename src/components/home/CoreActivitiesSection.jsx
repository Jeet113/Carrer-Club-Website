import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CORE_ACTIVITIES } from '../../data/activities';
import { getEventImage } from '../../config/assets';
import { cn } from '../../utils/helpers';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import ImagePlaceholder from '../common/ImagePlaceholder';
import Tilt3D from '../common/Tilt3D';
import { EDITORIAL_EASE } from '../common/MotionPrimitives';

/**
 * DUEDC-inspired "What We Do / Core Activities" interactive split showcase.
 */
export default function CoreActivitiesSection() {
  const [activeId, setActiveId] = useState(CORE_ACTIVITIES[0].id);
  const current =
    CORE_ACTIVITIES.find((item) => item.id === activeId) || CORE_ACTIVITIES[0];

  return (
    <section className="relative surface-sand-soft py-14 sm:py-16 lg:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <SectionHeading
            eyebrow="What We Do"
            title="Five pillars driving"
            highlight="every initiative."
            description="More than a club calendar — an integrated launchpad spanning readiness, workshops, mentorship, student governance, and real opportunities."
          />
          <Button
            to="/about"
            variant="outlineDark"
            size="sm"
            icon={ArrowRight}
            className="w-fit shrink-0"
          >
            Explore Programs
          </Button>
        </div>

        <div className="grid lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left: Interactive numbered pillar index */}
          <div
            className="lg:col-span-5 divide-y divide-forest/15 border-y border-forest/15"
            role="tablist"
            aria-label="Core Club Activities"
          >
            {CORE_ACTIVITIES.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    'w-full text-left py-4 px-3 -mx-3 rounded-xl transition-colors flex items-center justify-between gap-4 group',
                    active ? 'bg-forest-dark text-sand-bg' : 'hover:bg-sand-light'
                  )}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={cn(
                        'font-serif text-lg tabular-nums leading-none shrink-0',
                        active ? 'text-coral-light' : 'text-forest/40'
                      )}
                    >
                      {item.index}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={cn(
                          'block font-serif text-lg sm:text-[1.2rem] leading-snug',
                          active ? 'text-sand-bg' : 'text-forest-dark'
                        )}
                      >
                        {item.title}
                      </span>
                      <span
                        className={cn(
                          'block text-[10px] uppercase tracking-[0.16em] mt-0.5',
                          active ? 'text-forest-light' : 'text-muted'
                        )}
                      >
                        {item.shortTag}
                      </span>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'w-2 h-2 rounded-full shrink-0 transition-transform',
                      active
                        ? 'bg-coral scale-100'
                        : 'bg-forest/20 scale-75 group-hover:scale-100 group-hover:bg-coral/60'
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Live Editorial Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              >
                <Tilt3D maxTilt={6} scale={1.012} className="rounded-[1.75rem]">
                  <div className="bg-white rounded-[1.75rem] border border-forest/10 overflow-hidden shadow-[0_20px_48px_rgba(35,25,66,0.1)]">
                    <div className="relative aspect-[16/8.5] overflow-hidden">
                      <ImagePlaceholder
                        src={getEventImage(current.imageKey)}
                        alt={current.title}
                        className="w-full h-full"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/70 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-4 px-3 py-1 rounded-full bg-sand-bg/92 text-forest-dark text-[9.5px] font-semibold uppercase tracking-[0.16em]">
                        Pillar {current.index} · Demo Photo
                      </span>
                      <h3 className="absolute bottom-4 left-5 right-5 font-serif text-2xl sm:text-3xl text-sand-bg">
                        {current.title}
                      </h3>
                    </div>

                    <div className="p-5 sm:p-7 space-y-5">
                      <p className="text-sm sm:text-[15px] text-charcoal/82 leading-[1.72]">
                        {current.summary}
                      </p>

                      <div className="pt-4 border-t border-line/80">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-forest mb-3">
                          Representative Programs (Demo)
                        </p>
                        <ul className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-[13px] text-forest-dark">
                          {current.programs.map((prog) => (
                            <li key={prog} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-coral shrink-0 mt-0.5" />
                              <span>{prog}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Tilt3D>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
