import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { ARTIST } from '../data/artistData';

type InquiryType = 'Live Booking' | 'Press' | 'Sync Licensing' | 'Collaboration';

const INQUIRY_TYPES: InquiryType[] = [
  'Live Booking',
  'Press',
  'Sync Licensing',
  'Collaboration',
];

interface FormValues {
  name: string;
  email: string;
  inquiryType: InquiryType;
  details: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    inquiryType: 'Live Booking',
    details: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name or organization.';
    }
    if (!validateEmail(values.email)) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 12) {
      nextErrors.message = 'Please include a brief message (at least 12 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      inquiryType: 'Live Booking',
      details: '',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  const handleNewsletter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateEmail(newsletterEmail)) {
      setNewsletterError('Enter a valid email address to subscribe.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubscribed(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Details & Newsletter */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#e5a044]">Booking &amp; Inquiries</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f4f3ef] sm:text-4xl">
                Get in Touch
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                Available for 2027 club routing, festival slots, press features, film and TV sync
                licensing, and studio collaborations.
              </p>

              <dl className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
                <div>
                  <dt className="text-xs text-[#8f8f99]">Booking &amp; Routing</dt>
                  <dd className="mt-0.5 font-mono text-[#f4f3ef]">{ARTIST.bookingEmail}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8f8f99]">Press &amp; Publicity</dt>
                  <dd className="mt-0.5 font-mono text-[#f4f3ef]">{ARTIST.pressEmail}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8f8f99]">Label</dt>
                  <dd className="mt-0.5 text-[#d4d4d8]">
                    {ARTIST.label} · {ARTIST.location}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Newsletter Box */}
            <div className="rounded-xl border border-white/10 bg-[#0f0f14] p-6">
              <div className="flex items-center gap-2 text-[#f4f3ef]">
                <Mail className="h-4 w-4 text-[#e5a044]" />
                <h3 className="font-display text-lg font-semibold">Studio Dispatch</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#a1a1aa]">
                Occasional notes on new tape releases, vinyl pressings, and early tour presale
                links. No spam.
              </p>

              {newsletterSubscribed ? (
                <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#e5a044]/35 bg-[#e5a044]/[0.08] p-3.5 text-xs text-[#f6cb85]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Subscribed <strong className="font-medium">{newsletterEmail}</strong> to the
                    mailing list. We’ll be in touch before the next release.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} noValidate className="mt-4 space-y-3">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError('');
                      }}
                      placeholder="you@domain.com"
                      className="min-h-[42px] flex-1 rounded-md border border-white/15 bg-[#08080a] px-3.5 text-sm text-[#f4f3ef] placeholder:text-[#71717a] focus:border-[#e5a044] focus:outline-none focus:ring-1 focus:ring-[#e5a044]"
                    />
                    <button
                      type="submit"
                      className="min-h-[42px] rounded-md bg-[#f4f3ef] px-4 py-2 text-xs font-semibold text-[#08080a] whitespace-nowrap shrink-0 transition-colors hover:bg-[#e5a044] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044]"
                    >
                      Subscribe
                    </button>
                  </div>
                  {newsletterError && (
                    <p role="alert" className="text-xs text-[#f87171]">
                      {newsletterError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Validated Booking Form */}
          <div className="rounded-xl border border-white/10 bg-[#0f0f14] p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full min-h-[340px] flex-col items-start justify-center">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e5a044]/40 bg-[#e5a044]/15 text-[#e5a044]">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#f4f3ef]">
                  Inquiry Received
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#a1a1aa]">
                  Thanks, <span className="font-medium text-[#f4f3ef]">{values.name}</span>. Your{' '}
                  <span className="font-medium text-[#f4f3ef]">{values.inquiryType}</span> message
                  has been logged locally as a demo confirmation. We typically respond to{' '}
                  <span className="font-mono text-[#d4d4d8]">{values.email}</span> within 48 hours.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 min-h-[42px] rounded-md border border-white/15 px-5 py-2.5 text-sm font-medium text-[#f4f3ef] transition-colors hover:border-white/30 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Inquiry Type Selector */}
                <div>
                  <span className="block text-xs font-medium text-[#d4d4d8]">
                    Inquiry Type
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Inquiry Type"
                    className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4"
                  >
                    {INQUIRY_TYPES.map((type) => {
                      const active = values.inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() =>
                            setValues((prev) => ({ ...prev, inquiryType: type }))
                          }
                          className={`min-h-[40px] rounded-md border px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044] ${
                            active
                              ? 'border-[#e5a044] bg-[#e5a044]/15 text-[#f6cb85]'
                              : 'border-white/10 bg-[#08080a] text-[#a1a1aa] hover:border-white/25 hover:text-[#f4f3ef]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#d4d4d8]"
                    >
                      Name / Organization <span className="text-[#e5a044]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Alex Rivera · Starlight Venue"
                      className="mt-2 min-h-[44px] w-full rounded-md border border-white/15 bg-[#08080a] px-3.5 text-sm text-[#f4f3ef] placeholder:text-[#71717a] focus:border-[#e5a044] focus:outline-none focus:ring-1 focus:ring-[#e5a044]"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#f87171]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#d4d4d8]"
                    >
                      Email Address <span className="text-[#e5a044]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="alex@venue.example"
                      className="mt-2 min-h-[44px] w-full rounded-md border border-white/15 bg-[#08080a] px-3.5 text-sm text-[#f4f3ef] placeholder:text-[#71717a] focus:border-[#e5a044] focus:outline-none focus:ring-1 focus:ring-[#e5a044]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#f87171]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Optional Context */}
                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-medium text-[#d4d4d8]"
                  >
                    Date, City, or Project Title <span className="text-[#71717a]">(optional)</span>
                  </label>
                  <input
                    id="contact-details"
                    type="text"
                    value={values.details}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, details: e.target.value }))
                    }
                    placeholder="e.g., May 2027 · Austin, TX · Feature Film Score"
                    className="mt-2 min-h-[44px] w-full rounded-md border border-white/15 bg-[#08080a] px-3.5 text-sm text-[#f4f3ef] placeholder:text-[#71717a] focus:border-[#e5a044] focus:outline-none focus:ring-1 focus:ring-[#e5a044]"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#d4d4d8]"
                  >
                    Message <span className="text-[#e5a044]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share venue capacity, target dates, publication deadline, or sync brief..."
                    className="mt-2 w-full rounded-md border border-white/15 bg-[#08080a] px-3.5 py-3 text-sm text-[#f4f3ef] placeholder:text-[#71717a] focus:border-[#e5a044] focus:outline-none focus:ring-1 focus:ring-[#e5a044]"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-[#f87171]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#8f8f99]">
                    Validated client-side. No data leaves your browser.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#e5a044] px-6 py-2.5 text-sm font-semibold text-[#08080a] whitespace-nowrap shrink-0 transition-colors hover:bg-[#f1b868] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f3ef]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
