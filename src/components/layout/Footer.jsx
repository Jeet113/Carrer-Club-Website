import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { ASSETS } from '../../config/assets';
import {
  CONTACT_INFO,
  FOOTER_QUICK_LINKS,
  SOCIAL_LINKS,
} from '../../data/navigation';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | error | success
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setFeedback('Demo subscribed — newsletter backend connects in Phase 3.');
    setEmail('');
  };

  return (
    <footer className="relative surface-dark-green text-sand-bg overflow-hidden">
      <div className="editorial-grain absolute inset-0 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-8">
        {/* Top brand statement & newsletter */}
        <div className="grid lg:grid-cols-12 gap-8 pb-10 border-b border-sand-bg/12">
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-white p-1 shadow-md overflow-hidden shrink-0">
                <img
                  src={ASSETS.clubLogo}
                  alt="CUET Career Club Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-lg sm:text-xl text-sand-bg leading-tight">
                  CUET Career Club
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-forest-light mt-0.5">
                  Ambition · Connection · Growth
                </p>
              </div>
            </Link>

            <p className="text-xs sm:text-[13px] leading-[1.7] text-sand/75 max-w-sm">
              A student-led professional community at Chittagong University of
              Engineering &amp; Technology — bridging classrooms with industry,
              alumni mentorship, and meaningful opportunities.
            </p>

            <div className="flex flex-wrap gap-2 pt-0.5">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 rounded-full border border-sand-bg/20 text-[11px] text-sand/85 hover:bg-coral hover:border-coral hover:text-white transition-all duration-300"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-coral-light mb-3.5">
              Quick Navigation
            </h3>
            <ul className="space-y-2">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-xs sm:text-[13px] text-sand/80 hover:text-sand-bg hover:translate-x-1 inline-flex items-center gap-1.5 transition-all duration-200"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-coral-light mb-3.5">
                Contact (Demo Details)
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-sand/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-forest-light shrink-0 mt-0.5" />
                  <span>
                    {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2},{' '}
                    {CONTACT_INFO.addressLine3}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-forest-light shrink-0" />
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="hover:text-sand-bg transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-forest-light shrink-0" />
                  <span>{CONTACT_INFO.phone}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-coral-light mb-2">
                Newsletter
              </h3>
              <p className="text-[11px] text-sand/70 mb-2.5">
                Receive event announcements and curated opportunity digests.
              </p>
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="flex flex-col sm:flex-row gap-2"
              >
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="your.email@cuet.ac.bd"
                  className="flex-1 min-w-0 rounded-full bg-forest/70 border border-sand-bg/20 px-3.5 py-2 text-xs text-sand-bg placeholder:text-sand/45 focus:border-coral focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-coral text-white font-semibold px-4 py-2 text-[10.5px] uppercase tracking-[0.08em] hover:bg-amber transition-colors shrink-0"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </form>
              {status === 'error' && (
                <p className="mt-1.5 text-[11px] text-coral-light" role="alert">
                  {feedback}
                </p>
              )}
              {status === 'success' && (
                <p
                  className="mt-1.5 text-[11px] text-forest-light inline-flex items-center gap-1.5"
                  role="status"
                >
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                  <span>{feedback}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-forest-light/75">
          <p>
            © {new Date().getFullYear()} CUET Career Club. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-coral" />
            <span>Phase 1 Frontend Demo — Mock content shown for preview</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
