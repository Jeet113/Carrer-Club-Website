import { motion } from 'framer-motion';
import { Linkedin, MapPin, Building2 } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import ImagePlaceholder from '../common/ImagePlaceholder';
import Tilt3D from '../common/Tilt3D';
import { CARD_HOVER_SPRING, EDITORIAL_EASE } from '../common/MotionPrimitives';

export default function AlumniCard({ profile, index = 0 }) {
  const imageSrc = ASSETS.alumniImages[profile.id] || null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24), ease: EDITORIAL_EASE }}
      className="h-full"
    >
      <Tilt3D maxTilt={7} scale={1.018} className="h-full rounded-2xl">
        <article className="group h-full bg-white rounded-2xl border border-forest/10 overflow-hidden hover:border-forest/25 shadow-[0_8px_20px_rgba(35,25,66,0.06)] hover:shadow-[0_16px_34px_rgba(35,25,66,0.12)] transition-[box-shadow,border-color] duration-300 flex flex-col">
      <div className="p-4 pb-3.5 flex items-start gap-3">
        <ImagePlaceholder
          src={imageSrc}
          name={profile.name}
          alt={profile.name}
          tone={profile.avatarTone}
          variant="portrait"
          label=""
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl shrink-0 [&>span:first-of-type]:text-lg [&>span:last-of-type]:hidden"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-block px-2 py-0.5 rounded-full bg-sand text-forest-dark text-[9px] font-semibold uppercase tracking-[0.12em]">
              Batch {profile.batch}
            </span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`${profile.name} on LinkedIn`}
              className="w-7 h-7 rounded-full border border-forest/15 flex items-center justify-center text-forest-dark hover:bg-forest hover:text-sand-bg hover:border-forest transition-colors shrink-0"
            >
              <Linkedin className="w-3 h-3" />
            </a>
          </div>
          <h3 className="mt-1.5 font-serif text-base text-forest-dark leading-snug">
            {profile.name}
          </h3>
          <p className="text-[11px] text-muted truncate">{profile.department}</p>
        </div>
      </div>

      <div className="px-4 pb-4 pt-3 border-t border-line/60 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-forest-dark">
            {profile.designation}
          </p>
          <p className="text-xs text-charcoal/80 inline-flex items-center gap-1.5">
            <Building2 className="w-3 h-3 text-coral shrink-0" />
            <span>{profile.organization}</span>
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 text-forest shrink-0" />
            <span className="truncate">{profile.location}</span>
          </span>
          <span className="text-[9px] uppercase tracking-[0.12em] shrink-0">
            Demo
          </span>
        </div>
      </div>
        </article>
      </Tilt3D>
    </motion.div>
  );
}
