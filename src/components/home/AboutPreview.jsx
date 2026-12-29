import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { ABOUT_CONTENT } from '../../data/about';
import Button from '../common/Button';
import ImagePlaceholder from '../common/ImagePlaceholder';
import Tilt3D from '../common/Tilt3D';
import { DrawRule, EDITORIAL_EASE, ParallaxFrame } from '../common/MotionPrimitives';

/**
 * DUEDC-inspired "Launchpad Overview" — asymmetric About intro with Mission & Vision.
 */
export default function AboutPreview() {
  return (
    <section
      id="about-preview"
      className="relative bg-sand-bg py-14 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Asymmetric Photography Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 relative order-2 lg:order-1"
          >
            <Tilt3D maxTilt={7} scale={1.015} className="rounded-[1.75rem]">
              <ParallaxFrame
                offset={18}
                className="rounded-[1.75rem] aspect-[4/4.3] max-w-sm lg:max-w-none mx-auto shadow-[0_24px_56px_rgba(35,25,66,0.16)]"
              >
                <ImagePlaceholder
                  src={ASSETS.aboutImage}
                  alt="Students collaborating in a sunlit campus courtyard"
                  className="w-full h-full"
                />
              </ParallaxFrame>
              <div className="hidden sm:block absolute -bottom-4 -right-3 lg:-right-5 bg-forest-dark text-sand-bg rounded-xl px-4 py-3 shadow-[0_18px_36px_rgba(11,0,38,0.28)] max-w-[205px] z-20 translate-z-24">
                <p className="text-[9px] uppercase tracking-[0.2em] text-coral-light mb-0.5">
                  Club Ethos
                </p>
                <p className="font-serif italic text-[13px] leading-snug">
                  “More than a club — a launchpad for student potential.”
                </p>
              </div>
            </Tilt3D>
          </motion.div>

          {/* Right: Intro + Mission & Vision */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div>
              <div className="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest mb-3">
                <DrawRule className="w-6 bg-coral" />
                <span>About CUET Career Club</span>
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                className="font-serif text-2xl sm:text-3xl lg:text-[2.3rem] font-normal leading-[1.1] tracking-[-0.02em] text-forest-dark"
              >
                Transforming academic excellence into{' '}
                <span className="italic text-coral-dark">career readiness.</span>
              </motion.h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-charcoal/80 max-w-xl">
                Founded as a student-led professional community at Chittagong
                University of Engineering &amp; Technology, we empower
                undergraduates across engineering and architecture disciplines
                to build clarity, capability, and lasting industry connections.
              </p>
            </div>

            {/* Paired Mission & Vision hairline blocks */}
            <div className="grid sm:grid-cols-2 gap-6 pt-5 border-t border-forest/15">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-coral-dark mb-2">
                  Our Mission
                </p>
                <p className="text-xs sm:text-[13.5px] leading-[1.68] text-charcoal/80">
                  {ABOUT_CONTENT.mission}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest mb-2">
                  Our Vision
                </p>
                <p className="text-xs sm:text-[13.5px] leading-[1.68] text-charcoal/80">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Button to="/about" variant="primary" size="md" icon={ArrowRight}>
                Read Our Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
