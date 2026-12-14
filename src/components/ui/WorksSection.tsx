import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../../config/site';
import { ArrowUpRight, CheckCircle2, Lock, Truck } from 'lucide-react';
import { SectionHeading, CountUp } from './Reveal';

type Work = (typeof SITE_CONFIG.works)[number];

const EASE = [0.22, 1, 0.36, 1] as const;

type BakeryCoverData = {
  background: string;
  ink: string;
  mark: string;
  name: string;
  kicker: string;
  tagline: string;
  badge: string;
  chips: string[];
};

type FreightCoverData = {
  mark: string;
  name: string;
  kicker: string;
  badge: string;
  headline: string;
  stats: { value: number; suffix: string; label: string }[];
};

const COVER_SHELL =
  'relative self-center w-full aspect-[4/3] sm:aspect-[16/11] overflow-hidden rounded-xl shadow-[0_24px_50px_-24px_rgba(15,23,42,0.45)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:shadow-[0_36px_70px_-28px_rgba(15,23,42,0.6)]';

const VisitBadge: React.FC = () => (
  <div className="absolute top-3 right-3 z-10 flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md pl-3.5 pr-1.5 py-1.5 text-xs font-medium text-slate-900 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
    Visit site
    <span className="w-6 h-6 rounded-full bg-brand-orange-500 text-white flex items-center justify-center">
      <ArrowUpRight className="w-3.5 h-3.5" />
    </span>
  </div>
);

/** Designed covers built from each client's logo, colours and words: sharp at any size, no screenshot needed. */
const BrandCover: React.FC<{ work: Work }> = ({ work }) => {
  const cover = work.cover as { kind: string } | undefined;
  if (cover?.kind === 'freight') return <FreightCover c={cover as unknown as FreightCoverData} />;
  return <BakeryCover c={cover as unknown as BakeryCoverData} />;
};

const BakeryCover: React.FC<{ c: BakeryCoverData }> = ({ c }) => {
  return (
    <div
      className={COVER_SHELL}
      style={{ backgroundColor: c.background, color: c.ink }}
      role="img"
      aria-label={`${c.name}: ${c.kicker}. ${c.tagline}`}
    >
      {/* Polka-dot texture that drifts on hover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.08] transition-[background-position] duration-[2.5s] ease-out [background-position:0_0] group-hover:[background-position:22px_22px]"
        style={{ backgroundImage: `radial-gradient(${c.ink} 1.6px, transparent 1.8px)`, backgroundSize: '22px 22px' }}
      />
      {/* Soft depth */}
      <div aria-hidden="true" className="absolute -top-1/3 -right-1/4 w-2/3 h-2/3 rounded-full blur-3xl opacity-[0.10]" style={{ backgroundColor: c.ink }} />
      <div aria-hidden="true" className="absolute -bottom-1/3 -left-1/4 w-2/3 h-2/3 rounded-full blur-3xl opacity-[0.07]" style={{ backgroundColor: c.ink }} />
      <div aria-hidden="true" className="absolute inset-0" style={{ background: `radial-gradient(ellipse at center, ${c.background} 25%, transparent 70%)` }} />

      {/* Badge */}
      <motion.span
        initial={{ opacity: 0, y: -8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
        className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-1.5 rounded-full border bg-white/70 backdrop-blur px-2.5 py-1 text-[10px] sm:text-[11px] font-medium"
        style={{ borderColor: `${c.ink}22` }}
      >
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c.ink }} />
        {c.badge}
      </motion.span>

      {/* Centre piece */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6 gap-2 sm:gap-3">
        <motion.img
          src={c.mark}
          alt=""
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 110, damping: 14, delay: 0.1 }}
          className="h-14 sm:h-20 w-auto drop-shadow-[0_10px_18px_rgba(78,36,12,0.18)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
          className="space-y-1.5"
        >
          <p className="font-serif font-bold uppercase tracking-[0.1em] text-2xl sm:text-[2rem] leading-none">{c.name}</p>
          <p className="flex items-center justify-center gap-2 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] opacity-80">
            <span className="h-px w-5 sm:w-8" style={{ backgroundColor: c.ink }} />
            {c.kicker}
            <span className="h-px w-5 sm:w-8" style={{ backgroundColor: c.ink }} />
          </p>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif italic text-sm sm:text-base"
        >
          &ldquo;{c.tagline}&rdquo;
        </motion.p>

        {/* Menu chips */}
        <div className="hidden sm:flex flex-wrap justify-center gap-1.5 mt-2">
          {c.chips.map((chip, i) => (
            <motion.span
              key={chip}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.08, ease: EASE }}
              className="rounded-lg border bg-white px-2.5 py-1 font-serif text-[11px] font-semibold shadow-[0_4px_12px_-6px_rgba(78,36,12,0.25)] transition-transform duration-500 group-hover:-translate-y-0.5"
              style={{ borderColor: `${c.ink}1A`, transitionDelay: `${i * 40}ms` }}
            >
              {chip}
            </motion.span>
          ))}
        </div>
      </div>

      <VisitBadge />
    </div>
  );
};

/** Freight cover: navy-to-sky gradient, logo, headline, key numbers and a live shipment-tracking panel. */
const FreightCover: React.FC<{ c: FreightCoverData }> = ({ c }) => {
  const AMBER = '#F4A53B';
  return (
    <div
      className={COVER_SHELL}
      style={{ background: 'linear-gradient(155deg, #0A2550 0%, #123B70 55%, #1F5B97 100%)' }}
      role="img"
      aria-label={`${c.name} ${c.kicker}: ${c.headline} ${c.stats.map((s) => `${s.value}${s.suffix} ${s.label}`).join(', ')}.`}
    >
      {/* Faint map grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div aria-hidden="true" className="absolute -bottom-1/3 -right-1/4 w-2/3 h-2/3 rounded-full blur-3xl opacity-30 bg-[#117DD6]" />

      {/* Live tracking panel: a truck moves through the delivery stages */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
        className="hidden sm:block absolute right-5 top-[4.25rem] w-[46%] max-w-[250px] rounded-2xl border border-white/15 bg-white/[0.08] backdrop-blur-xl p-4 text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-[11px] font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ backgroundColor: AMBER }}>
              <Truck className="h-3.5 w-3.5 text-[#0A2550]" />
            </span>
            Shipment in transit
          </span>
          <span className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/70">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full animate-ping" style={{ backgroundColor: AMBER }} />
              <span className="relative h-1.5 w-1.5 rounded-full" style={{ backgroundColor: AMBER }} />
            </span>
            Live
          </span>
        </div>

        {/* Progress track */}
        <div className="relative mt-5 mb-2 h-1 rounded-full bg-white/15">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ backgroundColor: AMBER }}
            animate={{ width: ['6%', '100%', '100%'] }}
            transition={{ duration: 4.5, times: [0, 0.8, 1], ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.6 }}
          />
          {[0, 50, 100].map((pos) => (
            <span
              key={pos}
              className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#123B70] bg-white"
              style={{ left: `${pos}%` }}
            />
          ))}
          <motion.span
            className="absolute top-1/2 -translate-x-1/2 -translate-y-[130%]"
            animate={{ left: ['6%', '100%', '100%'] }}
            transition={{ duration: 4.5, times: [0, 0.8, 1], ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.6 }}
          >
            <Truck className="h-4 w-4" style={{ color: AMBER }} />
          </motion.span>
        </div>
        <div className="flex justify-between text-[9px] text-white/60">
          <span>Picked up</span>
          <span>In transit</span>
          <span>Delivered</span>
        </div>

        <div className="mt-3 flex items-center gap-1.5 border-t border-white/10 pt-2.5 text-[10px] text-white/80">
          <CheckCircle2 className="h-3.5 w-3.5" style={{ color: AMBER }} />
          Tracked end-to-end, on schedule
        </div>
      </motion.div>

      <div className="relative h-full flex flex-col justify-between p-5 sm:p-7 text-white">
        {/* Logo lockup, like the site's header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex items-center gap-3"
        >
          <span className="flex items-center justify-center rounded-xl bg-white w-12 h-10 sm:w-14 sm:h-11 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-3 group-hover:scale-105">
            <img src={c.mark} alt="" className="w-9 sm:w-10 h-auto" loading="lazy" decoding="async" />
          </span>
          <span className="leading-none">
            <span className="block text-base sm:text-lg font-bold tracking-tight">{c.name}</span>
            <span className="block mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: AMBER }}>
              {c.kicker}
            </span>
          </span>
        </motion.div>

        <div className="space-y-3 sm:space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="hidden sm:inline-flex items-center rounded-md bg-[#0A1E3F]/70 border border-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]"
            style={{ color: AMBER }}
          >
            {c.badge}
          </motion.span>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="max-w-[17ch] text-xl sm:text-[1.7rem] font-bold leading-[1.1] tracking-tight"
          >
            {c.headline}
          </motion.p>

          {/* Key numbers */}
          <div className="flex gap-2 sm:gap-3">
            {c.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.45 + i * 0.1, ease: EASE }}
                className="rounded-xl border border-white/15 bg-white/[0.08] backdrop-blur-md px-3 py-2 sm:px-4 sm:py-2.5 transition-transform duration-500 group-hover:-translate-y-0.5"
              >
                <CountUp to={stat.value} suffix={stat.suffix} className="block text-lg sm:text-2xl font-bold leading-none" />
                <span className="block mt-1 text-[10px] sm:text-[11px] text-white/70">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <VisitBadge />
    </div>
  );
};

const WorkCard: React.FC<{ work: Work; index: number; featured?: boolean }> = ({ work, index, featured }) => (
  <motion.a
    href={work.url}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.9, delay: featured ? 0 : index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    className={`group grid grid-cols-1 items-stretch gap-5 lg:gap-6 ${
      featured ? 'lg:col-span-2 lg:grid-cols-[1.45fr_1fr]' : 'grid-rows-[auto_1fr]'
    }`}
  >
    {/* Branded cover where one is set up, otherwise the screenshot in a browser window */}
    {work.cover ? (
      <BrandCover work={work} />
    ) : (
      <div className="relative self-center w-full overflow-hidden rounded-xl shadow-[0_24px_50px_-24px_rgba(15,23,42,0.45)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:shadow-[0_36px_70px_-28px_rgba(15,23,42,0.6)]">
        {/* Window bar */}
        <div className="flex items-center gap-3 bg-[#0F1420] px-3.5 h-8 sm:h-9">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex-1 flex justify-center">
            <span className="flex max-w-full items-center gap-1.5 truncate rounded-md bg-white/[0.06] px-3 py-0.5 font-mono text-[10px] sm:text-[11px] text-slate-400">
              <Lock className="w-2.5 h-2.5 flex-shrink-0" aria-hidden="true" />
              {work.url.replace(/^https?:\/\//, '')}
            </span>
          </div>
          <span className="w-[42px]" aria-hidden="true" />
        </div>

        {/* Page */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
          <img
            src={work.image}
            alt={work.imageAlt}
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            loading={featured ? 'eager' : 'lazy'}
            decoding="async"
            width={work.imageSize[0]}
            height={work.imageSize[1]}
            sizes={featured ? '(min-width: 1024px) 62vw, 100vw' : '(min-width: 1024px) 50vw, 100vw'}
          />

          {/* Floating "visit" badge */}
          <div className="absolute top-3 right-3 flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md pl-3.5 pr-1.5 py-1.5 text-xs font-medium text-slate-900 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            Visit site
            <span className="w-6 h-6 rounded-full bg-brand-orange-500 text-white flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    )}

    {/* Details */}
    <div className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-900/[0.08] dark:border-white/10 bg-white dark:bg-[#0C111D] p-6 sm:p-8 transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-25px_rgba(15,23,42,0.3)] dark:group-hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.8)]">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-brand-orange-600 dark:text-brand-orange-400">
            {work.category}
          </span>
          <span className="font-mono text-xs text-slate-400">0{index + 1}</span>
        </div>
        <h3
          className={`font-display font-semibold tracking-tight text-slate-950 dark:text-white ${
            featured ? 'text-3xl sm:text-4xl' : 'text-2xl'
          }`}
        >
          {work.title}
        </h3>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">{work.oneLiner}</p>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {work.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2.5 py-1 rounded-full bg-slate-900/[0.04] dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 border border-slate-900/[0.06] dark:border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="flex-shrink-0 w-11 h-11 rounded-full border border-slate-900/10 dark:border-white/15 flex items-center justify-center text-slate-900 dark:text-white transition-all duration-500 group-hover:bg-brand-orange-500 group-hover:border-brand-orange-500 group-hover:text-white group-hover:rotate-45">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </div>
  </motion.a>
);

export const WorksSection: React.FC = () => {
  const [featured, ...rest] = SITE_CONFIG.works;

  return (
    <div className="space-y-14 sm:space-y-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <SectionHeading
          align="left"
          eyebrow="Selected work"
          title="Recent launches"
          highlight={['launches']}
          lead="Real commercial websites, built fast and designed with intent."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-10 sm:gap-y-14">
        {featured && <WorkCard work={featured} index={0} featured />}
        {rest.map((work, i) => (
          <WorkCard key={work.id} work={work} index={i + 1} />
        ))}
      </div>
    </div>
  );
};
