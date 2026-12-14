import React from 'react';
import { Reveal } from './Reveal';

interface TrustedBrand {
  id: string;
  name: string;
  logo: string;
  logoAlt: string;
}

const TRUSTED_BRANDS: TrustedBrand[] = [
  { id: 'shipmate', name: 'Shipmate Logistics', logo: '/logos/shipmate-hq.png', logoAlt: 'Shipmate Logistics logo' },
  { id: 'iit-jodhpur', name: 'IIT Jodhpur', logo: '/logos/iit-jodhpur-hq.png', logoAlt: 'IIT Jodhpur logo' },
  { id: 'dps', name: 'Delhi Public School', logo: '/logos/dps-hq.png', logoAlt: 'Delhi Public School logo' },
  { id: 'orange-future-tech', name: 'Orange Future Tech', logo: '/logos/orange-future-tech-hq.png', logoAlt: 'Orange Future Tech logo' },
  { id: 'cocoadotts', name: 'Cocoadotts', logo: '/logos/cocoadotts-hq.png', logoAlt: 'Cocoadotts logo' },
];

const BrandTile: React.FC<{ brand: TrustedBrand; hidden?: boolean }> = ({ brand, hidden }) => (
  <div
    aria-hidden={hidden}
    className="group flex items-center gap-4 mx-3 sm:mx-4 pl-2 pr-6 py-2 rounded-2xl border border-slate-900/[0.07] dark:border-white/10 bg-white/60 dark:bg-white/[0.03] backdrop-blur-sm transition-colors duration-300 hover:border-brand-orange-500/40"
  >
    {/* Logos are drawn for a white background, so they keep a white plate in both themes */}
    <div className="h-16 w-24 sm:h-20 sm:w-28 rounded-xl bg-white flex items-center justify-center p-2 shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
      <img
        src={brand.logo}
        alt={hidden ? '' : brand.logoAlt}
        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
        decoding="async"
      />
    </div>
    <span className="flex items-center gap-1.5 text-sm font-medium whitespace-nowrap text-slate-700 dark:text-slate-200 group-hover:text-slate-950 dark:group-hover:text-white transition-colors">
      {brand.name}
    </span>
  </div>
);

export const TrustedBy: React.FC = () => {
  return (
    <section className="relative w-full py-14 sm:py-20 bg-[#F3F2EF] dark:bg-[#070B14] border-b border-slate-900/5 dark:border-white/5 overflow-hidden select-none">
      <Reveal y={10}>
        <p className="text-center text-[11px] font-mono uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400 mb-8 sm:mb-10">
          Trusted by teams &amp; institutions across India
        </p>      </Reveal>

      <div className="marquee-mask hover:[&_.animate-marquee]:[animation-play-state:paused]">
        <div className="animate-marquee">
          {/* Four copies: the track scrolls by half its width, so each half must be wider than the screen */}
          {[...TRUSTED_BRANDS, ...TRUSTED_BRANDS, ...TRUSTED_BRANDS, ...TRUSTED_BRANDS].map((brand, i) => (
            <BrandTile key={`${brand.id}-${i}`} brand={brand} hidden={i >= TRUSTED_BRANDS.length} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
