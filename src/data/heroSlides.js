import { ASSETS } from '../config/assets';

/**
 * Phase 1 Demo Hero Carousel Slides
 * Replace images and captions with official CUET Career Club photography in Phase 2.
 */
export const HERO_SLIDES = [
  {
    id: 'slide-campus',
    src: ASSETS.heroPoster,
    alt: 'CUET campus nestled among misty hills at golden hour',
    label: 'CUET Campus',
    caption: 'Home of ambition, community & growth',
  },
  {
    id: 'slide-summit',
    src: ASSETS.eventImages.summit,
    alt: 'Keynote speaker addressing students at a national career summit',
    label: 'National Career Summit',
    caption: 'Flagship keynotes & industry dialogues',
  },
  {
    id: 'slide-workshop',
    src: ASSETS.eventImages.workshop,
    alt: 'Students collaborating during a strategy and CV workshop',
    label: 'Skill & Case Labs',
    caption: 'Hands-on readiness & case competitions',
  },
  {
    id: 'slide-fair',
    src: ASSETS.eventImages.careerFair,
    alt: 'University students networking at a sunlit career fair pavilion',
    label: 'Career & Innovation Fair',
    caption: 'Direct access to recruiters & internships',
  },
  {
    id: 'slide-networking',
    src: ASSETS.eventImages.networking,
    alt: 'Evening alumni and student mentorship mixer under courtyard lights',
    label: 'Alumni Mentorship Mixer',
    caption: 'Connections that last beyond graduation',
  },
  {
    id: 'slide-community',
    src: ASSETS.aboutImage,
    alt: 'Students collaborating together in a sunlit campus courtyard',
    label: 'Campus Collaboration',
    caption: 'Building ideas and skills together',
  },
];
