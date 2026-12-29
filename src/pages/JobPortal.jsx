import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  EMPLOYMENT_TYPES,
  JOB_CATEGORIES,
  JOB_LOCATIONS,
  JOBS,
} from '../data/jobs';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHeader from '../components/common/PageHeader';
import JobFilters from '../components/jobs/JobFilters';
import JobCard from '../components/jobs/JobCard';
import JobDetails from '../components/jobs/JobDetails';

export default function JobPortal() {
  useDocumentTitle('Job Portal');
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeType, setActiveType] = useState('All');
  const [activeLocation, setActiveLocation] = useState('All');
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JOBS.filter((job) => {
      if (activeCategory !== 'All' && job.category !== activeCategory) return false;
      if (activeType !== 'All' && job.type !== activeType) return false;
      if (
        activeLocation !== 'All' &&
        job.location !== activeLocation &&
        job.workMode !== activeLocation
      ) {
        return false;
      }
      if (
        q &&
        !`${job.title} ${job.organization} ${job.category} ${job.type} ${job.summary} ${job.location}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [searchQuery, activeCategory, activeType, activeLocation]);

  const hasActiveFilters =
    Boolean(searchQuery) ||
    activeCategory !== 'All' ||
    activeType !== 'All' ||
    activeLocation !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setActiveType('All');
    setActiveLocation('All');
  };

  return (
    <>
      <PageHeader
        breadcrumb="Job Portal"
        eyebrow="Career Opportunities"
        title="Your next opportunity"
        highlight="starts here."
        description="Browse curated internships, graduate trainee programs, full-time roles, and remote positions shared for CUET students and alumni. Phase 1 demo listings shown below."
      />

      <section className="py-14 sm:py-20 bg-sand-bg min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <JobFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            categories={JOB_CATEGORIES}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            types={EMPLOYMENT_TYPES}
            activeType={activeType}
            onTypeChange={setActiveType}
            locations={JOB_LOCATIONS}
            activeLocation={activeLocation}
            onLocationChange={setActiveLocation}
            onReset={resetFilters}
            hasActiveFilters={hasActiveFilters}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
            <span>
              Showing <strong className="text-forest-dark tabular-nums">{filtered.length}</strong>{' '}
              open demo {filtered.length === 1 ? 'role' : 'roles'}
            </span>
            <span className="uppercase tracking-[0.14em]">
              External links placeholder · Phase 1
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-forest/25 bg-sand-light p-14 text-center">
              <p className="font-serif text-2xl text-forest-dark">
                No opportunities match your search.
              </p>
              <p className="mt-2 text-sm text-charcoal/70">
                Adjust the category, employment type, or location filters to see more listings.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-full bg-forest text-sand-bg px-6 py-2.5 text-xs uppercase tracking-[0.1em] font-semibold hover:bg-forest-dark transition-colors"
              >
                View All Opportunities
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((job, idx) => (
                <JobCard
                  key={job.id}
                  job={job}
                  index={idx}
                  onSelect={setSelectedJob}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <JobDetails job={selectedJob} onClose={() => setSelectedJob(null)} />
    </>
  );
}
