import { useState } from 'react';
import {
  motion,
  useScroll,
  AnimatePresence,
  useMotionValueEvent,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/**
 * Zero-rerender GPU scroll progress bar + floating back-to-top button.
 * Uses direct scrollYProgress binding (no laggy spring fighting wheel events
 * and no per-frame React state updates).
 */
export default function ScrollProgress() {
  const { scrollYProgress, scrollY } = useScroll();
  const [showTop, setShowTop] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > 420;
    setShowTop((prev) => (prev === shouldShow ? prev : shouldShow));
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top thin scroll-progress hairline (coral-to-orange gradient) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 inset-x-0 h-[2.5px] cta-coral-gradient z-[95] pointer-events-none will-change-transform"
      />

      {/* Floating circular back-to-top control */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-5 z-[60] w-10 h-10 rounded-full bg-forest-dark text-sand-bg shadow-[0_8px_22px_rgba(11,0,38,0.28)] flex items-center justify-center hover:bg-forest transition-colors"
          >
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              viewBox="0 0 40 40"
              aria-hidden="true"
            >
              <circle
                cx="20"
                cy="20"
                r="18"
                fill="none"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="2"
              />
              <motion.circle
                cx="20"
                cy="20"
                r="18"
                fill="none"
                stroke="#FF6002"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
            <ArrowUp className="w-4 h-4 relative" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
