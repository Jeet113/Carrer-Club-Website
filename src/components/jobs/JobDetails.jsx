import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { formatEventDate } from '../../utils/helpers';

export default function JobDetails({ job, onClose }) {
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    setApplied(false);
  }, [job?.id]);

  useEffect(() => {
    if (!job) return;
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
  }, [job, onClose]);

  return (
    <AnimatePresence>
      {job && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="job-detail-title"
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
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-sand-bg rounded-[2rem] shadow-2xl border border-sand p-6 sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close job details"
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-forest/15 flex items-center justify-center text-forest-dark hover:bg-forest hover:text-sand-bg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-coral/25 text-forest-dark text-[10px] font-semibold uppercase tracking-[0.14em]">
                  {job.type}
                </span>
                <span className="px-3 py-1 rounded-full bg-forest/10 text-forest-dark text-[10px] font-medium uppercase tracking-[0.14em]">
                  {job.category}
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
                  Demo Listing
                </span>
              </div>

              <h2
                id="job-detail-title"
                className="font-serif text-2xl sm:text-3xl text-forest-dark leading-tight"
              >
                {job.title}
              </h2>
              <p className="mt-2 text-sm font-semibold text-forest inline-flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-coral" />
                <span>{job.organization}</span>
              </p>
            </div>

            <div className="mt-6 grid sm:grid-cols-3 gap-4 py-5 border-y border-line text-sm">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                  Location
                </p>
                <p className="font-medium text-forest-dark inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-forest" />
                  {job.location} ({job.workMode})
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                  Deadline
                </p>
                <p className="font-medium text-forest-dark inline-flex items-center gap-1.5 tabular-nums">
                  <CalendarClock className="w-3.5 h-3.5 text-coral" />
                  {formatEventDate(job.deadline)}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                  Compensation
                </p>
                <p className="font-medium text-forest-dark">
                  {job.stipendOrSalary}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-6 text-sm leading-[1.7] text-charcoal/85">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-2">
                  Role Overview
                </h3>
                <p>{job.summary}</p>
                <p className="mt-2 text-xs text-muted">
                  Eligibility: {job.experience}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-2.5">
                  Responsibilities
                </h3>
                <ul className="space-y-2">
                  {job.responsibilities?.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-coral shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-2.5">
                  Preferred Requirements
                </h3>
                <ul className="space-y-2">
                  {job.requirements?.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-forest shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-muted">
                External application link placeholder (Phase 1 demo).
              </p>
              {applied ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-forest/10 text-forest px-5 py-2.5 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Application Preview Opened</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setApplied(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-coral text-white font-semibold px-6 py-3 text-xs uppercase tracking-[0.1em] hover:bg-amber transition-colors"
                >
                  <span>Proceed to Apply (Demo)</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
