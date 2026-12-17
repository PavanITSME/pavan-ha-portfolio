import { useState } from 'react';
import { EXCEL_WEBHOOK_URL, PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  InfoIcon,
  MailIcon,
  TableIcon,
} from './Icons';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeCsvCell(value) {
  const str = String(value ?? '');
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

function downloadExcelCsv(payload) {
  const headers = ['Timestamp', 'Name', 'Email', 'Message'];
  const row = [payload.timestamp, payload.name, payload.email, payload.message];
  const csvContent = `\uFEFF${headers.map(escapeCsvCell).join(',')}\r\n${row
    .map(escapeCsvCell)
    .join(',')}\r\n`;

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'pavan-portfolio-visitor-message.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function Contact() {
  const { ref, isVisible } = useReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [validatedPayload, setValidatedPayload] = useState(null);
  const [submitState, setSubmitState] = useState({ status: 'idle', errorMessage: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasWebhook = Boolean(EXCEL_WEBHOOK_URL && EXCEL_WEBHOOK_URL.trim());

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
    if (validatedPayload || submitState.status !== 'idle') {
      setValidatedPayload(null);
      setSubmitState({ status: 'idle', errorMessage: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedPayload(null);
      setSubmitState({ status: 'idle', errorMessage: '' });
      return;
    }

    const payload = {
      timestamp: new Date().toISOString(),
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    setErrors({});
    setValidatedPayload(payload);

    if (!hasWebhook) {
      setSubmitState({ status: 'needs_webhook', errorMessage: '' });
      return;
    }

    setSubmitState({ status: 'submitting', errorMessage: '' });

    try {
      const endpoint = EXCEL_WEBHOOK_URL.trim();
      const isSheetDb = endpoint.includes('sheetdb.io');

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: isSheetDb
          ? {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            }
          : {
              'Content-Type': 'text/plain;charset=utf-8',
            },
        body: JSON.stringify(
          isSheetDb
            ? {
                data: [
                  {
                    Timestamp: payload.timestamp,
                    Name: payload.name,
                    Email: payload.email,
                    Message: payload.message,
                  },
                ],
              }
            : payload
        ),
      });

      if (!response.ok) {
        throw new Error(`Spreadsheet endpoint returned HTTP ${response.status}.`);
      }

      setSubmitState({ status: 'saved', errorMessage: '' });
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitState({
        status: 'error',
        errorMessage: error instanceof Error ? error.message : 'Unable to reach spreadsheet endpoint.',
      });
    }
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
            {/* Left Heading, Direct Email & Excel Storage Info */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="space-y-4">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#EF4444]">
                  07 // Get In Touch
                </span>
                <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                  HAVE AN IDEA? LET&apos;S CONNECT.
                </h2>
                <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  Whether it&apos;s an interesting project idea, an opportunity to collaborate, or a developer
                  conversation — send a message below.
                </p>
              </div>

              <div className="space-y-4">
                {/* Direct Email Card */}
                <div className="glass-panel rounded-3xl p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#94A3B8]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="mt-2 inline-flex items-center gap-2.5 break-all font-display text-lg font-semibold text-white transition-colors hover:text-[#60A5FA]"
                  >
                    <MailIcon className="h-5 w-5 shrink-0 text-[#EF4444]" />
                    <span>{PERSONAL_INFO.email}</span>
                  </a>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB]/20 px-4 py-2 text-xs font-semibold text-[#60A5FA] transition-colors hover:bg-[#2563EB]/35 hover:text-white"
                    >
                      <span>Open Email App</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#EF4444]/60"
                    >
                      {copiedEmail ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5 text-[#3B82F6]" />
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

                {/* Spreadsheet / Excel Integration Status Card */}
                <div className="glass-panel rounded-3xl p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/35 bg-[#2563EB]/15 text-[#60A5FA]">
                      <TableIcon className="h-4 w-4" />
                    </span>
                    <div className="space-y-1">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white">
                        Excel / Sheet Log:{' '}
                        <span className={hasWebhook ? 'text-[#60A5FA]' : 'text-[#EF4444]'}>
                          {hasWebhook ? 'Connected' : 'Webhook Pending'}
                        </span>
                      </p>
                      <p className="text-xs leading-relaxed text-[#94A3B8]">
                        {hasWebhook
                          ? 'Submissions are sent directly to your configured Excel / Google Sheets webhook.'
                          : 'Configure EXCEL_WEBHOOK_URL (Google Apps Script / SheetDB) to auto-save visitor details to Excel, or export validated entries as .csv.'}
                      </p>
                    </div>
                  </div>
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
                      className="block font-mono text-xs uppercase tracking-wider text-white"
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
                      className={`mt-2 w-full rounded-xl border bg-[#06070B]/85 px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-[#EF4444] focus:border-[#EF4444]'
                          : 'border-white/15 focus:border-[#3B82F6]'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-[#EF4444]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-white"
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
                      className={`mt-2 w-full rounded-xl border bg-[#06070B]/85 px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-[#EF4444] focus:border-[#EF4444]'
                          : 'border-white/15 focus:border-[#3B82F6]'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-[#EF4444]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-white"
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
                    className={`mt-2 w-full resize-y rounded-xl border bg-[#06070B]/85 px-4 py-3 text-sm text-white placeholder-[#94A3B8]/60 transition-colors focus:outline-none ${
                      errors.message
                        ? 'border-[#EF4444] focus:border-[#EF4444]'
                        : 'border-white/15 focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-[#EF4444]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#EF4444] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_36px_rgba(239,68,68,0.55)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>
                      {submitState.status === 'submitting' ? 'Saving to Sheet...' : 'Send Message'}
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </button>

                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    Excel-ready logging • Client validation active
                  </p>
                </div>

                {/* Saved to Spreadsheet Confirmation (only after real 2xx response) */}
                {submitState.status === 'saved' && (
                  <div
                    role="status"
                    className="rounded-2xl border border-[#3B82F6]/50 bg-[#2563EB]/15 p-4 text-sm text-white"
                  >
                    <div className="flex items-start gap-3">
                      <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" />
                      <div className="space-y-1">
                        <p className="font-semibold">Message saved to spreadsheet!</p>
                        <p className="text-xs text-[#94A3B8]">
                          Your name, email, and message have been recorded.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Webhook Not Configured Yet or Network Error */}
                {(submitState.status === 'needs_webhook' || submitState.status === 'error') &&
                  validatedPayload && (
                    <div
                      role="status"
                      className="rounded-2xl border border-[#EF4444]/45 bg-[#EF4444]/10 p-4 text-sm text-white"
                    >
                      <div className="flex items-start gap-3">
                        <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#EF4444]" />
                        <div className="space-y-3">
                          <div>
                            <p className="font-semibold text-white">
                              {submitState.status === 'error'
                                ? 'Could not save to spreadsheet automatically'
                                : 'Form validated — Excel / Spreadsheet webhook URL not connected yet'}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                              {submitState.status === 'error'
                                ? `${submitState.errorMessage} You can still export this entry for Excel or send it via your email app.`
                                : 'Add your Google Apps Script / SheetDB URL to EXCEL_WEBHOOK_URL in src/data/portfolioData.js (see excel-integration/google-apps-script.js) to log submissions automatically. Meanwhile, you can download an Excel-ready CSV or send via email:'}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2.5">
                            <button
                              type="button"
                              onClick={() => downloadExcelCsv(validatedPayload)}
                              className="inline-flex items-center gap-2 rounded-xl border border-[#3B82F6]/50 bg-[#2563EB]/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]/35"
                            >
                              <DownloadIcon className="h-3.5 w-3.5 text-[#60A5FA]" />
                              <span>Download Excel (.csv)</span>
                            </button>

                            <a
                              href={mailtoHref}
                              className="inline-flex items-center gap-2 rounded-xl bg-[#EF4444] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DC2626]"
                            >
                              <MailIcon className="h-3.5 w-3.5" />
                              <span>Send via Email App</span>
                            </a>
                          </div>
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
