import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, ChevronDown, ArrowUpRight } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { MAIN_NAV_LINKS } from '../../data/navigation';
import { useScrolled } from '../../hooks/useScrolled';
import { cn } from '../../utils/helpers';
import MobileMenu from './MobileMenu';

const EVENT_DROPDOWN = [
  { label: 'All Events', to: '/events' },
  { label: 'Upcoming Events', to: '/events?timeline=upcoming' },
  { label: 'Past Highlights', to: '/events?timeline=past' },
];

export default function Navbar() {
  const scrolled = useScrolled(40);
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [eventsMenuOpen, setEventsMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const isLightPage = pathname === '/404';
  const useSolid = scrolled || isLightPage;

  useEffect(() => {
    setMobileOpen(false);
    setEventsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setEventsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out',
          useSolid
            ? 'bg-forest-dark/95 backdrop-blur-md border-b border-sand-bg/10 py-2.5 shadow-[0_8px_24px_rgba(11,0,38,0.2)]'
            : 'bg-gradient-to-b from-forest-dark/70 via-forest-dark/30 to-transparent py-3.5'
        )}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-8 xl:px-10 flex items-center justify-between gap-3 xl:gap-4">
          {/* Brand / Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
            aria-label="CUET Career Club Home"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white p-0.5 shadow-sm ring-1 ring-white/25 overflow-hidden transition-transform duration-300 group-hover:scale-105">
              <img
                src={ASSETS.clubLogo}
                alt="CUET Career Club Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-serif text-[15px] xl:text-base tracking-tight text-sand-bg whitespace-nowrap">
                CUET Career Club
              </span>
              <span className="hidden xl:block text-[8.5px] uppercase tracking-[0.2em] text-forest-light/90">
                Let Your Dream Fly
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-2"
          >
            {MAIN_NAV_LINKS.map((item) => {
              const isEvents = item.to === '/events';
              const isActive =
                item.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.to);

              if (isEvents) {
                return (
                  <div
                    key={item.to}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setEventsMenuOpen(true)}
                    onMouseLeave={() => setEventsMenuOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setEventsMenuOpen((prev) => !prev)}
                      aria-expanded={eventsMenuOpen}
                      aria-haspopup="menu"
                      className={cn(
                        'relative flex items-center gap-1 px-2 xl:px-3 py-2 text-[11.5px] xl:text-[13px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap',
                        isActive ? 'text-sand-bg' : 'text-sand/80 hover:text-sand-bg'
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'w-3.5 h-3.5 transition-transform duration-200',
                          eventsMenuOpen && 'rotate-180'
                        )}
                      />
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-bar"
                          className="absolute left-2 right-2 xl:left-2.5 xl:right-2.5 bottom-0.5 h-[2px] bg-coral rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {eventsMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.2 }}
                          role="menu"
                          className="absolute left-0 top-full pt-2 w-48"
                        >
                          <div className="bg-forest-dark/98 backdrop-blur-md border border-sand-bg/12 rounded-2xl p-1.5 shadow-2xl">
                            {EVENT_DROPDOWN.map((sub) => (
                              <Link
                                key={sub.to}
                                to={sub.to}
                                role="menuitem"
                                onClick={() => setEventsMenuOpen(false)}
                                className="block px-3.5 py-2.5 rounded-xl text-[13px] text-sand/85 hover:text-sand-bg hover:bg-forest transition-colors"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={cn(
                    'relative px-2 xl:px-3 py-2 text-[11.5px] xl:text-[13px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap',
                    isActive ? 'text-sand-bg' : 'text-sand/80 hover:text-sand-bg'
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="absolute left-2 right-2 xl:left-2.5 xl:right-2.5 bottom-0.5 h-[2px] bg-coral rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact#join"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full cta-coral-gradient text-white font-semibold px-3.5 py-2 text-[10px] uppercase tracking-[0.07em] transition-shadow duration-300 whitespace-nowrap shadow-sm hover:shadow-md"
            >
              <span>Join Our Community</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-sand-bg/25 text-sand-bg hover:bg-sand-bg/10 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
