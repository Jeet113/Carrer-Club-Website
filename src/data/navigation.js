export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  {
    label: 'Events',
    to: '/events',
    children: [
      { label: 'All Events', to: '/events' },
      { label: 'Upcoming', to: '/events?tab=upcoming' },
      { label: 'Past Highlights', to: '/events?tab=past' },
    ],
  },
  {
    label: 'People',
    to: '/executive-committee',
    children: [
      { label: 'Executive Committee', to: '/executive-committee' },
      { label: 'Alumni Network', to: '/alumni' },
    ],
  },
  { label: 'Executive Committee', to: '/executive-committee', desktopHidden: true },
  { label: 'Alumni', to: '/alumni', desktopHidden: true },
  { label: 'Job Portal', to: '/job-portal' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export const MAIN_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/events' },
  { label: 'Executive Committee', to: '/executive-committee' },
  { label: 'Alumni', to: '/alumni' },
  { label: 'Job Portal', to: '/job-portal' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Upcoming Events', to: '/events' },
  { label: 'Executive Committee', to: '/executive-committee' },
  { label: 'Alumni Network', to: '/alumni' },
  { label: 'Job Portal', to: '/job-portal' },
  { label: 'About the Club', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com', handle: 'facebook.com/cuetcareerclub' },
  { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'linkedin.com/company/cuetcareerclub' },
  { label: 'Instagram', href: 'https://instagram.com', handle: '@cuetcareerclub' },
  { label: 'YouTube', href: 'https://youtube.com', handle: 'youtube.com/@cuetcareerclub' },
];

// Clearly marked Phase 1 demo contact placeholders
export const CONTACT_INFO = {
  email: 'info@cuetcareerclub.example',
  secondaryEmail: 'collaborations@cuetcareerclub.example',
  phone: '+880 1XXX-XXXXXX (Demo)',
  addressLine1: 'TSC / Student Activities Center (Demo)',
  addressLine2: 'Chittagong University of Engineering & Technology (CUET)',
  addressLine3: 'Raozan, Chattogram-4349, Bangladesh',
  officeHours: 'Sunday – Thursday · 10:00 AM – 5:00 PM',
  isDemo: true,
};
