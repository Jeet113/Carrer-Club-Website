import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { cn } from '../../utils/helpers';

/**
 * Zero-rerender 3D perspective tilt wrapper with cursor-tracking specular sheen.
 * Automatically disables heavy tilt on touch devices and prefers-reduced-motion.
 */
export default function Tilt3D({
  children,
  className = '',
  maxTilt = 8,
  scale = 1.02,
  glare = true,
  glareOpacity = 0.14,
  perspective = 1000,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const isHovered = useMotionValue(0);

  const springCfg = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springCfg);
  const smoothY = useSpring(mouseY, springCfg);
  const smoothHover = useSpring(isHovered, { stiffness: 220, damping: 26 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const activeScale = useTransform(smoothHover, [0, 1], [1, scale]);

  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareAlpha = useTransform(smoothHover, [0, 1], [0, glareOpacity]);

  const handleMove = (e) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleEnter = (e) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    isHovered.set(1);
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    isHovered.set(0);
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      style={{ perspective }}
      className={cn('relative', className)}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale: activeScale,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full will-change-transform rounded-[inherit]"
      >
        {children}

        {glare && (
          <motion.div
            aria-hidden="true"
            style={{
              opacity: glareAlpha,
              background: useTransform(
                [glareX, glareY],
                ([gx, gy]) =>
                  `radial-gradient(circle 220px at ${gx} ${gy}, rgba(255,255,255,0.9), rgba(255,255,255,0) 72%)`
              ),
            }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] z-30 mix-blend-soft-light"
          />
        )}
      </motion.div>
    </div>
  );
}
