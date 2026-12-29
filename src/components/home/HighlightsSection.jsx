import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Expand, X } from 'lucide-react';
import { RECENT_HIGHLIGHTS } from '../../data/highlights';
import { getEventImage } from '../../config/assets';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import ImagePlaceholder from '../common/ImagePlaceholder';
import Tilt3D from '../common/Tilt3D';
import { EDITORIAL_EASE } from '../common/MotionPrimitives';

/**
 * Asymmetric Editorial Photo Storytelling Mosaic for past events & highlights.
 */
export default function HighlightsSection() {
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    if (!activePhoto) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activePhoto]);

  const [first, second, third, fourth] = RECENT_HIGHLIGHTS;

  const renderTile = (item, className, aspectClass, idx = 0) => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: idx * 0.06, ease: EDITORIAL_EASE }}
      className={className}
    >
      <Tilt3D maxTilt={7} scale={1.018} glareOpacity={0.2} className="w-full h-full rounded-2xl">
        <button
          type="button"
          onClick={() => setActivePhoto(item)}
          className="group relative w-full h-full overflow-hidden rounded-2xl text-left focus:outline-none block shadow-[0_14px_34px_rgba(11,0,38,0.34)]"
        >
          <div className={`w-full h-full ${aspectClass}`}>
            <ImagePlaceholder
              src={getEventImage(item.imageKey)}
              alt={item.title}
              className="w-full h-full"
              imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/88 via-forest-deep/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

          <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-forest-dark/70 text-sand-bg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Expand className="w-3.5 h-3.5" />
          </span>

          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
            <span className="inline-block text-[9.5px] font-semibold uppercase tracking-[0.18em] text-coral-light mb-1">
              {item.edition}
            </span>
            <h3 className="font-serif text-lg sm:text-xl text-sand-bg leading-snug">
              {item.title}
            </h3>
            <p className="mt-1 text-xs text-sand/75 line-clamp-2 hidden sm:block">
              {item.caption}
            </p>
          </div>
        </button>
      </Tilt3D>
    </motion.div>
  );

  return (
    <section className="relative surface-dark-green text-sand-bg py-14 sm:py-16 lg:py-20 overflow-hidden">
      <div className="editorial-grain absolute inset-0 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
          <SectionHeading
            theme="dark"
            eyebrow="Recent Highlights"
            title="Moments from our"
            highlight="community."
            description="A visual glimpse into summits, workshops, fairs, and mentorship evenings. Temporary demo photography shown until official club albums are uploaded."
          />
          <Button
            to="/events?timeline=past"
            variant="outlineLight"
            size="sm"
            icon={ArrowRight}
            className="w-fit shrink-0"
          >
            Past Archive
          </Button>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-5">
          {first &&
            renderTile(
              first,
              'md:col-span-7 md:row-span-2',
              'min-h-[260px] md:min-h-[420px]',
              0
            )}
          {second &&
            renderTile(
              second,
              'md:col-span-5',
              'min-h-[200px] md:h-[200px]',
              1
            )}
          {third &&
            renderTile(
              third,
              'md:col-span-5',
              'min-h-[200px] md:h-[200px]',
              2
            )}
          {fourth &&
            renderTile(
              fourth,
              'md:col-span-12',
              'min-h-[200px] md:h-[230px]',
              3
            )}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-6"
          >
            <div
              className="absolute inset-0 bg-forest-deep/85 backdrop-blur-sm"
              onClick={() => setActivePhoto(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="relative w-full max-w-3xl bg-forest-dark border border-sand-bg/15 rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close highlight preview"
                className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-forest-dark/80 text-sand-bg flex items-center justify-center hover:bg-coral hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="aspect-[16/9] overflow-hidden">
                <ImagePlaceholder
                  src={getEventImage(activePhoto.imageKey)}
                  alt={activePhoto.title}
                  className="w-full h-full"
                />
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-coral-light mb-1">
                  {activePhoto.category} · {activePhoto.edition}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl text-sand-bg">
                  {activePhoto.title}
                </h3>
                <p className="mt-2 text-sm text-sand/80 leading-relaxed">
                  {activePhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
