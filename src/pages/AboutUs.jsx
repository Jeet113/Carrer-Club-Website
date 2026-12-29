import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ASSETS } from '../config/assets';
import { ABOUT_CONTENT } from '../data/about';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageHeader from '../components/common/PageHeader';
import SectionHeading from '../components/common/SectionHeading';
import ImagePlaceholder from '../components/common/ImagePlaceholder';
import Button from '../components/common/Button';
import PartnersSection from '../components/home/PartnersSection';

export default function AboutUs() {
  useDocumentTitle('About Us');

  return (
    <>
      <PageHeader
        breadcrumb="About Us"
        eyebrow="Our Story & Purpose"
        title="More than a club."
        highlight="A launchpad."
        description="Built at Chittagong University of Engineering & Technology to nurture professional readiness, leadership, and lifelong mentorship across every batch."
      />

      {/* Intro Editorial Split */}
      <section className="py-20 sm:py-28 bg-sand-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Who We Are"
              title="Preparing thoughtful engineers for"
              highlight="tomorrow’s work."
            />
            <p className="text-base leading-[1.8] text-charcoal/80">
              Engineering education teaches students how to solve complex
              technical problems. CUET Career Club complements that rigor with
              the human side of growth: communicating ideas clearly, exploring
              diverse industries, learning from alumni who walked the same
              paths, and stepping into leadership with integrity.
            </p>
            <p className="text-sm text-muted italic">
              Note: Historical milestones and figures on this page represent
              Phase 1 demo content and will be updated with official records in
              Phase 2.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[2.25rem] overflow-hidden aspect-[4/3] shadow-[0_24px_60px_rgba(35,25,66,0.12)]">
              <ImagePlaceholder
                src={ASSETS.eventImages.careerFair}
                alt="Students engaging at a university career fair pavilion"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-sand">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="bg-forest-dark text-sand-bg rounded-[2rem] p-8 sm:p-12 flex flex-col justify-between"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-coral-light mb-5">
                Our Mission
              </p>
              <p className="font-serif text-2xl sm:text-3xl leading-[1.35]">
                {ABOUT_CONTENT.mission}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="bg-white text-forest-dark rounded-[2rem] p-8 sm:p-12 border border-forest/10 flex flex-col justify-between"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest mb-5">
                Our Vision
              </p>
              <p className="font-serif text-2xl sm:text-3xl leading-[1.35]">
                {ABOUT_CONTENT.vision}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 sm:py-28 bg-sand-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Strategic Objectives"
            title="Four pillars that guide"
            highlight="every semester."
          />

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_CONTENT.objectives.map((obj, idx) => (
              <motion.div
                key={obj.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="bg-sand-light rounded-[1.75rem] p-7 border border-sand flex flex-col justify-between gap-6"
              >
                <span className="font-serif text-4xl text-coral-dark">
                  {obj.index}
                </span>
                <div>
                  <h3 className="font-serif text-xl text-forest-dark mb-2">
                    {obj.title}
                  </h3>
                  <p className="text-sm text-charcoal/75 leading-[1.7]">
                    {obj.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Club History Placeholder Timeline */}
      <section className="py-20 sm:py-24 bg-forest text-sand-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            theme="dark"
            eyebrow="Club History (Demo Placeholder)"
            title="Chapters of our"
            highlight="evolution."
          />

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_CONTENT.historyMilestones.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="border-t border-coral/70 pt-6"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-coral-light font-semibold mb-2">
                  {item.year}
                </p>
                <h3 className="font-serif text-xl text-sand-bg mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-sand/75 leading-[1.7]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Activities & Achievements */}
      <section className="py-20 sm:py-28 bg-sand-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Core Activities"
              title="What we run"
              highlight="year-round."
            />
            <ul className="space-y-3.5 pt-2">
              {ABOUT_CONTENT.coreActivities.map((act) => (
                <li
                  key={act}
                  className="flex items-start gap-3 text-[15px] text-charcoal/85"
                >
                  <CheckCircle2 className="w-5 h-5 text-coral shrink-0 mt-0.5" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <Button to="/events" variant="primary" icon={ArrowRight}>
                Explore Our Events
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest">
              Notable Achievements (Demo)
            </p>
            {ABOUT_CONTENT.achievements.map((ach) => (
              <div
                key={ach.title}
                className="bg-white rounded-2xl border border-forest/10 p-6 shadow-sm"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-sand text-forest-dark text-[10px] font-semibold uppercase tracking-[0.16em] mb-3">
                  {ach.metric}
                </span>
                <h3 className="font-serif text-xl text-forest-dark">
                  {ach.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/75 leading-[1.65]">
                  {ach.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnersSection />
    </>
  );
}
