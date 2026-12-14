import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MetaTags } from '../components/seo/MetaTags';
import { openAIChat } from '../services/chatEvents';
import { ArrowLeft, ArrowUpRight, Home, MessageCircle } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const DESTINATIONS = [
  { title: 'Our work', body: 'Websites we have launched', href: '/#works' },
  { title: 'What we build', body: 'Websites, apps and devices', href: '/#capabilities' },
  { title: 'Pricing', body: 'Fixed prices from ₹9,999', href: '/#pricing' },
  { title: 'Get a quote', body: 'Reply within 24 hours', href: '/#contact' },
];

const Digit: React.FC<{ children: React.ReactNode; delay: number }> = ({ children, delay }) => (
  <motion.span
    initial={{ y: 80, opacity: 0, rotate: -8 }}
    animate={{ y: 0, opacity: 1, rotate: 0 }}
    transition={{ type: 'spring', stiffness: 120, damping: 14, delay }}
    className="inline-block text-gradient-orange"
  >
    {children}
  </motion.span>
);

export const NotFound: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // The big 404 leans gently toward the cursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 20 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 20 });

  return (
    <>
      <MetaTags
        title="404: Page Not Found | Steel & Stack"
        description="The page you were looking for could not be found. Head back to Steel & Stack's work, services, pricing or quote form."
        canonicalPath="/404"
        noindex={true}
      />

      <section
        className="dark relative overflow-hidden bg-ink grain min-h-[calc(100svh-7rem)] flex items-center"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
      >
        <div className="absolute inset-0 bg-light-grid bg-grid-fade pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[620px] h-[420px] rounded-full bg-brand-orange-600/20 blur-[140px] animate-drift pointer-events-none" />

        <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-24 text-center">
          {/* Big animated 404 */}
          <div style={{ perspective: 900 }} aria-hidden="true">
            <motion.div
              style={{ rotateX, rotateY }}
              className="select-none font-display font-bold leading-none tracking-[-0.06em] text-[9rem] sm:text-[13rem] lg:text-[15rem]"
            >
              <span className="inline-block animate-float-slow">
                <Digit delay={0.05}>4</Digit>
                <Digit delay={0.15}>0</Digit>
                <Digit delay={0.25}>4</Digit>
              </span>
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
            className="mt-2 text-3xl sm:text-5xl font-bold font-display tracking-[-0.03em] text-white"
          >
            This page doesn&apos;t exist
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
            className="mt-4 max-w-md mx-auto text-base text-slate-400 leading-relaxed"
          >
            The link may be broken or the page may have moved. Here are some places to go instead.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-5 inline-flex max-w-full items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-400"
          >
            <span className="truncate">{pathname}</span>
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3"
          >
            <Link
              to="/"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange-500 hover:bg-brand-orange-600 px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_40px_-12px_rgba(234,88,12,0.9)] transition-colors"
            >
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/25 blur-md opacity-0 group-hover:opacity-100 group-hover:animate-shine" />
              <Home className="relative w-4 h-4" />
              <span className="relative">Back to home</span>
            </Link>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/25 px-7 py-4 text-sm font-medium text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              Go back
            </button>
          </motion.div>

          {/* Quick links */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            {DESTINATIONS.map((dest, i) => (
              <motion.div
                key={dest.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + i * 0.07, ease: EASE }}
              >
                <Link
                  to={dest.href}
                  className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange-500/50 hover:bg-white/[0.06]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{dest.title}</span>
                    <ArrowUpRight className="w-4 h-4 flex-shrink-0 text-slate-500 transition-all duration-300 group-hover:text-brand-orange-400 group-hover:rotate-45" />
                  </div>
                  <span className="text-xs text-slate-400">{dest.body}</span>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            onClick={() => openAIChat(`I couldn't find the page ${pathname}. Can you help me find what I'm looking for?`)}
            className="mt-10 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-brand-orange-400" />
            <span className="link-underline">Not sure where to go? Ask our assistant</span>
          </motion.button>
        </div>
      </section>
    </>
  );
};
