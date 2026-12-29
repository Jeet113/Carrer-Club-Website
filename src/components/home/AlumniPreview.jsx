import { motion } from 'framer-motion';
import { ArrowRight, Linkedin, MapPin } from 'lucide-react';
import { ALUMNI } from '../../data/alumni';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import { EDITORIAL_EASE } from '../common/MotionPrimitives';

/**
 * Editorial Hairline Alumni Journeys section (open rows, no boxed card clutter).
 */
export default function AlumniPreview() {
  const featuredAlumni = ALUMNI.slice(0, 4);

  return (
    <section className="relative bg-sand-bg py-14 sm:py-16 lg:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
          <SectionHeading
            eyebrow="Alumni Network"
            title="Different journeys."
            highlight="One shared beginning."
            description="Stories and trajectories of graduates building careers worldwide. Clearly labeled Phase 1 demo profiles."
          />
          <Button
            to="/alumni"
            variant="primary"
            size="sm"
            icon={ArrowRight}
            className="w-fit shrink-0"
          >
            Explore Alumni
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-x-10 border-t border-forest/15">
          {featuredAlumni.map((profile, idx) => (
            <motion.article
              key={profile.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: EDITORIAL_EASE,
              }}
              className="group py-5 border-b border-forest/15 flex items-center justify-between gap-5"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="font-serif italic text-3xl sm:text-4xl text-forest/22 group-hover:text-coral-dark transition-colors tabular-nums shrink-0 w-14">
                  {profile.batch}
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif text-base sm:text-lg text-forest-dark leading-snug truncate">
                    {profile.name}
                  </h3>
                  <p className="text-xs font-medium text-forest truncate">
                    {profile.designation} · {profile.organization}
                  </p>
                  <p className="mt-1 text-[11px] text-muted inline-flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-coral shrink-0" />
                    <span>{profile.location}</span>
                    <span className="opacity-50">·</span>
                    <span>Demo</span>
                  </p>
                </div>
              </div>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${profile.name} on LinkedIn`}
                className="w-8 h-8 rounded-full border border-forest/20 flex items-center justify-center text-forest-dark hover:bg-forest-dark hover:text-sand-bg transition-colors shrink-0"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
