import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  COMMITTEE_GROUPS,
  COMMITTEE_MEMBERS,
  COMMITTEE_SESSIONS,
} from '../data/committee';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { cn } from '../utils/helpers';
import PageHeader from '../components/common/PageHeader';
import MemberCard from '../components/committee/MemberCard';

export default function ExecutiveCommittee() {
  useDocumentTitle('Executive Committee');
  const [selectedSession, setSelectedSession] = useState(COMMITTEE_SESSIONS[0]);

  const sessionMembers = useMemo(
    () => COMMITTEE_MEMBERS.filter((m) => m.session === selectedSession),
    [selectedSession]
  );

  return (
    <>
      <PageHeader
        breadcrumb="Executive Committee"
        eyebrow="Leadership Directory"
        title="The people behind"
        highlight="every initiative."
        description="Student leaders steering strategy, operations, corporate relations, and member development. Every profile below is clearly labeled demo data awaiting Phase 2 uploads."
      >
        {/* Session Selector */}
        <div className="inline-flex flex-wrap items-center gap-2 bg-forest/65 border border-sand-bg/15 rounded-full p-1.5">
          <span className="text-[10px] uppercase tracking-[0.18em] text-forest-light pl-3 pr-1">
            Session:
          </span>
          {COMMITTEE_SESSIONS.map((session) => (
            <button
              key={session}
              type="button"
              onClick={() => setSelectedSession(session)}
              className={cn(
                'px-4 py-2 rounded-full text-xs font-medium transition-all',
                selectedSession === session
                  ? 'bg-coral text-white font-semibold shadow-sm'
                  : 'text-sand/85 hover:text-sand-bg'
              )}
            >
              {session}
            </button>
          ))}
        </div>
      </PageHeader>

      <section className="py-16 sm:py-24 bg-sand-bg min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSession}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="space-y-16"
            >
              {COMMITTEE_GROUPS.map((group) => {
                const members = sessionMembers.filter((m) => m.group === group.id);
                if (members.length === 0) return null;

                const isTopGroup = group.id === 'leadership' || group.id === 'secretariat';

                return (
                  <div key={group.id}>
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 mb-8 border-b border-line">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.2em] text-coral-dark font-semibold">
                          {selectedSession}
                        </span>
                        <h2 className="font-serif text-2xl sm:text-3xl text-forest-dark mt-1">
                          {group.title}
                        </h2>
                      </div>
                      <span className="text-xs text-muted tabular-nums">
                        {members.length}{' '}
                        {members.length === 1 ? 'member' : 'members'}
                      </span>
                    </div>

                    <div
                      className={cn(
                        'grid gap-6 lg:gap-7',
                        members.length === 1
                          ? 'sm:grid-cols-2 lg:grid-cols-3'
                          : isTopGroup && members.length <= 3
                          ? 'sm:grid-cols-2 lg:grid-cols-3'
                          : 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                      )}
                    >
                      {members.map((member, idx) => (
                        <MemberCard
                          key={member.id}
                          member={member}
                          prominent={isTopGroup}
                          index={idx}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
