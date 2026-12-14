import React from 'react';
import { SITE_CONFIG } from '../../config/site';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { useGoToQuote } from '../../utils/useGoToQuote';
import { SectionHeading, Stagger, StaggerItem, Reveal } from './Reveal';

type Pkg = (typeof SITE_CONFIG.pricing.packages)[number];

const PackageBody: React.FC<{ pkg: Pkg; onSelect: () => void }> = ({ pkg, onSelect }) => {
  const isPopular = pkg.popular;
  return (
    <div className="flex h-full flex-col p-7 sm:p-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold font-display text-slate-950 dark:text-white">{pkg.name}</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">{pkg.tagline}</p>
        </div>
        {isPopular && (
          <span className="flex-shrink-0 rounded-full bg-brand-orange-500 px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.16em] text-white">
            Recommended
          </span>
        )}
      </div>

      <div className="mt-8 flex items-baseline gap-2">
        <span className="text-5xl sm:text-6xl font-bold font-display tracking-[-0.04em] text-slate-950 dark:text-white">
          {pkg.price}
        </span>
        <span className="text-sm text-slate-500 dark:text-slate-400">{pkg.period}</span>
      </div>

      <ul className="mt-8 pt-8 border-t border-slate-900/[0.07] dark:border-white/10 space-y-3.5 flex-1">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
            <span className="mt-0.5 w-5 h-5 rounded-full bg-brand-orange-500/10 text-brand-orange-600 dark:text-brand-orange-400 flex items-center justify-center flex-shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
            </span>
            <span className="leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onSelect}
        className={`group mt-10 w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold transition-all ${
          isPopular
            ? 'bg-brand-orange-500 hover:bg-brand-orange-600 text-white shadow-[0_14px_34px_-12px_rgba(234,88,12,0.9)]'
            : 'bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200'
        }`}
      >
        {pkg.cta}
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  );
};

export const PricingSection: React.FC = () => {
  const goToQuote = useGoToQuote();
  const scrollToContact = (planName?: string) => {
    const el = document.getElementById('contact') || document.getElementById('quote-terminal');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    if (planName) {
      const msgField = document.getElementById('message') as HTMLTextAreaElement | null;
      if (msgField && !msgField.value) {
        msgField.value = `Hi Steel & Stack team, I would like to get started with the ${planName} package. Please share the timeline and next steps.`;
      }
    }
  };

  const { carePlan, customProjects } = SITE_CONFIG.pricing;

  return (
    <div className="space-y-14 sm:space-y-20">
      <SectionHeading
        eyebrow="Pricing"
        title="Simple, upfront pricing"
        highlight={['upfront']}
        lead="Fixed prices confirmed in writing before work begins. No agency markup, no hidden extras."
      />

      <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto items-stretch" stagger={0.15}>
        {SITE_CONFIG.pricing.packages.map((pkg) =>
          pkg.popular ? (
            // Popular plan: charcoal card with a rotating orange border
            <StaggerItem key={pkg.id} className="h-full">
              <div className="border-glow h-full rounded-3xl p-px shadow-[0_40px_80px_-40px_rgba(234,88,12,0.6)]">
                <div className="dark relative h-full rounded-[calc(1.5rem-1px)] bg-ink grain overflow-hidden">
                  <div className="relative z-10 h-full">
                    <PackageBody pkg={pkg} onSelect={() => scrollToContact(pkg.name)} />
                  </div>
                </div>
              </div>
            </StaggerItem>
          ) : (
            <StaggerItem key={pkg.id} className="h-full">
              <div className="h-full rounded-3xl border border-slate-900/[0.08] dark:border-white/10 bg-white dark:bg-[#0C111D] transition-transform duration-500 hover:-translate-y-1">
                <PackageBody pkg={pkg} onSelect={() => scrollToContact(pkg.name)} />
              </div>
            </StaggerItem>
          )
        )}
      </Stagger>

      {/* Custom scope & care plan */}
      <Reveal className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-3xl border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.02] divide-y md:divide-y-0 md:divide-x divide-slate-900/[0.08] dark:divide-white/10 overflow-hidden">
          <div className="p-7 sm:p-9 flex flex-col">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-brand-orange-600 dark:text-brand-orange-400">
              Custom projects
            </span>
            <h4 className="mt-3 text-xl font-semibold font-display text-slate-950 dark:text-white">
              Bigger ideas, scoped with you
            </h4>
            <ul className="mt-5 space-y-4 flex-1">
              {customProjects.map((item) => (
                <li key={item.title}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{item.title}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{item.pricing}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-400">{item.description}</p>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={goToQuote}
              className="group mt-7 self-start inline-flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-white"
            >
              <span className="link-underline">Discuss custom scope</span>
              <ArrowRight className="w-4 h-4 text-brand-orange-500 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="p-7 sm:p-9 flex flex-col">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-brand-orange-600 dark:text-brand-orange-400">
                After launch
              </span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                {carePlan.price} <span className="font-normal text-slate-500">{carePlan.period}</span>
              </span>
            </div>
            <h4 className="mt-3 text-xl font-semibold font-display text-slate-950 dark:text-white">Care plan & support</h4>
            <ul className="mt-5 space-y-2.5 flex-1">
              {carePlan.features.map((feat) => (
                <li key={feat} className="flex items-center gap-2.5 text-[13px] text-slate-700 dark:text-slate-300">
                  <Check className="w-3.5 h-3.5 text-brand-orange-500 flex-shrink-0" />
                  {feat}
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-slate-900/[0.07] dark:border-white/10 space-y-1.5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-slate-900 dark:text-white font-medium">Domain &amp; setup</span>
                <span className="text-brand-orange-600 dark:text-brand-orange-400 font-medium">
                  {carePlan.domainSetup.price}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                You buy the domain in your own name; we connect it with SSL.
              </p>
              <p className="flex items-center gap-1.5 pt-1 text-xs text-slate-500 dark:text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-orange-500" />
                Cancel or pause anytime. Zero lock-in.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
};
