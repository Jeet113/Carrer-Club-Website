import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { LEADERSHIP_MESSAGES } from '../../data/leadership';
import { cn } from '../../utils/helpers';
import ImagePlaceholder from '../common/ImagePlaceholder';
import Tilt3D from '../common/Tilt3D';
import { DrawRule, EDITORIAL_EASE } from '../common/MotionPrimitives';

/**
 * DUEDC-inspired "Words from Our Leadership" editorial quote showcase.
 */
export default function LeadershipSection() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const quoteMarkY = useTransform(scrollYProgress, [0, 1], [-16, 32]);

  const [activeIndex, setActiveIndex] = useState(0);
  const current = LEADERSHIP_MESSAGES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + LEADERSHIP_MESSAGES.length) % LEADERSHIP_MESSAGES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % LEADERSHIP_MESSAGES.length);
  };

  return (
    <section
      ref={sectionRef}
      className="relative surface-sand-soft py-14 sm:py-16 lg:py-20 overflow-hidden"
    >
      <motion.span
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: quoteMarkY }}
        className="pointer-events-none select-none font-serif text-[8rem] sm:text-[11rem] leading-none text-forest/[0.065] absolute -top-6 left-4 sm:left-10 will-change-transform"
      >
        “
      </motion.span>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest mb-2">
              <DrawRule className="w-6 bg-coral" />
              <span>Words from Our Leadership</span>
            </div>
            <p className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
              Demo Statements Only — Not attributed to real individuals
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {LEADERSHIP_MESSAGES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'relative px-3.5 py-1.5 rounded-full text-[11px] font-medium border transition-colors',
                    active
                      ? 'text-sand-bg border-forest'
                      : 'bg-sand-light text-charcoal/80 border-forest/15 hover:border-forest/40'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="leadership-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-forest"
                    />
                  )}
                  <span className="relative z-10">{item.roleLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + '-portrait'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="relative max-w-[205px] mx-auto lg:max-w-none"
              >
                <Tilt3D maxTilt={10} scale={1.03} className="rounded-2xl">
                  <div className="aspect-[4/4.4] rounded-2xl overflow-hidden shadow-[0_20px_46px_rgba(35,25,66,0.18)] border border-white/60">
                    <ImagePlaceholder
                      src={ASSETS.leadershipImages[current.id] || null}
                      name={current.name}
                      alt={current.name}
                      tone={current.avatarTone}
                      variant="portrait"
                      label="Demo Portrait"
                      className="w-full h-full [&>span:first-of-type]:text-3xl"
                    />
                  </div>
                  <span className="absolute -bottom-2.5 -right-2.5 px-3 py-1 rounded-full bg-coral text-white text-[9.5px] font-semibold uppercase tracking-[0.14em] shadow-md z-20 translate-z-24">
                    0{activeIndex + 1} / 0{LEADERSHIP_MESSAGES.length}
                  </span>
                </Tilt3D>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + '-quote'}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                className="space-y-6"
              >
                <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-[1.75rem] font-normal leading-[1.38] text-forest-dark">
                  “{current.quote}”
                </blockquote>

                <div className="pt-4 border-t border-forest/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="font-serif text-lg sm:text-xl text-forest-dark">
                      {current.name}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-coral-dark mt-0.5">
                      {current.designation}
                    </p>
                    <p className="text-[11px] text-muted mt-0.5">
                      {current.department}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous leadership message"
                      className="w-9 h-9 rounded-full border border-forest/25 bg-sand-light flex items-center justify-center text-forest-dark hover:bg-forest hover:text-sand-bg hover:border-forest transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next leadership message"
                      className="w-9 h-9 rounded-full border border-forest/25 bg-sand-light flex items-center justify-center text-forest-dark hover:bg-forest hover:text-sand-bg hover:border-forest transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
