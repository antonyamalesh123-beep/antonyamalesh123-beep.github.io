import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

/**
 * Section 10 — Contact Section.
 * Never fakes message delivery when no backend/email endpoint is configured;
 * instead provides validated inquiry drafting + one-click clipboard copy + social links.
 */
export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [draftReady, setDraftReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const emailLink = PORTFOLIO_DATA.socials.find((s) => s.id === 'email');

  const formattedDraft = `To: Antony Amalesh J\nFrom: ${name || '[Your Name]'} (${email || '[Your Email]'})\nSubject: ${subject || 'Portfolio Inquiry'}\n\n${message}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !email.includes('@') || message.trim().length < 10) {
      setErrorMsg('Please enter your name, a valid email address, and a brief message (10+ characters).');
      return;
    }
    setErrorMsg('');
    setDraftReady(true);
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(formattedDraft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setErrorMsg('Clipboard access was denied; you can select and copy the preview below.');
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-slate-100/60 py-16 dark:border-[#1D3557]/70 dark:bg-[#050F1E]/85 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#155EEF] dark:text-[#38BDF8]">
            09 // Get In Touch
          </span>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#071426] dark:text-white sm:text-3xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-2 text-base font-medium text-slate-700 dark:text-[#E5E7EB]">
            &ldquo;{PORTFOLIO_DATA.profile.contactBannerMessage}&rdquo;
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            {PORTFOLIO_DATA.socials.map((social) => {
              const Icon =
                social.id === 'github'
                  ? GitHubIcon
                  : social.id === 'linkedin'
                    ? LinkedInIcon
                    : Mail;

              return (
                <div
                  key={social.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-[#1D3557] dark:bg-[#0B1B33]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#155EEF]/10 text-[#155EEF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="font-display text-sm font-bold text-[#071426] dark:text-white">
                          {social.label}
                        </div>
                        <div className="mt-0.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                          {social.displayValue}
                        </div>
                      </div>
                    </div>

                    {social.href ? (
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#155EEF] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1249C4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                      >
                        <span>Open</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="rounded-md bg-amber-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                        Editable
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#1D3557] dark:bg-[#0B1B33]">
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#155EEF] dark:text-[#38BDF8]" />
                <div>
                  <strong className="text-[#071426] dark:text-white">Honest Delivery Notice:</strong>{' '}
                  No backend mail server is attached to this static site yet. Use the inquiry composer
                  to prepare and copy a structured message for LinkedIn, or configure an email address
                  or Formspree endpoint in{' '}
                  <code className="rounded bg-slate-100 px-1 py-0.5 dark:bg-[#071426]">
                    src/data/portfolioData.ts
                  </code>
                  .
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Composer */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-[#1D3557] dark:bg-[#0B1B33] sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-[#1D3557]">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-[#155EEF] dark:text-[#38BDF8]" />
                <h3 className="font-display text-lg font-bold text-[#071426] dark:text-white">
                  Inquiry Composer
                </h3>
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Static-Safe Mode
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter / Engineer Name"
                    required
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-slate-400 focus:border-[#155EEF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 dark:border-[#24426B] dark:bg-[#071426] dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    required
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-slate-400 focus:border-[#155EEF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 dark:border-[#24426B] dark:bg-[#071426] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Topic / Opportunity
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship, Embedded/IoT Collaboration, Software Project"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-slate-400 focus:border-[#155EEF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 dark:border-[#24426B] dark:bg-[#071426] dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your project, role, or engineering inquiry..."
                  required
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#071426] placeholder:text-slate-400 focus:border-[#155EEF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30 dark:border-[#24426B] dark:bg-[#071426] dark:text-white"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/10 px-4 py-2.5 text-xs font-medium text-[#EF4444]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#155EEF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1249C4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <span>Prepare Inquiry</span>
                </button>

                {emailLink?.href && (
                  <a
                    href={`${emailLink.href}?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(formattedDraft)}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:border-[#24426B] dark:text-slate-200"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open Email Client</span>
                  </a>
                )}
              </div>
            </form>

            {draftReady && (
              <div className="mt-6 rounded-xl border border-[#155EEF]/35 bg-[#155EEF]/5 p-4 dark:border-[#38BDF8]/35 dark:bg-[#071426]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#155EEF] dark:text-[#38BDF8]">
                    Formatted Message Ready (No Backend Configured — Copy to Send via LinkedIn)
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#155EEF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1249C4]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                  </button>
                </div>
                <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-white p-3 font-mono text-xs text-slate-700 dark:bg-[#0B1B33] dark:text-slate-200">
                  {formattedDraft}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
