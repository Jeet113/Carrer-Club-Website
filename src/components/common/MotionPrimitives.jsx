import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { cn } from '../../utils/helpers';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export const CARD_HOVER_SPRING = {
  type: 'spring',
  stiffness: 380,
  damping: 30,
  mass: 0.7,
};

/**
 * Scroll-linked pure GPU translateY parallax for media frames.
 * Avoids continuous image scaling and spring lag for crisp 60/120fps scrolling.
 */
export function ParallaxFrame({
  children,
  className = '',
  innerClassName = '',
  offset = 22,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className={cn(
          'w-full h-[112%] -mt-[6%] will-change-transform',
          innerClassName
        )}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-scrubbed GPU drift for subtle editorial background typography.
 */
export function ScrollDrift({
  children,
  className = '',
  xRange = [32, -32],
  yRange = [0, 0],
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], xRange);
  const y = useTransform(scrollYProgress, [0, 1], yRange);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={prefersReduced ? undefined : { x, y }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Editorial mask slide-up reveal when entering viewport.
 */
export function RevealMask({
  children,
  delay = 0,
  duration = 0.55,
  className = '',
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={cn('overflow-hidden', className)}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Animated horizontal hairline rule that draws from left to right on scroll.
 */
export function DrawRule({ className = 'bg-coral', delay = 0.08 }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={cn('block h-px', className)}
    />
  );
}
