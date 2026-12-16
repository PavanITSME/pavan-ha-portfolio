import { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, InfoIcon, MailIcon } from './Icons';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { ref, isVisible } = useReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [validatedPayload, setValidatedPayload] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (values) => {
    const nextErrors = {};
    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedMessage = values.message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter a short message.';
    } else if (trimmedMessage.length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (validatedPayload) {
      setValidatedPayload(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedPayload(null);
      return;
    }

    setErrors({});
    setValidatedPayload({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mailtoHref = validatedPayload
    ? `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${validatedPayload.name}`
      )}&body=${encodeURIComponent(
        `Name: ${validatedPayload.name}\nEmail: ${validatedPayload.email}\n\n${validatedPayload.message}`
      )}`
    : `mailto:${PERSONAL_INFO.email}`;

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Heading & Direct Email */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div className="space-y-4">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
                  07 // Get In Touch
                </span>
                <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                  HAVE AN IDEA? LET&apos;S CONNECT.
                </h2>
                <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  Whether it&apos;s an interesting project idea, an opportunity to learn and collaborate, or a
                  developer conversation — feel free to reach out.
                </p>
              </div>

              {/* Direct Email Card */}
              <div className="glass-panel rounded-3xl p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="mt-2 inline-flex items-center gap-2.5 break-all font-display text-lg font-semibold text-white transition-colors hover:text-[#C084FC]"
                >
                  <MailIcon className="h-5 w-5 shrink-0 text-[#9B5CFF]" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#9B5CFF]/20 px-4 py-2 text-xs font-semibold text-[#C084FC] transition-colors hover:bg-[#9B5CFF]/30 hover:text-white"
                  >
                    <span>Open Email App</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-[#E4E4E7] transition-colors hover:border-[#9B5CFF]/40"
                  >
                    {copiedEmail ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-[#C084FC]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name Field */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-[#E4E4E7]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-[#08070D]/80 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-rose-400/80 focus:border-rose-400'
                          : 'border-white/10 focus:border-[#9B5CFF]'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-[#E4E4E7]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-[#08070D]/80 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-rose-400/80 focus:border-rose-400'
                          : 'border-white/10 focus:border-[#9B5CFF]'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-[#E4E4E7]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Share your idea, project details, or a quick hello..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`mt-2 w-full resize-y rounded-xl border bg-[#08070D]/80 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/60 transition-colors focus:outline-none ${
                      errors.message
                        ? 'border-rose-400/80 focus:border-rose-400'
                        : 'border-white/10 focus:border-[#9B5CFF]'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#9B5CFF] to-[#7C3AED] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_28px_rgba(155,92,255,0.4)] transition-all duration-200 hover:scale-[1.01] hover:shadow-[0_0_36px_rgba(192,132,252,0.6)]"
                  >
                    <span>Send Message</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </button>

                  <p className="font-mono text-[11px] text-[#A1A1AA]">
                    Client-side validation active • No fake delivery
                  </p>
                </div>

                {/* Honest Backend Integration Notice After Validation */}
                {validatedPayload && (
                  <div
                    role="status"
                    className="rounded-2xl border border-[#9B5CFF]/40 bg-[#9B5CFF]/10 p-4 text-sm text-[#E4E4E7]"
                  >
                    <div className="flex items-start gap-3">
                      <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#C084FC]" />
                      <div className="space-y-2.5">
                        <p className="font-semibold text-white">
                          Form validated — backend integration required to transmit directly
                        </p>
                        <p className="text-xs leading-relaxed text-[#A1A1AA]">
                          This static portfolio does not have a live backend form endpoint connected yet, so your
                          message was not sent automatically. You can dispatch this exact message via your email
                          client now:
                        </p>
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#9B5CFF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8B46FF]"
                        >
                          <MailIcon className="h-3.5 w-3.5" />
                          <span>Send via Email App to {PERSONAL_INFO.email}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
