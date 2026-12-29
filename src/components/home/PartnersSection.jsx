import { motion } from 'framer-motion';
import { ASSETS } from '../../config/assets';
import { PARTNER_CLUBS } from '../../data/partners';
import SectionHeading from '../common/SectionHeading';
import Tilt3D from '../common/Tilt3D';
import { EDITORIAL_EASE } from '../common/MotionPrimitives';

function PartnerLogoCard({ partner }) {
  const logoSrc = ASSETS.partnerLogos[partner.id];

  return (
    <Tilt3D maxTilt={10} scale={1.04} className="shrink-0 w-[185px] sm:w-[205px] rounded-xl">
      <a
        href={partner.website}
        onClick={(e) => {
          if (partner.website === '#partner-demo') e.preventDefault();
        }}
        className="group w-full h-full bg-white rounded-xl border border-forest/10 px-4 py-4 flex flex-col items-center justify-center text-center transition-[border-color,box-shadow] duration-300 hover:border-forest/30 hover:shadow-[0_14px_30px_rgba(35,25,66,0.12)]"
      >
        <div className="h-11 flex items-center justify-center mb-2 grayscale opacity-65 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-400">
          {logoSrc ? (
            <img
              src={logoSrc}
              alt={partner.name}
              className="max-h-10 max-w-[130px] object-contain"
            />
          ) : (
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-serif text-sm font-semibold text-white tracking-wider transition-transform duration-300 group-hover:scale-105 shadow-md"
              style={{ backgroundColor: partner.accentColor }}
            >
              {partner.code}
            </div>
          )}
        </div>
        <p className="font-serif text-xs sm:text-[13px] text-forest-dark leading-snug">
          {partner.name}
        </p>
        <p className="mt-0.5 text-[9px] uppercase tracking-[0.14em] text-muted">
          {partner.category}
        </p>
      </a>
    </Tilt3D>
  );
}

export default function PartnersSection() {
  return (
    <section className="relative bg-sand-bg py-12 sm:py-16 overflow-hidden border-t border-sand">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 mb-8">
        <SectionHeading
          align="center"
          eyebrow="Partner Clubs"
          title="STRONGER TOGETHER."
          highlight="GROWING TOGETHER."
          description="Generic partner placeholders are displayed during Phase 1. Official partner club logos and links slot directly into src/config/assets.js."
        />
      </div>

      {/* Continuous Horizontal Marquee with fade edges */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="relative"
      >
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-sand-bg to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-sand-bg to-transparent z-10"
        />

        <div className="overflow-hidden py-2">
          <div className="animate-marquee">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex shrink-0 gap-5 pr-5"
                aria-hidden={dup === 1 ? 'true' : undefined}
              >
                {PARTNER_CLUBS.map((partner) => (
                  <PartnerLogoCard key={`${partner.id}-${dup}`} partner={partner} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
