import { motion } from 'framer-motion';
import { MapPin, CalendarClock, ArrowUpRight, Briefcase } from 'lucide-react';
import { formatEventDate } from '../../utils/helpers';
import Tilt3D from '../common/Tilt3D';
import { CARD_HOVER_SPRING, EDITORIAL_EASE } from '../common/MotionPrimitives';

const TYPE_STYLES = {
  Internship: 'bg-coral/12 text-coral-dark border-coral/30',
  'Full-time': 'bg-forest/10 text-forest border-forest/20',
  'Graduate Trainee': 'bg-sand text-forest-dark border-line',
  Remote: 'bg-[#ECE8F8] text-forest-dark border-[#DDD6FE]',
};

export default function JobCard({ job, onSelect, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24), ease: EDITORIAL_EASE }}
      className="h-full"
    >
      <Tilt3D maxTilt={6} scale={1.015} className="h-full rounded-2xl">
        <article
          onClick={() => onSelect?.(job)}
          className="group cursor-pointer h-full bg-white rounded-2xl border border-forest/10 hover:border-forest/30 p-5 flex flex-col justify-between gap-4 shadow-[0_8px_20px_rgba(35,25,66,0.05)] hover:shadow-[0_16px_34px_rgba(35,25,66,0.12)] transition-[box-shadow,border-color] duration-300"
        >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[9.5px] font-semibold uppercase tracking-[0.12em] border ${
              TYPE_STYLES[job.type] || 'bg-sand-light text-forest-dark border-line'
            }`}
          >
            {job.type}
          </span>
          <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
            {job.category}
          </span>
        </div>

        <h3 className="font-serif text-lg sm:text-[1.15rem] leading-[1.24] text-forest-dark group-hover:text-forest transition-colors">
          {job.title}
        </h3>

        <p className="mt-1.5 text-xs font-medium text-charcoal/85 inline-flex items-center gap-1.5">
          <Briefcase className="w-3 h-3 text-coral shrink-0" />
          <span>{job.organization}</span>
        </p>

        <p className="mt-2 text-xs text-charcoal/70 leading-[1.6] line-clamp-2">
          {job.summary}
        </p>
      </div>

      <div className="pt-3.5 border-t border-line/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3 text-forest shrink-0" />
            <span>
              {job.location}
              {job.workMode && job.workMode !== job.location
                ? ` · ${job.workMode}`
                : ''}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <CalendarClock className="w-3 h-3 text-coral shrink-0" />
            <span>Due {formatEventDate(job.deadline)}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.(job);
          }}
          className="inline-flex items-center gap-1 rounded-full bg-forest-dark text-sand-bg px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] group-hover:bg-coral group-hover:text-white transition-colors shrink-0"
        >
          <span>Apply</span>
          <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>
        </article>
      </Tilt3D>
    </motion.div>
  );
}
