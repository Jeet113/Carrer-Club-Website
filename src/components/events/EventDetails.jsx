import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Calendar,
  MapPin,
  Clock,
  Ticket,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { getEventImage } from '../../config/assets';
import ImagePlaceholder from '../common/ImagePlaceholder';

export default function EventDetails({ event, onClose }) {
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    setRegistered(false);
  }, [event?.id]);

  useEffect(() => {
    if (!event) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [event, onClose]);

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-detail-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-forest-deep/75 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-sand-bg rounded-[2rem] shadow-2xl border border-sand"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close event details"
              className="sticky float-right top-4 right-4 z-10 mt-4 mr-4 w-10 h-10 rounded-full bg-forest-dark/85 text-sand-bg flex items-center justify-center hover:bg-coral hover:text-white transition-colors backdrop-blur-sm"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cover */}
            <div className="relative h-56 sm:h-72 -mt-14 overflow-hidden rounded-t-[2rem]">
              <ImagePlaceholder
                src={getEventImage(event.imageKey)}
                alt={event.title}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/80 via-forest-dark/25 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-sand-bg">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-coral text-white text-[10px] font-semibold uppercase tracking-[0.16em]">
                    {event.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-sand-bg/20 backdrop-blur-sm text-sand-bg text-[10px] uppercase tracking-[0.14em]">
                    {event.status}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-sand/80">
                    Demo Content
                  </span>
                </div>
                <h2
                  id="event-detail-title"
                  className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-[1.12]"
                >
                  {event.title}
                </h2>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Quick metadata strip */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-6 border-b border-line">
                <div className="flex items-start gap-2.5 text-sm">
                  <Calendar className="w-4 h-4 text-coral shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                      Date
                    </p>
                    <p className="font-medium text-forest-dark tabular-nums">
                      {event.displayDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-sm">
                  <Clock className="w-4 h-4 text-coral shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                      Time
                    </p>
                    <p className="font-medium text-forest-dark">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-sm">
                  <MapPin className="w-4 h-4 text-coral shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                      Venue
                    </p>
                    <p className="font-medium text-forest-dark">
                      {event.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-sm">
                  <Ticket className="w-4 h-4 text-coral shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                      Entry
                    </p>
                    <p className="font-medium text-forest-dark">{event.fee}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
                  Overview
                </h3>
                <p className="text-[15px] leading-[1.75] text-charcoal/85">
                  {event.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-sand-light rounded-2xl p-5 border border-sand">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3.5">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2.5 text-sm text-charcoal/85">
                    {event.highlights?.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-coral shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-line/70">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3.5">
                    Indicative Schedule
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {event.agenda?.map((slot) => (
                      <li
                        key={slot.time}
                        className="flex items-start gap-3 pb-2 border-b border-line/50 last:border-b-0 last:pb-0"
                      >
                        <span className="text-xs font-semibold text-forest tabular-nums shrink-0 w-16 pt-0.5">
                          {slot.time}
                        </span>
                        <span className="text-charcoal/85">{slot.item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action bar */}
              <div className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-muted">
                  Phase 1 demo preview — online registration integrates with backend in Phase 3.
                </p>
                {event.timeline === 'upcoming' ? (
                  registered ? (
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-forest bg-forest/10 px-5 py-2.5 rounded-full">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Demo RSVP Recorded</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRegistered(true)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-forest text-sand-bg px-6 py-3 text-xs uppercase tracking-[0.1em] font-semibold hover:bg-forest-dark transition-colors"
                    >
                      <span>Reserve Seat (Demo)</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-forest/25 px-6 py-2.5 text-xs uppercase tracking-[0.1em] font-medium text-forest-dark hover:bg-forest hover:text-sand-bg transition-colors"
                  >
                    Close Archive
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
