import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { MetaTags } from '../components/seo/MetaTags';
import { TrustedBy } from '../components/ui/TrustedBy';
import { PricingSection } from '../components/ui/PricingSection';
import { TestimonialsSection } from '../components/ui/TestimonialsSection';
import { WorksSection } from '../components/ui/WorksSection';
import { ServicesProcessSection } from '../components/ui/ServicesProcessSection';
import { TechnicalInquirySection } from '../components/forms/TechnicalInquirySection';
import { useGoToQuote } from '../utils/useGoToQuote';
import { rememberSpot } from '../utils/sectionJump';
import GradientASCII from '../components/ui/GradientASCII/GradientASCII';
import { CountUp, SectionHeading, SplitWords, Stagger, StaggerItem } from '../components/ui/Reveal';
import { ArrowRight, ArrowDown, Users, Rocket, Fingerprint, Clock } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const PRINCIPLES = [
  {
    icon: Users,
    title: 'Direct collaboration',
    body: 'No account managers in the middle. You talk to the engineers building your product.',
  },
  {
    icon: Rocket,
    title: 'Built for speed',
    body: 'Pages that open instantly on any phone, so customers stay and Google ranks you higher.',
  },
  {
    icon: Fingerprint,
    title: '100% ownership',
    body: 'Every line of code, design file and account is yours from day one. No lock-in.',
  },
  {
    icon: Clock,
    title: 'On-time delivery',
    body: 'Clear deadlines, weekly walkthroughs and live preview links throughout the build.',
  },
];

const HeroStats: React.FC = () => (
  <Stagger className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/10" stagger={0.08}>
    {[
      { value: <>&lt;<CountUp to={1} />s</>, label: 'Page load on mobile' },
      { value: <CountUp to={100} suffix="%" />, label: 'Code ownership' },
      { value: <><span>24–</span><CountUp to={48} suffix="h" /></>, label: 'Fixed-price quote' },
      { value: <>Pan-India</>, label: 'And global delivery' },
    ].map((stat, i) => (
      <StaggerItem
        key={i}
        className={`py-6 sm:py-8 px-4 sm:px-6 ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${
          i === 2 ? 'lg:border-l' : ''
        } border-white/10`}
      >
        <div className="text-2xl sm:text-4xl font-bold font-display tracking-tight text-white tabular-nums whitespace-nowrap">
          {stat.value}
        </div>
        <div className="mt-1.5 text-xs sm:text-sm text-slate-400">{stat.label}</div>
      </StaggerItem>
    ))}
  </Stagger>
);

export const Home: React.FC = () => {
  const goToQuote = useGoToQuote();
  const { scrollY } = useScroll();
  const heroContentY = useTransform(scrollY, [0, 700], [0, 140]);
  const heroContentOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const bgY = useTransform(scrollY, [0, 800], [0, 200]);

  // Start the heavy ASCII background only once the headline animation is done (or the browser is idle)
  const [showAscii, setShowAscii] = useState(false);
  useEffect(() => {
    const start = () => setShowAscii(true);
    const timer = window.setTimeout(start, 1100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <MetaTags
        title="Steel & Stack | Fast Websites, Software & Smart Hardware"
        description="Fast, modern websites, custom business software, and smart hardware prototypes. Sub-second load speeds, fixed pricing, and 100% complete code ownership."
        canonicalPath="/"
        noindex={false}
      />

      {/* 1. HERO: charcoal band in both themes */}
      <section className="dark relative overflow-hidden bg-ink grain min-h-[100svh] flex flex-col">
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 pointer-events-none">
          {/* Drifting warm light */}
          {/* Soft radial gradients instead of blur filters: same glow, far cheaper to animate */}
          <div className="absolute -top-60 -left-60 w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.28)_0%,rgba(234,88,12,0.10)_35%,transparent_68%)] animate-drift will-change-transform" />
          <div className="absolute top-[20%] -right-60 w-[760px] h-[760px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.12)_0%,rgba(245,158,11,0.04)_40%,transparent_68%)] animate-drift-slow will-change-transform" />

          {/* The animated ASCII field starts after the headline has played, so both stay smooth */}
          {showAscii && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          >
            <GradientASCII
              colors={['#c2410c', '#fff7ed', '#fdba74', '#f97316']}
              shape="horizon"
              characters=" =+xX0S8#@"
              cellSize={18}
              density={0.8}
              lightMode={false}
              mouseInteraction={true}
              clickEffect="wave"
            />
          </motion.div>
          )}

          <div className="absolute inset-0 bg-light-grid bg-grid-fade" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,11,20,0.82)_0%,rgba(7,11,20,0.5)_45%,transparent_80%)]" />
          <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#070B14] to-transparent" />
        </motion.div>

        <motion.div
          style={{ y: heroContentY, opacity: heroContentOpacity }}
          className="relative z-10 flex-1 flex flex-col max-w-6xl w-full mx-auto px-5 sm:px-8"
        >
        <div className="flex-1 flex flex-col justify-center pt-32 sm:pt-40 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            className="inline-flex self-start items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md pl-2 pr-4 py-1.5"
          >
            <span className="relative flex h-2 w-2 ml-1">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-orange-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-orange-500" />
            </span>
            <span className="text-xs font-medium text-slate-300">
              Web · Software · Hardware studio — taking new projects
            </span>
          </motion.div>

          <h1 className="mt-7 text-[2.75rem] leading-[0.98] sm:text-7xl lg:text-[6.5rem] font-bold font-display tracking-[-0.045em] text-white max-w-5xl">
            <SplitWords
              text="Engineering the future of tech."
              highlight={['future', 'of', 'tech.']}
              delay={0.15}
              immediate
              mask={false}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
            className="mt-7 max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed"
          >
            Fast commercial websites, custom client portals and smart connected electronics — built by the
            engineers you talk to, and 100% owned by you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
            className="mt-10 flex flex-col sm:flex-row gap-3"
          >
            <button
              onClick={goToQuote}
              type="button"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange-500 hover:bg-brand-orange-600 px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_40px_-12px_rgba(234,88,12,0.9)] transition-colors"
            >
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/25 blur-md opacity-0 group-hover:opacity-100 group-hover:animate-shine" />
              <span className="relative">Start a project</span>
              <ArrowRight className="relative w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <a
              href="#works"
              onClick={rememberSpot}
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/25 backdrop-blur-md px-7 py-4 text-sm font-medium text-white transition-colors"
            >
              See our work
              <ArrowDown className="w-4 h-4 text-brand-orange-400 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
        >
          <HeroStats />
        </motion.div>
        </motion.div>
      </section>

      {/* 2. TRUSTED BY */}
      <TrustedBy />

      {/* 3. WORKS */}
      <Section id="works" variant="white" spacing="normal" className="relative">
        <WorksSection />
      </Section>

      {/* 4. SERVICES & PROCESS */}
      <Section id="capabilities" variant="slate" spacing="normal" className="relative">
        <ServicesProcessSection />
      </Section>

      {/* 5. WHY US: charcoal band */}
      <Section id="why-us" variant="ink" spacing="normal">
        <div className="absolute inset-0 bg-light-grid bg-grid-fade opacity-60 pointer-events-none" />
        <div className="relative grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <SectionHeading
              align="left"
              eyebrow="The studio advantage"
              title="Why ambitious businesses choose us"
              highlight={['choose', 'us']}
              lead="Work directly with the people building your project. No middlemen, no hidden fees, complete ownership."
            />
          </div>

          <Stagger className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-white/10 rounded-3xl overflow-hidden border border-white/10">
            {PRINCIPLES.map(({ icon: Icon, title, body }, i) => (
              <StaggerItem key={title} className="group relative bg-[#0A0F1C] p-7 sm:p-9 overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-brand-orange-500/0 group-hover:bg-brand-orange-500/20 blur-3xl transition-colors duration-700" />
                <div className="relative flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-brand-orange-400 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-600">0{i + 1}</span>
                </div>
                <h3 className="relative mt-8 text-lg font-semibold text-white font-display">{title}</h3>
                <p className="relative mt-2 text-sm text-slate-400 leading-relaxed">{body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* 6. PRICING */}
      <Section id="pricing" variant="white" spacing="normal" className="relative">
        <PricingSection />
      </Section>

      {/* 7. REVIEWS */}
      <Section id="reviews" variant="slate" spacing="normal" className="relative">
        <TestimonialsSection />
      </Section>

      {/* 8. CONTACT FORM */}
      <Section variant="white" spacing="normal" className="relative overflow-hidden border-t border-slate-900/5 dark:border-white/5">
        <TechnicalInquirySection />
      </Section>
    </>
  );
};
