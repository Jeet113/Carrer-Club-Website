import { useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Send,
  ExternalLink,
} from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../data/navigation';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { cn } from '../utils/helpers';
import PageHeader from '../components/common/PageHeader';

const TOPICS = ['General Inquiry', 'Join Community', 'Event Partnership', 'Alumni Connect'];

export default function ContactUs() {
  useDocumentTitle('Contact Us');
  const [form, setForm] = useState({
    name: '',
    email: '',
    batchOrOrg: '',
    topic: 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <>
      <PageHeader
        breadcrumb="Contact Us"
        eyebrow="Get in Touch"
        title="Let’s build something"
        highlight="meaningful."
        description="Whether you are a student eager to join, an alumnus offering mentorship, or an organization exploring collaboration — we’d love to hear from you."
      />

      <section id="join" className="py-16 sm:py-24 bg-sand-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest mb-3">
                Contact Information (Demo Placeholders)
              </p>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-forest/10 p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sand flex items-center justify-center text-forest shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold text-forest-dark">Campus Office</p>
                    <p className="text-charcoal/75 mt-1 leading-relaxed">
                      {CONTACT_INFO.addressLine1}
                      <br />
                      {CONTACT_INFO.addressLine2}
                      <br />
                      {CONTACT_INFO.addressLine3}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-forest/10 p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sand flex items-center justify-center text-forest shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold text-forest-dark">Email</p>
                    <p className="text-charcoal/75 mt-1">{CONTACT_INFO.email}</p>
                    <p className="text-charcoal/75">{CONTACT_INFO.secondaryEmail}</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-forest/10 p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sand flex items-center justify-center text-forest shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold text-forest-dark">Phone &amp; Hours</p>
                    <p className="text-charcoal/75 mt-1">{CONTACT_INFO.phone}</p>
                    <p className="text-xs text-muted mt-1 inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{CONTACT_INFO.officeHours}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest mb-3">
                Social Channels
              </p>
              <div className="grid grid-cols-2 gap-3">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group bg-sand-light hover:bg-forest-dark rounded-2xl border border-sand hover:border-forest-dark px-4 py-3.5 flex items-center justify-between transition-colors"
                  >
                    <span className="text-sm font-medium text-forest-dark group-hover:text-sand-bg">
                      {s.label}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-coral-light" />
                  </a>
                ))}
              </div>
            </div>

            {/* Location Map Placeholder */}
            <div className="relative overflow-hidden rounded-[1.75rem] bg-forest-dark text-sand-bg p-6 min-h-[190px] flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(221,214,254,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(221,214,254,0.45) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div className="relative flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-coral text-white text-[10px] font-semibold uppercase tracking-[0.16em]">
                  Map Placeholder
                </span>
                <MapPin className="w-5 h-5 text-coral-light" />
              </div>
              <div className="relative pt-8">
                <p className="font-serif text-xl">
                  CUET Campus, Raozan, Chattogram
                </p>
                <p className="text-xs text-forest-light mt-1">
                  Interactive map embed slots in here during Phase 2.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[2rem] border border-forest/10 p-7 sm:p-10 shadow-[0_20px_50px_rgba(35,25,66,0.06)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-coral-dark mb-2">
                Send a Message · Demo Form
              </p>
              <h2 className="font-serif text-3xl text-forest-dark mb-3">
                Start a conversation
              </h2>
              <p className="text-sm text-charcoal/70 leading-relaxed mb-8">
                This Phase 1 form demonstrates client-side validation only and
                does not transmit real emails yet. Backend delivery will be
                integrated in Phase 3.
              </p>

              {submitted ? (
                <div className="rounded-[1.5rem] bg-sand-light border border-forest/20 p-8 sm:p-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-forest text-sand-bg flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl text-forest-dark">
                    Thank you, {form.name}!
                  </h3>
                  <p className="text-sm text-charcoal/80 max-w-md mx-auto leading-relaxed">
                    Your <strong>{form.topic}</strong> message passed client-side
                    validation in demo mode. No real email has been sent in Phase 1.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        email: '',
                        batchOrOrg: '',
                        topic: 'General Inquiry',
                        message: '',
                      });
                    }}
                    className="mt-2 rounded-full bg-forest-dark text-sand-bg px-6 py-2.5 text-xs uppercase tracking-[0.1em] font-semibold hover:bg-forest transition-colors"
                  >
                    Send Another Demo Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Topic pills */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-dark mb-3">
                      Topic
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, topic }))}
                          className={cn(
                            'px-4 py-2 rounded-full text-xs font-medium border transition-colors',
                            form.topic === topic
                              ? 'bg-forest text-sand-bg border-forest'
                              : 'bg-sand-bg text-charcoal/80 border-forest/15 hover:border-forest/40'
                          )}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-dark mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={handleChange('name')}
                        placeholder="Your full name"
                        className={cn(
                          'w-full rounded-xl bg-sand-bg border px-4 py-3 text-sm text-charcoal focus:outline-none transition-colors',
                          errors.name
                            ? 'border-coral-dark'
                            : 'border-forest/15 focus:border-forest'
                        )}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-coral-dark">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-dark mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="you@cuet.ac.bd"
                        className={cn(
                          'w-full rounded-xl bg-sand-bg border px-4 py-3 text-sm text-charcoal focus:outline-none transition-colors',
                          errors.email
                            ? 'border-coral-dark'
                            : 'border-forest/15 focus:border-forest'
                        )}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-coral-dark">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-dark mb-2"
                    >
                      Department &amp; Batch / Organization (Optional)
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={form.batchOrOrg}
                      onChange={handleChange('batchOrOrg')}
                      placeholder="e.g., CSE ’22 or Organization Name"
                      className="w-full rounded-xl bg-sand-bg border border-forest/15 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-forest-dark mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder="Tell us how we can help or collaborate..."
                      className={cn(
                        'w-full rounded-xl bg-sand-bg border px-4 py-3 text-sm text-charcoal focus:outline-none transition-colors resize-none',
                        errors.message
                          ? 'border-coral-dark'
                          : 'border-forest/15 focus:border-forest'
                      )}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-coral-dark">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-coral text-white font-semibold px-8 py-3.5 text-xs uppercase tracking-[0.1em] hover:bg-amber transition-colors shadow-sm"
                  >
                    <span>Submit Message (Demo)</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
