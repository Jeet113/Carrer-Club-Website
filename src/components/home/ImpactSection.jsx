import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Users, Calendar, Briefcase, Presentation } from 'lucide-react';
import { IMPACT_STATS } from '../../data/impact';
import Tilt3D from '../common/Tilt3D';
import { DrawRule, EDITORIAL_EASE } from '../common/MotionPrimitives';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setCount(value);
      return;
    }

    const duration = 1250;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(value * eased));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const WORKSHOP_TAGS = ['CV Clinics', 'Case Labs', 'Mock Interviews', 'Tech Talks'];

/**
 * Asymmetric 3D Bento Grid Layout for Impact & Reach metrics.
 */
export default function ImpactSection() {
  const [members, events, workshops, partners] = IMPACT_STATS;

  return (
    <section
      id="impact-section"
      className="relative surface-forest text-white py-14 sm:py-16 overflow-hidden"
    >
      <div className="editorial-grain absolute inset-0 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 88% 12%, rgba(255,96,2,0.16) 0%, transparent 40%), radial-gradient(circle at 12% 92%, rgba(221,214,254,0.12) 0%, transparent 44%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-coral-light mb-2">
              <DrawRule className="w-6 bg-coral" />
              <span>Impact &amp; Reach</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
              Building momentum across every batch.
            </h2>
          </div>
          <span className="text-[10px] uppercase tracking-[0.16em] text-forest-light border border-white/20 rounded-full px-3.5 py-1 w-fit bg-forest-deep/25">
            Demo Metrics · Replace in Phase 2
          </span>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5">
          {/* Tile 1: Tall Featured Stat — Active Members */}
          {members && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="sm:col-span-2 lg:col-span-5 lg:row-span-2 flex"
            >
              <Tilt3D maxTilt={6} scale={1.015} className="w-full rounded-[1.75rem]">
                <div className="w-full h-full min-h-[230px] rounded-[1.75rem] bg-forest-deep/80 border border-white/15 p-6 sm:p-8 flex flex-col justify-between shadow-[0_20px_46px_rgba(11,0,38,0.34)] relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute -right-12 -top-12 w-48 h-48 rounded-full pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,96,2,0.28) 0%, transparent 70%)',
                    }}
                  />

                  <div className="relative flex items-center justify-between gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-coral/20 border border-coral/35 flex items-center justify-center text-coral-light">
                      <Users className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-light/80 tabular-nums">
                      01 · Core Community
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <p className="font-serif text-5xl sm:text-[3.75rem] font-normal text-white leading-none tracking-tight">
                      <AnimatedCounter value={members.value} suffix={members.suffix} />
                    </p>
                    <p className="mt-3 text-base sm:text-lg font-semibold text-coral-light">
                      {members.label}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-forest-light/85 leading-relaxed max-w-xs">
                      {members.note}
                    </p>

                    <div className="mt-6 pt-4 border-t border-white/12 flex items-center gap-2 text-[11px] text-white/75">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      <span>Active across engineering &amp; architecture departments</span>
                    </div>
                  </div>
                </div>
              </Tilt3D>
            </motion.div>
          )}

          {/* Tile 2: Crisp White Contrast Stat — Events Organized */}
          {events && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
              className="lg:col-span-4 flex"
            >
              <Tilt3D maxTilt={7} scale={1.02} className="w-full rounded-[1.5rem]">
                <div className="w-full h-full rounded-[1.5rem] bg-white text-forest-dark p-6 flex flex-col justify-between gap-5 shadow-[0_16px_36px_rgba(11,0,38,0.2)]">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-sand flex items-center justify-center text-forest">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted tabular-nums">
                      02
                    </span>
                  </div>

                  <div>
                    <p className="font-serif text-4xl font-normal text-forest leading-none">
                      <AnimatedCounter value={events.value} suffix={events.suffix} />
                    </p>
                    <p className="mt-2 text-sm font-semibold text-forest-dark">
                      {events.label}
                    </p>
                    <p className="mt-0.5 text-xs text-muted leading-snug">
                      {events.note}
                    </p>
                  </div>
                </div>
              </Tilt3D>
            </motion.div>
          )}

          {/* Tile 3: Vibrant Electric Orange Stat — Industry Collaborations */}
          {partners && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EDITORIAL_EASE }}
              className="lg:col-span-3 flex"
            >
              <Tilt3D maxTilt={8} scale={1.02} className="w-full rounded-[1.5rem]">
                <div className="w-full h-full rounded-[1.5rem] cta-coral-gradient text-white p-6 flex flex-col justify-between gap-5 shadow-[0_16px_36px_rgba(11,0,38,0.25)]">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
                      <Briefcase className="w-4 h-4" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80 tabular-nums">
                      03
                    </span>
                  </div>

                  <div>
                    <p className="font-serif text-4xl font-normal text-white leading-none">
                      <AnimatedCounter value={partners.value} suffix={partners.suffix} />
                    </p>
                    <p className="mt-2 text-sm font-semibold text-white">
                      {partners.label}
                    </p>
                    <p className="mt-0.5 text-xs text-white/85 leading-snug">
                      {partners.note}
                    </p>
                  </div>
                </div>
              </Tilt3D>
            </motion.div>
          )}

          {/* Tile 4: Wide Horizontal Translucent Tile — Workshops Conducted */}
          {workshops && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EDITORIAL_EASE }}
              className="sm:col-span-2 lg:col-span-7 flex"
            >
              <Tilt3D maxTilt={6} scale={1.015} className="w-full rounded-[1.5rem]">
                <div className="w-full h-full rounded-[1.5rem] bg-white/10 border border-white/18 backdrop-blur-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[0_16px_36px_rgba(11,0,38,0.2)]">
                  <div className="flex items-center gap-4">
                    <span className="w-11 h-11 rounded-2xl bg-forest-light/20 border border-forest-light/30 flex items-center justify-center text-forest-light shrink-0">
                      <Presentation className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-serif text-4xl font-normal text-white leading-none">
                        <AnimatedCounter
                          value={workshops.value}
                          suffix={workshops.suffix}
                        />
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-coral-light">
                        {workshops.label}
                      </p>
                      <p className="text-xs text-forest-light/85">
                        {workshops.note}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:justify-end gap-2 sm:max-w-[230px]">
                    {WORKSHOP_TAGS.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10.5px] font-medium text-white/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt3D>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
