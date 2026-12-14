import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../../config/site';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useGoToQuote } from '../../utils/useGoToQuote';

const LEGAL_LINKS = [
  { to: '/terms', label: 'Terms' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/cookie-policy', label: 'Cookies' },
  { to: '/refund-policy', label: 'Refunds' },
];

export const Footer: React.FC = () => {
  const goToQuote = useGoToQuote();

  return (
    <footer className="dark relative bg-ink grain overflow-hidden text-slate-300">
      {/* Top hairline glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-orange-500/60 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-20 sm:pt-28 pb-28 sm:pb-10">
        {/* CTA row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-14 border-b border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand-orange-400">
              Have something in mind?
            </span>
            <h2 className="mt-4 text-4xl sm:text-6xl font-bold font-display tracking-[-0.03em] leading-[1.02] text-white">
              Let&apos;s build it <span className="text-gradient-orange">properly.</span>
            </h2>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={goToQuote}
              className="group whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange-500 hover:bg-brand-orange-600 px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_32px_-10px_rgba(234,88,12,0.9)] transition-colors"
            >
              Start a project
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 hover:border-white/30 bg-white/[0.03] hover:bg-white/[0.06] px-6 py-4 text-sm font-medium text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-brand-orange-400" />
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 text-sm">
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white p-1">
                <img src="/logo-mark.png" alt="" className="w-full h-full object-contain" width={32} height={32} loading="lazy" />
              </div>
              <span className="text-sm font-bold tracking-[0.14em] uppercase text-white font-display">
                Steel <span className="text-brand-orange-500">&amp;</span> Stack
              </span>
            </div>
            <p className="max-w-sm text-slate-400 leading-relaxed">
              Websites, custom software and connected hardware, built by the engineers you talk to.
            </p>
            <p className="text-slate-500 text-xs">{SITE_CONFIG.hours}</p>
          </div>

          <div className="space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500">Studio</span>
            <ul className="space-y-2">
              {SITE_CONFIG.navLinks.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <a href={`/${link.href}`} className="link-underline text-slate-300 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500">Legal</span>
            <ul className="space-y-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="link-underline text-slate-300 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Oversized wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="select-none font-display font-bold uppercase leading-none tracking-[-0.04em] text-[10.5vw] 2xl:text-[10rem] text-transparent bg-clip-text bg-gradient-to-b from-white/[0.14] to-white/[0.02] text-center whitespace-nowrap"
        >
          Steel &amp; Stack
        </motion.div>

        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© 2026 Steel &amp; Stack Studio. All rights reserved.</p>
          <p>Built in India · Shipping worldwide</p>
        </div>
      </div>
    </footer>
  );
};
