import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Search, MapPin, CalendarClock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { JOBS } from '../../data/jobs';
import { formatEventDate } from '../../utils/helpers';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import JobDetails from '../jobs/JobDetails';
import { EDITORIAL_EASE } from '../common/MotionPrimitives';

/**
 * Clean Career Opportunities Board Rows linking to the full Job Portal.
 */
export default function JobPreview() {
  const navigate = useNavigate();
  const [quickSearch, setQuickSearch] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);

  const previewJobs = JOBS.slice(0, 4);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const q = quickSearch.trim();
    navigate(q ? `/job-portal?q=${encodeURIComponent(q)}` : '/job-portal');
  };

  return (
    <section className="relative bg-sand-light py-14 sm:py-16 lg:py-20 border-t border-sand">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="Career Opportunities"
            title="Your next role"
            highlight="starts here."
            description="Curated internships, graduate trainee tracks, full-time openings, and remote roles (Demo Listings)."
          />

          <form
            onSubmit={handleQuickSearch}
            className="flex items-center gap-2 bg-white border border-forest/15 rounded-full p-1.5 shadow-sm w-full lg:w-auto lg:min-w-[330px]"
          >
            <Search className="w-3.5 h-3.5 text-muted ml-3 shrink-0" />
            <input
              type="text"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder="Search role or skill..."
              aria-label="Search opportunities"
              className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-charcoal placeholder:text-muted/80 focus:outline-none py-1"
            />
            <button
              type="submit"
              className="rounded-full bg-forest-dark text-sand-bg px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.08em] hover:bg-coral hover:text-white transition-colors whitespace-nowrap"
            >
              Search
            </button>
          </form>
        </div>

        <div className="bg-white rounded-[1.5rem] border border-forest/10 divide-y divide-line/80 overflow-hidden shadow-[0_10px_30px_rgba(35,25,66,0.04)]">
          {previewJobs.map((job, idx) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: EDITORIAL_EASE,
              }}
              onClick={() => setSelectedJob(job)}
              className="group cursor-pointer px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-sand-light/65 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
                <span className="inline-flex w-fit px-2.5 py-0.5 rounded-full bg-sand text-forest-dark text-[9.5px] font-semibold uppercase tracking-[0.12em] shrink-0">
                  {job.type}
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif text-base sm:text-[1.04rem] text-forest-dark group-hover:text-forest transition-colors truncate">
                    {job.title}
                  </h3>
                  <p className="text-[11px] text-muted truncate">
                    {job.organization} · {job.category}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                <div className="hidden md:flex items-center gap-4 text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-forest" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <CalendarClock className="w-3 h-3 text-coral" />
                    {formatEventDate(job.deadline)}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full bg-forest-dark/6 group-hover:bg-coral text-white px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors">
                  <span>Apply</span>
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-end">
          <Button to="/job-portal" variant="ghost" icon={ArrowRight}>
            Explore Job Portal
          </Button>
        </div>
      </div>

      <JobDetails job={selectedJob} onClose={() => setSelectedJob(null)} />
    </section>
  );
}
