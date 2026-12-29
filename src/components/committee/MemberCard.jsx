import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { cn } from '../../utils/helpers';
import ImagePlaceholder from '../common/ImagePlaceholder';
import Tilt3D from '../common/Tilt3D';
import { CARD_HOVER_SPRING, EDITORIAL_EASE } from '../common/MotionPrimitives';

export default function MemberCard({ member, prominent = false, index = 0 }) {
  const imageSrc = ASSETS.committeeImages[member.id] || null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24), ease: EDITORIAL_EASE }}
      className="h-full"
    >
      <Tilt3D maxTilt={8} scale={1.02} className="h-full rounded-2xl">
        <article
          className={cn(
            'group h-full rounded-2xl overflow-hidden border transition-[box-shadow,border-color,background-color] duration-300 flex flex-col',
        prominent
          ? 'bg-white border-forest/15 shadow-[0_10px_28px_rgba(35,25,66,0.05)] hover:shadow-[0_16px_38px_rgba(35,25,66,0.09)]'
          : 'bg-sand-light border-sand hover:bg-white hover:border-forest/20'
      )}
    >
      <div className="relative aspect-[4/3.4] overflow-hidden">
        <ImagePlaceholder
          src={imageSrc}
          name={member.name}
          alt={member.name}
          tone={member.avatarTone}
          variant="portrait"
          label="Demo Portrait"
          className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 [&>span:first-of-type]:text-3xl"
        />
        {prominent && (
          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-sand-bg/90 backdrop-blur-sm text-forest-dark text-[9px] font-semibold uppercase tracking-[0.14em]">
            {member.batch}
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-coral-dark">
            {member.designation}
          </p>
          <h3 className="mt-1 font-serif text-base sm:text-[1.06rem] text-forest-dark leading-snug">
            {member.name}
          </h3>
          <p className="mt-0.5 text-[11px] text-muted">
            {member.department} · {member.batch}
          </p>
          {member.bio && (
            <p className="mt-2 text-xs text-charcoal/75 leading-[1.55] line-clamp-2">
              {member.bio}
            </p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-line/70 flex items-center justify-between">
          <span className="text-[9.5px] uppercase tracking-[0.14em] text-muted">
            Demo Profile
          </span>
          <div className="flex items-center gap-1.5">
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                aria-label={`Email ${member.name}`}
                className="w-7 h-7 rounded-full border border-forest/15 flex items-center justify-center text-forest-dark hover:bg-forest hover:text-sand-bg hover:border-forest transition-colors"
              >
                <Mail className="w-3 h-3" />
              </a>
            )}
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${member.name} on LinkedIn`}
                className="w-7 h-7 rounded-full border border-forest/15 flex items-center justify-center text-forest-dark hover:bg-forest hover:text-sand-bg hover:border-forest transition-colors"
              >
                <Linkedin className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
        </article>
      </Tilt3D>
    </motion.div>
  );
}
