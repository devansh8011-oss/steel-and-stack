import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Globe, Zap, Cpu, ArrowRight, Check } from 'lucide-react';
import { useGoToQuote } from '../../utils/useGoToQuote';
import { SectionHeading, Stagger, StaggerItem, Reveal } from './Reveal';

interface ServiceTrack {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const SERVICES_TRACKS: ServiceTrack[] = [
  {
    id: 'web-platforms',
    title: 'Business websites',
    description:
      'Company sites and landing pages that open instantly on phones and turn visitors into enquiries.',
    tags: ['Mobile-first design', 'Sub-1s load', 'SEO ready', 'Lead capture'],
    icon: Globe,
  },
  {
    id: 'saas-apps',
    title: 'Web apps & portals',
    description:
      'Customer dashboards, internal tools and booking or payment systems shaped around how your business runs.',
    tags: ['User accounts', 'Online payments', 'Dashboards', 'Email alerts'],
    icon: Zap,
  },
  {
    id: 'hardware-iot',
    title: 'Connected hardware',
    description:
      'Custom electronics, smart sensors and working prototypes, designed, programmed and tested for real use.',
    tags: ['Wi-Fi & Bluetooth', 'Sensors', 'Motor control', 'Prototypes'],
    icon: Cpu,
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & plan',
    timeframe: '24–48 hours',
    summary: 'We scope your goals and send a fixed-price quote with a dated milestone plan.',
  },
  {
    step: '02',
    title: 'Build & weekly demos',
    timeframe: 'Active build',
    summary: 'Weekly video walkthroughs and a private preview link you can test anytime.',
  },
  {
    step: '03',
    title: 'Test & polish',
    timeframe: 'Review',
    summary: 'Checked across phones and laptops for speed, layout, spam protection and SEO.',
  },
  {
    step: '04',
    title: 'Launch & handover',
    timeframe: 'Launch day',
    summary: 'Live on your domain with SSL, and every file, key and line of code handed to you.',
  },
];

/** Card with a soft orange spotlight that follows the cursor. */
const SpotlightCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });
  const background = useTransform(
    [sx, sy],
    ([lx, ly]) => `radial-gradient(320px circle at ${lx}px ${ly}px, rgba(249,115,22,0.14), transparent 70%)`
  );

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        x.set(-200);
        y.set(-200);
      }}
      className={`group relative overflow-hidden rounded-3xl border border-slate-900/[0.08] dark:border-white/10 bg-white dark:bg-[#0C111D] transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-orange-500/40 hover:shadow-[0_30px_60px_-30px_rgba(234,88,12,0.45)] ${className}`}
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background }} />
      <div className="relative h-full">{children}</div>
    </div>
  );
};

export const ServicesProcessSection: React.FC = () => {
  const goToQuote = useGoToQuote();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 85%', 'end 55%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div id="process" className="space-y-20 sm:space-y-28">
      <div className="space-y-14">
        <SectionHeading
          eyebrow="What we build"
          title="Websites, software & smart hardware"
          highlight={['smart', 'hardware']}
          lead="Three disciplines under one roof, built transparently with direct communication."
        />

        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6" stagger={0.12}>
          {SERVICES_TRACKS.map((track, i) => {
            const Icon = track.icon;
            return (
              <StaggerItem key={track.id} className="h-full">
                <SpotlightCard className="h-full">
                  <div className="flex h-full flex-col p-7 sm:p-8">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-brand-orange-500/10 border border-brand-orange-500/20 text-brand-orange-600 dark:text-brand-orange-400 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-6deg]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-slate-400">0{i + 1}</span>
                    </div>
                    <h3 className="mt-10 text-2xl font-semibold font-display tracking-tight text-slate-950 dark:text-white">
                      {track.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
                      {track.description}
                    </p>
                    <ul className="mt-8 pt-6 border-t border-slate-900/[0.06] dark:border-white/10 grid grid-cols-2 gap-y-2.5 gap-x-3 text-[13px] text-slate-700 dark:text-slate-300">
                      {track.tags.map((tag) => (
                        <li key={tag} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-brand-orange-500 flex-shrink-0" />
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      {/* Process timeline */}
      <div className="space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="How we work"
            title="Four clear steps, zero surprises"
            highlight={['zero', 'surprises']}
          />
          <Reveal delay={0.2}>
            <button
              type="button"
              onClick={goToQuote}
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-900/10 dark:border-white/15 bg-white dark:bg-white/[0.04] hover:border-brand-orange-500/50 px-5 py-3 text-sm font-medium text-slate-900 dark:text-white transition-colors"
            >
              Discuss your project
              <ArrowRight className="w-4 h-4 text-brand-orange-500 transition-transform group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>

        <div ref={timelineRef} className="relative">
          {/* Track + progress line (horizontal on large screens, vertical below) */}
          <div className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-slate-900/10 dark:bg-white/10" />
          <motion.div
            style={{ scaleX: lineScale }}
            className="hidden lg:block absolute top-6 left-6 right-6 h-px origin-left bg-gradient-to-r from-brand-orange-600 to-amber-400"
          />
          <div className="lg:hidden absolute top-6 bottom-6 left-6 w-px bg-slate-900/10 dark:bg-white/10" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="lg:hidden absolute top-6 bottom-6 left-6 w-px origin-top bg-gradient-to-b from-brand-orange-600 to-amber-400"
          />

          <Stagger className="relative grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8" stagger={0.15}>
            {PROCESS_STEPS.map((step) => (
              <StaggerItem key={step.step} className="relative pl-20 lg:pl-0">
                <div className="absolute left-0 top-0 lg:static w-12 h-12 rounded-full bg-[#F3F2EF] dark:bg-[#0C111D] border border-brand-orange-500/40 flex items-center justify-center font-mono text-sm font-semibold text-brand-orange-600 dark:text-brand-orange-400 shadow-[0_0_0_6px_#F3F2EF] dark:shadow-[0_0_0_6px_#0C111D]">
                  {step.step}
                </div>
                <div className="lg:mt-8">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-slate-500">
                    {step.timeframe}
                  </span>
                  <h4 className="mt-2 text-lg font-semibold font-display text-slate-950 dark:text-white">{step.title}</h4>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{step.summary}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </div>
  );
};
