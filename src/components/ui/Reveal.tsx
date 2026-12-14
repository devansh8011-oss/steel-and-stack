import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, type Variants } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children into view once, when scrolled to. */
export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}> = ({ children, delay = 0, y = 28, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.8, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

const containerVariants: Variants = {
  hidden: {},
  show: (stagger: number = 0.09) => ({ transition: { staggerChildren: stagger } }),
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

/** Staggers the reveal of direct <StaggerItem> children. */
export const Stagger: React.FC<{
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}> = ({ children, className = '', stagger = 0.09 }) => (
  <motion.div
    variants={containerVariants}
    custom={stagger}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '-60px' }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <motion.div variants={itemVariants} className={className}>
    {children}
  </motion.div>
);

/** Reveals a heading word by word, each word sliding up from a mask. */
export const SplitWords: React.FC<{
  text: string;
  className?: string;
  delay?: number;
  highlight?: string[];
  highlightClassName?: string;
  /** Animate as soon as it mounts (for above-the-fold headings) instead of waiting to scroll into view. */
  immediate?: boolean;
  /** Slide words up out of a clipping mask (default), or simply fade them up with no clipping. */
  mask?: boolean;
}> = ({
  text,
  className = '',
  delay = 0,
  highlight = [],
  highlightClassName = 'text-gradient-orange',
  immediate = false,
  mask = true,
}) => {
  const words = text.split(' ');
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true } };
  const variants = mask
    ? { hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.9, ease: EASE } } }
    : {
        hidden: { y: '0.3em', opacity: 0 },
        show: { y: '0em', opacity: 1, transition: { duration: 0.7, ease: EASE } },
      };
  return (
    <motion.span
      className={className}
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: mask ? 0.06 : 0.08, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span
          key={i}
          className={mask ? 'inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em]' : 'inline-block'}
          aria-hidden="true"
        >
          <motion.span
            className={`inline-block will-change-transform ${highlight.includes(word) ? highlightClassName : ''}`}
            variants={variants}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

/** Small label + heading + optional lead, used to open each section. */
export const SectionHeading: React.FC<{
  eyebrow: string;
  title: string;
  highlight?: string[];
  lead?: string;
  align?: 'center' | 'left';
  className?: string;
}> = ({ eyebrow, title, highlight, lead, align = 'center', className = '' }) => (
  <div
    className={`${align === 'center' ? 'text-center mx-auto' : 'text-left'} max-w-3xl space-y-4 ${className}`}
  >
    <Reveal y={12}>
      <span
        className={`inline-flex items-center gap-2.5 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-brand-orange-600 dark:text-brand-orange-400`}
      >
        <span className="h-px w-6 bg-current opacity-70" />
        {eyebrow}
      </span>
    </Reveal>
    <h2 className="text-3xl sm:text-5xl font-bold text-slate-950 dark:text-white tracking-[-0.03em] font-display leading-[1.05]">
      <SplitWords text={title} highlight={highlight} />
    </h2>
    {lead && (
      <Reveal delay={0.15} y={16}>
        <p
          className={`text-sm sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed ${
            align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-xl'
          }`}
        >
          {lead}
        </p>
      </Reveal>
    )}
  </div>
);

/** Counts a number up from 0 when it scrolls into view. */
export const CountUp: React.FC<{
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}> = ({ to, prefix = '', suffix = '', decimals = 0, duration = 1.8, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
};
