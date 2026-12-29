import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALUMNI, ALUMNI_BATCHES, ALUMNI_DEPARTMENTS } from '../data/alumni';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHeader from '../components/common/PageHeader';
import AlumniCard from '../components/alumni/AlumniCard';

export default function Alumni() {
  useDocumentTitle('Alumni Network');
  const [searchQuery, setSearchQuery] = useState('');
  const [batch, setBatch] = useState('All');
  const [department, setDepartment] = useState('All');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALUMNI.filter((a) => {
      if (batch !== 'All' && a.batch !== batch) return false;
      if (department !== 'All' && a.department !== department) return false;
      if (
        q &&
        !`${a.name} ${a.organization} ${a.designation} ${a.location} ${a.department}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [searchQuery, batch, department]);

  const hasFilters = Boolean(searchQuery) || batch !== 'All' || department !== 'All';

  const reset = () => {
    setSearchQuery('');
    setBatch('All');
    setDepartment('All');
  };

  return (
    <>
      <PageHeader
        breadcrumb="Alumni"
        eyebrow="Global Alumni Network"
        title="Different journeys."
        highlight="One shared beginning."
        description="Connect with graduates building careers across engineering, technology, consulting, research, and design. All entries are clearly marked Phase 1 demo records."
      />

      <section className="py-14 sm:py-20 bg-sand-bg min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          {/* Filter bar */}
          <div className="bg-white rounded-[1.75rem] border border-forest/10 p-5 sm:p-6 shadow-[0_8px_28px_rgba(35,25,66,0.04)] grid md:grid-cols-12 gap-4">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, role, organization, or city..."
                aria-label="Search alumni"
                className="w-full rounded-full bg-sand-bg border border-forest/15 pl-11 pr-9 py-3 text-sm text-charcoal placeholder:text-muted/80 focus:border-forest focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear alumni search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-charcoal"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-3">
              <label htmlFor="alumni-batch" className="sr-only">
                Graduation Batch
              </label>
              <select
                id="alumni-batch"
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
                className="w-full rounded-full bg-sand-bg border border-forest/15 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
              >
                {ALUMNI_BATCHES.map((b) => (
                  <option key={b} value={b}>
                    {b === 'All' ? 'All Batches' : `Batch ${b}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label htmlFor="alumni-dept" className="sr-only">
                Department
              </label>
              <select
                id="alumni-dept"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full rounded-full bg-sand-bg border border-forest/15 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
              >
                {ALUMNI_DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d === 'All' ? 'All Departments' : d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Count + reset */}
          <div className="flex items-center justify-between text-xs text-muted">
            <span>
              Showing <strong className="text-forest-dark tabular-nums">{filtered.length}</strong>{' '}
              demo alumni {filtered.length === 1 ? 'profile' : 'profiles'}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={reset}
                className="font-semibold uppercase tracking-[0.12em] text-coral-dark hover:text-forest-dark"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-forest/25 bg-sand-light p-14 text-center">
              <p className="font-serif text-2xl text-forest-dark">
                No alumni profiles match those filters.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 rounded-full bg-forest text-sand-bg px-6 py-2.5 text-xs uppercase tracking-[0.1em] font-semibold hover:bg-forest-dark transition-colors"
              >
                Show All Alumni
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((profile, idx) => (
                <AlumniCard key={profile.id} profile={profile} index={idx} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
