/**
 * Centralized Asset Registry for CUET Career Club
 * ------------------------------------------------
 * Replace any image, logo, or video here in Phase 2 without editing components.
 *
 * Notice:
 * - `clubLogo` and `heroVideo` are pre-wired from the files found in /Data.
 * - Editorial event/campus images are Phase 1 temporary visuals in src/assets/images.
 * - Portrait entries default to `null`, rendering dignified monogram placeholders
 *   until official committee, alumni, and leadership portraits are uploaded.
 */

import clubLogo from '../assets/images/club-logo.jpg';
import heroPoster from '../assets/images/hero-campus.jpg';
import aboutImage from '../assets/images/about-editorial.jpg';
import summitImage from '../assets/images/event-summit.jpg';
import workshopImage from '../assets/images/event-workshop.jpg';
import networkingImage from '../assets/images/event-networking.jpg';
import careerFairImage from '../assets/images/event-career-fair.jpg';

export const ASSETS = {
  clubLogo,
  heroVideo: '/assets/videos/logo-reveal.mp4',
  heroPoster,
  aboutImage,
  eventImages: {
    summit: summitImage,
    workshop: workshopImage,
    networking: networkingImage,
    careerFair: careerFairImage,
    default: summitImage,
  },
  // Populate with imported portraits or URLs in Phase 2, e.g. { 'ec-01': imgUrl }
  committeeImages: {},
  alumniImages: {},
  leadershipImages: {},
  // Populate with partner logo image URLs in Phase 2, e.g. { 'partner-1': logoUrl }
  partnerLogos: {},
};

export function getEventImage(imageKey) {
  return ASSETS.eventImages[imageKey] || ASSETS.eventImages.default;
}
