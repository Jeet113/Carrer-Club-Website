import { useDocumentTitle } from '../hooks/useDocumentTitle';
import HeroSection from '../components/home/HeroSection';
import ImpactSection from '../components/home/ImpactSection';
import AboutPreview from '../components/home/AboutPreview';
import CoreActivitiesSection from '../components/home/CoreActivitiesSection';
import EventsPreview from '../components/home/EventsPreview';
import HighlightsSection from '../components/home/HighlightsSection';
import LeadershipSection from '../components/home/LeadershipSection';
import CommitteePreview from '../components/home/CommitteePreview';
import AlumniPreview from '../components/home/AlumniPreview';
import JobPreview from '../components/home/JobPreview';
import PartnersSection from '../components/home/PartnersSection';

/**
 * DUEDC-inspired 12-section homepage flow (Footer renders globally in App.jsx):
 * 1. Hero  2. Impact  3. About  4. Core Activities  5. Upcoming Events
 * 6. Recent Highlights  7. Leadership Messages  8. Committee Preview
 * 9. Alumni Network  10. Career Opportunities  11. Our Partners  12. Footer
 */
export default function Home() {
  useDocumentTitle('');

  return (
    <>
      <HeroSection />
      <ImpactSection />
      <AboutPreview />
      <CoreActivitiesSection />
      <EventsPreview />
      <HighlightsSection />
      <LeadershipSection />
      <CommitteePreview />
      <AlumniPreview />
      <JobPreview />
      <PartnersSection />
    </>
  );
}
