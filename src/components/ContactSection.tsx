import { useState, useEffect, type FormEvent } from 'react';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/portfolioData';

interface ContactSectionProps {
  prefillSubject?: string;
}

const REQUEST_OPTIONS = [
  'Interview Invitation — Reels Editor',
  '24-Hour Raw Clip Test Edit',
  'Ongoing Part-Time Reels Editing',
  'TikTok / YouTube Shorts Batch',
];

export function ContactSection({ prefillSubject }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [requestType, setRequestType] = useState(REQUEST_OPTIONS[0]);
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{
    name: string;
    email: string;
    requestType: string;
    subject: string;
    details: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setRequestType('24-Hour Raw Clip Test Edit');
      setSubject(`Test edit style: ${prefillSubject}`);
      setSubmitted(null);
    }
  }, [prefillSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // Clipboard API may be restricted in sandboxed iframes
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDetails = details.trim();

    if (!trimmedName || !trimmedEmail || !trimmedDetails) {
      setError('Please include your name, email address, and a short note or clip link.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so I can reply promptly.');
      return;
    }

    setError('');
    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      requestType,
      subject: subject.trim() || requestType,
      details: trimmedDetails,
    });
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setDetails('');
    setError('');
    setSubmitted(null);
  };

  const buildMailtoHref = (payload: {
    name: string;
    email: string;
    requestType: string;
    subject: string;
    details: string;
  }) => {
    const body = `Hi Dave,\n\n${payload.details}\n\n—\n${payload.name}\n${payload.email}\nTopic: ${payload.requestType}`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      payload.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <section id="contact" className="bg-[#2a2e33] py-20 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left info column */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#a6afbc]">Direct Contact</p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-[#eef0f3] md:text-4xl">
                  Send a raw clip or schedule a quick call.
                </h2>
                <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-[#c4cbd4] md:text-[15px]">
                  Reviewing my application for Video Editor — Instagram Reels? Feel free to email
                  me directly with interview details or a sample raw clip for a 24-hour test edit.
                </p>

                <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
                  <div>
                    <p className="text-xs text-[#a6afbc]">Direct email</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="font-mono text-sm font-medium text-[#eef0f3] transition-colors hover:text-[#d9382c]"
                      >
                        {CONTACT_EMAIL}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-white/12 px-2.5 text-xs text-[#c4cbd4] transition-colors hover:border-white/25 hover:text-[#eef0f3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9382c]"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#eef0f3]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-[#a6afbc]">Target role</p>
                    <p className="mt-1 text-sm text-[#eef0f3]">
                      Short-Form Video Editor (Reels · TikTok · Shorts)
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#a6afbc]">Work preference</p>
                    <p className="mt-1 text-sm text-[#eef0f3]">
                      Remote · Part-time & flexible schedule ready
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#a6afbc]">Primary editing tools</p>
                    <p className="mt-1 text-sm text-[#eef0f3]">
                      CapCut · Adobe Premiere Pro
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right form column */}
            <div className="lg:col-span-7">
              <div className="rounded-sm border border-white/10 bg-[#32363c] p-7 md:p-9">
                {submitted ? (
                  <div className="py-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#d9382c] text-white">
                      <Check className="h-5 w-5" strokeWidth={2} />
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#eef0f3]">
                      Email draft ready for Dave
                    </h3>
                    <p className="mt-2.5 max-w-[48ch] text-sm leading-relaxed text-[#c4cbd4]">
                      Thanks, {submitted.name}. Click below to launch your email client addressed
                      directly to{' '}
                      <span className="font-mono text-[#eef0f3]">{CONTACT_EMAIL}</span> with your
                      message pre-filled.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                      <a
                        href={buildMailtoHref(submitted)}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm bg-[#d9382c] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#bf2e23]"
                      >
                        Send to {CONTACT_EMAIL}
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[42px] items-center rounded-sm border border-white/15 px-5 py-2.5 text-sm font-medium text-[#eef0f3] transition-colors hover:bg-white/5"
                      >
                        Write Another Note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-medium text-[#c4cbd4]"
                        >
                          Your name
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Hiring Team / Recruiter"
                          className="mt-2 block w-full rounded-sm border border-white/12 bg-[#2a2e33] px-3.5 py-2.5 text-sm text-[#eef0f3] placeholder-[#a6afbc]/60 transition-colors focus:border-[#d9382c] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs font-medium text-[#c4cbd4]"
                        >
                          Work email
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="hiring@company.com"
                          className="mt-2 block w-full rounded-sm border border-white/12 bg-[#2a2e33] px-3.5 py-2.5 text-sm text-[#eef0f3] placeholder-[#a6afbc]/60 transition-colors focus:border-[#d9382c] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-type"
                          className="block text-xs font-medium text-[#c4cbd4]"
                        >
                          Message type
                        </label>
                        <select
                          id="inquiry-type"
                          value={requestType}
                          onChange={(e) => setRequestType(e.target.value)}
                          className="mt-2 block w-full rounded-sm border border-white/12 bg-[#2a2e33] px-3.5 py-2.5 text-sm text-[#eef0f3] transition-colors focus:border-[#d9382c] focus:outline-none"
                        >
                          {REQUEST_OPTIONS.map((option) => (
                            <option key={option} value={option} className="bg-[#2a2e33]">
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-subject"
                          className="block text-xs font-medium text-[#c4cbd4]"
                        >
                          Subject / reference
                        </label>
                        <input
                          id="inquiry-subject"
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="e.g. Radenta — Video Editor Reels"
                          className="mt-2 block w-full rounded-sm border border-white/12 bg-[#2a2e33] px-3.5 py-2.5 text-sm text-[#eef0f3] placeholder-[#a6afbc]/60 transition-colors focus:border-[#d9382c] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-details"
                        className="block text-xs font-medium text-[#c4cbd4]"
                      >
                        Message or raw clip link
                      </label>
                      <textarea
                        id="inquiry-details"
                        rows={4}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Share interview timing, brand style reference, or a Google Drive link for a quick test edit."
                        className="mt-2 block w-full resize-y rounded-sm border border-white/12 bg-[#2a2e33] px-3.5 py-2.5 text-sm leading-relaxed text-[#eef0f3] placeholder-[#a6afbc]/60 transition-colors focus:border-[#d9382c] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-[#ff938b]">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <span className="text-xs text-[#a6afbc]">
                        Prepares an email directly to {CONTACT_EMAIL}
                      </span>
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#d9382c] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#bf2e23] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#32363c]"
                      >
                        Prepare Email
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet minimal footer */}
      <footer className="border-t border-white/10 bg-[#2a2e33] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 text-xs text-[#a6afbc] sm:flex-row sm:items-center md:px-10">
          <p>
            © {new Date().getFullYear()} Dave Bautista ·{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-mono transition-colors hover:text-[#eef0f3]"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
          <div className="flex items-center gap-6">
            <a href="#featured" className="transition-colors hover:text-[#eef0f3]">
              Intro Video
            </a>
            <a href="#work" className="transition-colors hover:text-[#eef0f3]">
              Sample Reels
            </a>
            <a href="#capabilities" className="transition-colors hover:text-[#eef0f3]">
              Workflow
            </a>
            <a href="#top" className="transition-colors hover:text-[#eef0f3]">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
