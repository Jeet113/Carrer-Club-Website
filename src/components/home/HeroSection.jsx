import { useState, useRef, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  Play,
  SkipForward,
  ChevronDown,
} from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { HERO_SLIDES } from '../../data/heroSlides';
import Button from '../common/Button';
import Tilt3D from '../common/Tilt3D';
import { EDITORIAL_EASE } from '../common/MotionPrimitives';

const REVEAL_SESSION_KEY = 'cuet_cc_intro_seen';

/**
 * Full-bleed Hero Banner with DUEDC Midnight Indigo / Royal Purple scrim,
 * logo-reveal video intro, editorial headline + CTAs, and a continuous
 * horizontal rounded-card image slider strip directly underneath the banner.
 */
export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'hero';
    try {
      if (sessionStorage.getItem(REVEAL_SESSION_KEY) === '1') return 'hero';
    } catch {
      // ignore storage errors
    }
    return 'intro';
  });

  const [videoFailed, setVideoFailed] = useState(false);

  const finishIntro = () => {
    try {
      sessionStorage.setItem(REVEAL_SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setPhase('hero');
  };

  const replayIntro = () => {
    setVideoFailed(false);
    setPhase('intro');
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
    }, 60);
  };

  useEffect(() => {
    if (phase !== 'intro') return;
    if (prefersReduced) {
      const t = setTimeout(finishIntro, 1100);
      return () => clearTimeout(t);
    }
    const maxWait = videoFailed ? 2600 : 10500;
    const timer = setTimeout(finishIntro, maxWait);
    return () => clearTimeout(timer);
  }, [phase, prefersReduced, videoFailed]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const scrollToNext = () => {
    const el = document.getElementById('impact-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-forest-deep text-white flex flex-col"
    >
      {/* Top Hero Banner with Full-Bleed Campus Hero Image */}
      <div className="relative min-h-[58svh] sm:min-h-[62svh] lg:min-h-[64svh] flex flex-col justify-center overflow-hidden">
        <motion.div
          style={prefersReduced ? undefined : { y: bgY }}
          className="absolute inset-0 -bottom-16 will-change-transform"
        >
          <img
            src={ASSETS.heroPoster}
            alt="CUET campus surrounded by misty green hills at golden hour"
            className="w-full h-full object-cover object-center"
          />
          {/* Layered DUEDC-matched Midnight Indigo / Royal Purple scrims */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(11,0,38,0.92) 0%, rgba(76,20,138,0.7) 52%, rgba(11,0,38,0.5) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 82% 20%, rgba(255,96,2,0.18) 0%, transparent 45%), linear-gradient(180deg, rgba(11,0,38,0.45) 0%, transparent 45%, rgba(11,0,38,0.92) 100%)',
            }}
          />
        </motion.div>

        <div className="editorial-grain absolute inset-0 pointer-events-none" />

        {/* Hero Copy */}
        <motion.div
          style={prefersReduced ? undefined : { y: textY, opacity: textOpacity }}
          className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-10 sm:pt-32 sm:pb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={phase === 'hero' ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-coral-light mb-4"
            >
              <span className="w-6 h-px bg-coral" aria-hidden="true" />
              <span>Chittagong University of Engineering &amp; Technology</span>
            </motion.div>

            <h1 className="font-serif font-normal text-[clamp(2.15rem,4.3vw,3.65rem)] leading-[1.06] tracking-[-0.025em] text-white">
              <span className="block overflow-hidden pb-0.5">
                <motion.span
                  className="block"
                  initial={{ y: '104%' }}
                  animate={phase === 'hero' ? { y: 0 } : { y: '104%' }}
                  transition={{ duration: 0.65, delay: 0.14, ease: EDITORIAL_EASE }}
                >
                  Where campus ambition
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block italic text-coral-light"
                  initial={{ y: '104%' }}
                  animate={phase === 'hero' ? { y: 0 } : { y: '104%' }}
                  transition={{ duration: 0.65, delay: 0.26, ease: EDITORIAL_EASE }}
                >
                  becomes real careers.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={phase === 'hero' ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, delay: 0.36, ease: EDITORIAL_EASE }}
              className="mt-4 max-w-xl text-sm sm:text-[15px] leading-[1.7] text-forest-light/95 font-light"
            >
              CUET Career Club bridges academic rigor and professional reality —
              equipping students through flagship events, hands-on skill labs,
              alumni mentorship, and industry access.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={phase === 'hero' ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.55, delay: 0.46, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <Button to="/about" variant="coral" size="md" icon={ArrowRight}>
                Explore Our Community
              </Button>
              <Button to="/contact#join" variant="outlineLight" size="md">
                Join Us
              </Button>
            </motion.div>
          </div>

          {/* Right compact controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={replayIntro}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-forest-deep/45 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.15em] text-white hover:bg-coral hover:text-white hover:border-coral transition-colors"
            >
              <Play className="w-2.5 h-2.5 fill-current" />
              <span>Replay Reveal</span>
            </button>
            <button
              type="button"
              onClick={scrollToNext}
              aria-label="Scroll to Impact section"
              className="w-9 h-9 rounded-full border border-white/25 bg-forest-deep/45 flex items-center justify-center text-white hover:border-coral hover:text-coral-light transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Horizontal Club Photo Slider Strip directly under the Hero Banner */}
      <div
        className="relative z-10 py-6 sm:py-8 overflow-hidden border-t border-white/10"
        style={{
          background:
            'linear-gradient(90deg, #0B0026 0%, #231942 42%, #4C148A 82%, #C4B5FD 100%)',
        }}
      >
        {/* Subtle edge fade matching the reference strip */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 z-20"
          style={{
            background: 'linear-gradient(to right, #0B0026 0%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-24 z-20"
          style={{
            background: 'linear-gradient(to left, rgba(221,214,254,0.85) 0%, transparent 100%)',
          }}
        />

        <div className="overflow-hidden">
          <div className="animate-marquee">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5"
                aria-hidden={dup === 1 ? 'true' : undefined}
              >
                {HERO_SLIDES.map((slide) => (
                  <Tilt3D
                    key={`${slide.id}-${dup}`}
                    maxTilt={10}
                    scale={1.04}
                    glareOpacity={0.22}
                    className="shrink-0 w-[250px] sm:w-[295px] lg:w-[330px] aspect-[16/10] rounded-2xl"
                  >
                    <figure className="group relative w-full h-full rounded-2xl overflow-hidden bg-forest-deep ring-1 ring-white/25 shadow-[0_18px_36px_rgba(11,0,38,0.42)]">
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      {/* Caption revealed cleanly on hover */}
                      <figcaption className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <span className="font-serif text-sm sm:text-[15px] text-white leading-tight">
                          {slide.label}
                        </span>
                        <span className="text-[11px] text-white/80 mt-0.5">
                          {slide.caption}
                        </span>
                      </figcaption>
                    </figure>
                  </Tilt3D>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cinematic Opening Reveal Overlay */}
      <AnimatePresence>
        {phase === 'intro' && (
          <motion.div
            key="cinematic-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[90] bg-forest-deep flex items-center justify-center overflow-hidden"
          >
            {!videoFailed && !prefersReduced && ASSETS.heroVideo ? (
              <video
                ref={videoRef}
                src={ASSETS.heroVideo}
                autoPlay
                muted
                playsInline
                onEnded={finishIntro}
                onError={() => setVideoFailed(true)}
                className="w-full h-full object-contain bg-[#060B12]"
              />
            ) : (
              <div className="relative flex flex-col items-center justify-center px-6 text-center">
                <motion.div
                  initial={{ scale: 0.86, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                  className="relative w-32 h-32 rounded-3xl bg-white p-2 shadow-2xl overflow-hidden"
                >
                  <img
                    src={ASSETS.clubLogo}
                    alt="CUET Career Club Logo"
                    className="w-full h-full object-contain"
                  />
                  <motion.div
                    initial={{ x: '-120%' }}
                    animate={{ x: '220%' }}
                    transition={{ duration: 1.1, delay: 0.3, ease: 'easeInOut' }}
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent skew-x-[-20deg] pointer-events-none"
                  />
                </motion.div>
                <p className="mt-5 font-serif text-2xl text-white">
                  CUET Career Club
                </p>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.26em] text-forest-light">
                  Let Your Dream Fly
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={finishIntro}
              className="absolute bottom-6 right-6 inline-flex items-center gap-2 rounded-full bg-forest-dark/80 border border-white/30 px-4 py-2 text-[10.5px] uppercase tracking-[0.14em] text-white hover:bg-coral hover:text-white hover:border-coral transition-colors"
            >
              <span>Skip Intro</span>
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
