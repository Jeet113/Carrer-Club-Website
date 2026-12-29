import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import { getEventImage } from '../../config/assets';
import { cn } from '../../utils/helpers';
import ImagePlaceholder from '../common/ImagePlaceholder';
import Tilt3D from '../common/Tilt3D';
import { CARD_HOVER_SPRING, EDITORIAL_EASE } from '../common/MotionPrimitives';

const STATUS_STYLES = {
  'Registration Open': 'bg-forest text-sand-bg',
  'Limited Seats': 'bg-coral text-white font-semibold',
  'Coming Soon': 'bg-sand text-forest-dark border border-forest/20',
  Completed: 'bg-charcoal/80 text-sand-bg',
};

export default function EventCard({
  event,
  onSelect,
  featured = false,
  index = 0,
}) {
  const imageSrc = getEventImage(event.imageKey);

  if (featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4, transition: CARD_HOVER_SPRING }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        onClick={() => onSelect?.(event)}
        className="group cursor-pointer grid lg:grid-cols-12 bg-forest-dark text-sand-bg rounded-2xl overflow-hidden shadow-[0_18px_45px_rgba(35,25,66,0.12)] hover:shadow-[0_24px_55px_rgba(35,25,66,0.18)] transition-shadow duration-300"
      >
        <div className="lg:col-span-6 relative overflow-hidden min-h-[220px] sm:min-h-[270px]">
          <ImagePlaceholder
            src={imageSrc}
            alt={event.title}
            label={event.category}
            className="w-full h-full"
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-forest-dark/30" />
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[9.5px] font-semibold uppercase tracking-[0.16em] bg-coral text-white">
            Featured · {event.category}
          </span>
        </div>

        <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-forest-light mb-3">
              <span
                className={cn(
                  'px-2.5 py-0.5 rounded-full text-[9.5px] uppercase tracking-[0.14em]',
                  event.status === 'Registration Open'
                    ? 'bg-forest-light/20 text-sand-bg border border-forest-light/30'
                    : STATUS_STYLES[event.status] || 'bg-forest text-sand-bg'
                )}
              >
                {event.status}
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-coral-light">
                Demo Event
              </span>
            </div>

            <h3 className="font-serif text-xl sm:text-2xl lg:text-[1.65rem] leading-[1.18] text-sand-bg group-hover:text-coral-light transition-colors">
              {event.title}
            </h3>

            <p className="mt-2.5 text-xs sm:text-sm leading-[1.65] text-sand/80">
              {event.summary}
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-sand-bg/12 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5 text-xs text-sand/85">
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-coral shrink-0" />
                <span className="tabular-nums">{event.displayDate} · {event.time}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-coral shrink-0" />
                <span>{event.location}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect?.(event);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-sand-bg text-forest-dark font-semibold px-4 py-2 text-[10.5px] uppercase tracking-[0.08em] hover:bg-coral hover:text-white transition-colors"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24), ease: EDITORIAL_EASE }}
      className="h-full"
    >
      <Tilt3D maxTilt={7} scale={1.018} className="h-full rounded-2xl">
        <article
          onClick={() => onSelect?.(event)}
          className="group cursor-pointer h-full flex flex-col bg-white rounded-2xl overflow-hidden border border-forest/10 hover:border-forest/25 shadow-[0_8px_22px_rgba(35,25,66,0.06)] hover:shadow-[0_18px_36px_rgba(35,25,66,0.12)] transition-[box-shadow,border-color] duration-300"
        >
      <div className="relative aspect-[16/10] overflow-hidden">
        <ImagePlaceholder
          src={imageSrc}
          alt={event.title}
          label={event.category}
          className="w-full h-full"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span
          className={cn(
            'absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-[0.14em] backdrop-blur-sm',
            STATUS_STYLES[event.status] || 'bg-forest text-sand-bg'
          )}
        >
          {event.status}
        </span>
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-forest font-semibold mb-1.5">
            <span>{event.category}</span>
            <span className="text-muted font-normal tabular-nums">
              {event.displayDate}
            </span>
          </div>

          <h3 className="font-serif text-base sm:text-[1.08rem] leading-[1.26] text-forest-dark group-hover:text-forest transition-colors">
            {event.title}
          </h3>

          <p className="mt-2 text-xs text-charcoal/70 leading-[1.6] line-clamp-2">
            {event.summary}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-line/70 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-muted min-w-0 truncate">
            <MapPin className="w-3 h-3 text-coral shrink-0" />
            <span className="truncate">{event.location}</span>
          </span>
          <span className="inline-flex items-center gap-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-forest-dark group-hover:text-coral-dark transition-colors shrink-0">
            <span>Details</span>
            <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
        </article>
      </Tilt3D>
    </motion.div>
  );
}
