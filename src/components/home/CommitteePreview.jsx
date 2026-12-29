import { motion } from 'framer-motion';
import { ArrowRight, Linkedin } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { COMMITTEE_MEMBERS } from '../../data/committee';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import ImagePlaceholder from '../common/ImagePlaceholder';
import Tilt3D from '../common/Tilt3D';
import { EDITORIAL_EASE } from '../common/MotionPrimitives';

/**
 * Forest Green Spotlight + Stacked Leadership Roster format.
 */
export default function CommitteePreview() {
  const members = COMMITTEE_MEMBERS.filter(
    (m) => m.session === '2026–2027 (Demo)'
  ).slice(0, 4);

  const [president, ...others] = members;

  return (
    <section className="relative surface-forest text-sand-bg py-14 sm:py-16 lg:py-20 overflow-hidden">
      <div className="editorial-grain absolute inset-0 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
          <SectionHeading
            theme="dark"
            eyebrow="Executive Committee · 2026–27 (Demo)"
            title="People steering the"
            highlight="next chapter."
          />
          <Button
            to="/executive-committee"
            variant="outlineLight"
            size="sm"
            icon={ArrowRight}
            className="w-fit shrink-0"
          >
            Full Committee
          </Button>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          {president && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="lg:col-span-5 flex"
            >
              <Tilt3D maxTilt={7} scale={1.015} className="w-full rounded-[1.75rem]">
                <article className="w-full h-full bg-forest-dark rounded-[1.75rem] border border-sand-bg/15 p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_18px_42px_rgba(11,0,38,0.28)]">
                  <div className="flex items-start gap-4">
                    <ImagePlaceholder
                      src={ASSETS.committeeImages[president.id] || null}
                      name={president.name}
                      alt={president.name}
                      tone="sand"
                      variant="portrait"
                      label=""
                      className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl shrink-0 [&>span:first-of-type]:text-2xl [&>span:last-of-type]:hidden"
                    />
                    <div className="min-w-0 pt-1">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-coral text-white text-[9.5px] font-semibold uppercase tracking-[0.14em]">
                        {president.designation}
                      </span>
                      <h3 className="mt-2.5 font-serif text-xl sm:text-2xl text-sand-bg leading-snug">
                        {president.name}
                      </h3>
                      <p className="mt-1 text-xs text-forest-light">
                        {president.department} · {president.batch}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-sand/78 leading-[1.68]">
                    {president.bio}
                  </p>

                  <div className="pt-4 border-t border-sand-bg/12 flex items-center justify-between text-[11px]">
                    <span className="uppercase tracking-[0.14em] text-forest-light/80">
                      Demo Profile
                    </span>
                    <a
                      href={president.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sand-bg hover:text-coral-light transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </article>
              </Tilt3D>
            </motion.div>
          )}

          <div className="lg:col-span-7 flex flex-col justify-between divide-y divide-sand-bg/14 border-y border-sand-bg/14">
            {others.map((member, idx) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="group py-4 sm:py-5 flex items-center justify-between gap-4 hover:bg-forest-dark/40 px-3 -mx-3 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <ImagePlaceholder
                    src={ASSETS.committeeImages[member.id] || null}
                    name={member.name}
                    alt={member.name}
                    tone={member.avatarTone}
                    variant="portrait"
                    label=""
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl shrink-0 [&>span:first-of-type]:text-lg [&>span:last-of-type]:hidden"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-coral-light">
                      {member.designation}
                    </p>
                    <h3 className="font-serif text-base sm:text-lg text-sand-bg leading-snug truncate">
                      {member.name}
                    </h3>
                    <p className="text-[11px] text-forest-light/85 truncate">
                      {member.department} · {member.batch}
                    </p>
                  </div>
                </div>

                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="w-8 h-8 rounded-full border border-sand-bg/20 flex items-center justify-center text-sand-bg hover:bg-coral hover:text-white hover:border-coral transition-colors shrink-0"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
