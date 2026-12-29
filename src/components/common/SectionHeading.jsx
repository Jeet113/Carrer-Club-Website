import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';
import { EDITORIAL_EASE } from './MotionPrimitives';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  theme = 'light',
  className = '',
  as: Tag = 'h2',
}) {
  const isDark = theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      className={cn(
        align === 'center' && 'text-center mx-auto max-w-2xl',
        align === 'left' && 'max-w-2xl',
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] mb-3',
            isDark ? 'text-forest-light' : 'text-forest',
            align === 'center' && 'justify-center'
          )}
        >
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
            style={{ transformOrigin: 'left center' }}
            className="w-6 h-px bg-coral block"
            aria-hidden="true"
          />
          <motion.span
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EDITORIAL_EASE }}
          >
            {eyebrow}
          </motion.span>
        </div>
      )}

      <div className="overflow-hidden pb-0.5">
        <motion.div
          initial={{ y: '60%', opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.72, delay: 0.12, ease: EDITORIAL_EASE }}
        >
          <Tag
            className={cn(
              'font-serif text-2xl sm:text-3xl lg:text-[2.15rem] font-normal leading-[1.12] tracking-[-0.015em]',
              isDark ? 'text-sand-bg' : 'text-forest-dark'
            )}
          >
            {title}
            {highlight && (
              <>
                {' '}
                <span className={cn('italic', isDark ? 'text-coral-light' : 'text-coral-dark')}>
                  {highlight}
                </span>
              </>
            )}
          </Tag>
        </motion.div>
      </div>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.22, ease: EDITORIAL_EASE }}
          className={cn(
            'mt-3 text-sm sm:text-[0.9375rem] leading-[1.65] max-w-xl',
            align === 'center' && 'mx-auto',
            isDark ? 'text-sand/80' : 'text-charcoal/75'
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
