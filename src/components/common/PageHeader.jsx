import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumb,
  children,
}) {
  return (
    <section className="relative surface-dark-green text-sand-bg pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 overflow-hidden">
      {/* Subtle architectural background lines */}
      <div className="absolute inset-0 editorial-grain pointer-events-none" />
      <div
        className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-forest/55 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 inset-x-0 h-px bg-sand-bg/12"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {breadcrumb && (
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-forest-light/85 mb-6"
            >
              <Link to="/" className="hover:text-sand-bg transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-sand-bg">{breadcrumb}</span>
            </nav>
          )}

          {eyebrow && (
            <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-coral-light mb-4">
              <span className="w-7 h-px bg-coral" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
          )}

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] tracking-[-0.02em] max-w-4xl">
            {title}
            {highlight && (
              <>
                {' '}
                <span className="italic text-coral-light">{highlight}</span>
              </>
            )}
          </h1>

          {description && (
            <p className="mt-6 text-base sm:text-lg text-sand/80 leading-[1.7] max-w-2xl">
              {description}
            </p>
          )}

          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
