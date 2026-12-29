import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import { MAIN_NAV_LINKS, SOCIAL_LINKS } from '../../data/navigation';
import { cn } from '../../utils/helpers';

export default function MobileMenu({ open, onClose }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] lg:hidden"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-forest-deep/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Slide-out full panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-forest-dark text-sand-bg flex flex-col justify-between p-6 sm:p-8 shadow-2xl overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b border-sand-bg/12">
              <Link to="/" onClick={onClose} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white p-0.5 overflow-hidden">
                  <img
                    src={ASSETS.clubLogo}
                    alt="CUET Career Club Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="block font-serif text-base text-sand-bg leading-tight">
                    CUET Career Club
                  </span>
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-forest-light">
                    Let Your Dream Fly
                  </span>
                </div>
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-full border border-sand-bg/25 flex items-center justify-center hover:bg-sand-bg/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links */}
            <nav className="py-8 flex flex-col gap-1" aria-label="Mobile links">
              {MAIN_NAV_LINKS.map((item, index) => {
                const isActive =
                  item.to === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.to);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + index * 0.04, duration: 0.35 }}
                  >
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className={cn(
                        'flex items-center justify-between py-3 border-b border-sand-bg/8 font-serif text-2xl transition-colors',
                        isActive
                          ? 'text-coral-light'
                          : 'text-sand-bg/90 hover:text-coral-light'
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-forest-light/70 tabular-nums">
                        0{index + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Footer CTA & Socials */}
            <div className="pt-6 space-y-5">
              <Link
                to="/contact#join"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-coral text-white font-semibold py-3.5 px-6 text-xs uppercase tracking-[0.1em] hover:bg-amber transition-colors"
              >
                <span>Join Our Community</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-forest-light/85">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-sand-bg transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
