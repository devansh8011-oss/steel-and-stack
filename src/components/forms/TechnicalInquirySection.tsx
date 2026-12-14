import React, { useState } from 'react';
import { Mail, Clock, ShieldCheck, Send, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { SectionHeading, Reveal } from '../ui/Reveal';
import { checkRateLimit, validateTextLimits } from '../../utils/rateLimiter';

interface FormState {
  success: boolean;
  message?: string;
  errors?: Record<string, string>;
}

const initialState: FormState = {
  success: false,
};

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-brand-orange-500 to-brand-orange-600 hover:from-brand-orange-600 hover:to-brand-orange-700 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_10px_25px_-5px_rgba(234,88,12,0.4)] hover:shadow-[0_14px_28px_-5px_rgba(234,88,12,0.5)] transition-all"
    >
      {pending ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>Sending Your Inquiry...</span>
        </>
      ) : (
        <>
          <span>Send Project Inquiry</span>
          <Send className="w-4 h-4 ml-1" />
        </>
      )}
    </button>
  );
}

async function submitInquiryAction(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const honeypot = formData.get('_gotcha') as string;
  if (honeypot) {
    return { success: true, message: 'Message received.' };
  }

  const name = (formData.get('name') as string)?.trim() || '';
  const email = (formData.get('email') as string)?.trim() || '';
  const message = (formData.get('message') as string)?.trim() || '';

  // Rate limiting: 4 submissions per 10 minutes
  const rateCheck = checkRateLimit('contact_form', 4, 600_000);
  if (!rateCheck.allowed) {
    return {
      success: false,
      message: `Submission limit: ${rateCheck.reason || 'Please wait a few minutes before submitting another inquiry.'}`,
    };
  }

  const errors: Record<string, string> = {};

  if (!name || name.length < 2) {
    errors.name = 'Please provide your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  // Word & Token limit verification (5 to 500 words)
  const textLimits = validateTextLimits(message, {
    minWords: 3,
    maxWords: 500,
    maxTokens: 750,
    maxChars: 3000,
  });

  if (!textLimits.valid) {
    errors.message = textLimits.error || 'Please provide a project brief between 3 and 500 words.';
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        phone: 'Direct Inquiry Form',
        projectType: 'Website / Software / Hardware Project',
        budget: 'Open for evaluation',
        message,
      }),
    });

    const result = await response.json().catch(() => null);

    if (response.ok && result?.success) {
      return {
        success: true,
        message: 'Thank you! Your message has been received. Our team will review your project and get back to you within 24 hours.',
      };
    } else {
      return {
        success: false,
        message: result?.error || 'Failed to send message. Please email contact@steelandstack.com directly.',
      };
    }
  } catch (err: any) {
    return {
      success: false,
      message: err?.message || 'Network error sending message.',
    };
  }
}

export const TechnicalInquirySection: React.FC = () => {
  const [state, setState] = useState<FormState>(initialState);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    try {
      const formData = new FormData(e.currentTarget);
      const res = await submitInquiryAction(state, formData);
      setState(res);
    } catch (err: any) {
      setState({
        success: false,
        message: err?.message || 'Failed to submit inquiry. Please try again or email us directly.',
      });
    } finally {
      setIsPending(false);
    }
  };

  const handleReset = () => {
    setState({ success: false });
  };

  return (
    <div id="contact" className="w-full relative">
      <div id="quote-terminal" className="absolute -top-24 left-0 w-1 h-1 pointer-events-none opacity-0" />

      <SectionHeading
        eyebrow="Get in touch"
        title="Let's build something great together."
        highlight={['great']}
        lead="Talk directly to the builders. Clear timelines, transparent pricing, no sales fluff."
        className="mb-14 sm:mb-16"
      />

      <Reveal className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-5 rounded-3xl overflow-hidden border border-slate-900/[0.08] dark:border-white/10 shadow-[0_40px_80px_-50px_rgba(15,23,42,0.5)]">
        {/* Left panel: charcoal in both themes */}
        <div className="dark relative md:col-span-2 bg-ink grain p-7 sm:p-10 flex flex-col justify-between overflow-hidden">
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-brand-orange-500/20 blur-[90px] animate-drift pointer-events-none" />
          <div className="relative z-10 space-y-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight font-display">
                Tell us about your project
              </h3>
              <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                A website, a web app or a piece of smart hardware: send the brief and we&apos;ll reply with a clear plan and a fixed quote within 24 hours.
              </p>
            </div>

            <div className="space-y-5">
              <a href={`mailto:${SITE_CONFIG.email}`} className="group flex items-center gap-4">
                <span className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-brand-orange-400 flex-shrink-0 transition-colors group-hover:bg-brand-orange-500 group-hover:text-white">
                  <Mail className="w-5 h-5" />
                </span>
                <span className="min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 block">Email</span>
                  <span className="text-sm font-medium text-white truncate block">{SITE_CONFIG.email}</span>
                </span>
              </a>
              <div className="flex items-center gap-4">
                <span className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-brand-orange-400 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <span>
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 block">Response time</span>
                  <span className="text-sm font-medium text-white block">Within 24 hours</span>
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-8 mt-10 border-t border-white/10 flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-brand-orange-400 flex-shrink-0" />
            <span>100% ownership · NDA protected · Pan-India &amp; global</span>
          </div>
        </div>

        {/* Right Card: Technical Inquiry Form */}
        <div className="md:col-span-3 bg-white dark:bg-[#0C111D] p-7 sm:p-10 flex flex-col justify-between">
          {state.success ? (
            <div className="my-auto py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-black text-slate-900 dark:text-white font-display">
                Message Sent Successfully
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto font-sans leading-relaxed">
                {state.message}
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="py-2.5 px-6 rounded-full border border-slate-300 dark:border-slate-700 hover:border-brand-orange-500 hover:text-brand-orange-600 text-xs font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 transition-colors shadow-xs"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col justify-between">
              {/* Spam Honeypot */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                style={{ display: 'none' }}
              />

              <div className="space-y-4">
                {/* Field 1: YOUR NAME */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[13px] font-medium text-slate-800 dark:text-slate-200 mb-2"
                  >
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g., Alex Mercer"
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#FBFAF8] dark:bg-[#090D16] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-all font-sans"
                  />
                  {state.errors?.name && (
                    <p className="text-xs text-rose-600 mt-1 font-mono">{state.errors.name}</p>
                  )}
                </div>

                {/* Field 2: WORK EMAIL */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[13px] font-medium text-slate-800 dark:text-slate-200 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#FBFAF8] dark:bg-[#090D16] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-all font-sans"
                  />
                  {state.errors?.email && (
                    <p className="text-xs text-rose-600 mt-1 font-mono">{state.errors.email}</p>
                  )}
                </div>

                {/* Field 3: PROJECT REQUIREMENTS / BRIEF */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-[13px] font-medium text-slate-800 dark:text-slate-200 mb-2"
                  >
                    What do you need built?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us what you'd like to build (e.g. a modern business website, an internal customer portal, or smart hardware)..."
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#FBFAF8] dark:bg-[#090D16] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-brand-orange-500 focus:ring-2 focus:ring-brand-orange-500/20 transition-all font-sans resize-none"
                  />
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 dark:text-slate-500 mt-1.5 px-0.5">
                    <span>Rate Limited: 4 submissions / 10m</span>
                    <span>Max: 500 words (~750 tokens)</span>
                  </div>
                  {state.errors?.message && (
                    <p className="text-xs text-rose-600 mt-1 font-mono">{state.errors.message}</p>
                  )}
                </div>
              </div>

              {state.message && !state.success && (
                <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl text-xs text-rose-700 dark:text-rose-400 font-mono">
                  {state.message}
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <SubmitButton pending={isPending} />
              </div>
            </form>
          )}
        </div>
      </div>
      </Reveal>
    </div>
  );
};
