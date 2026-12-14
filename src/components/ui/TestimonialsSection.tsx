import React from 'react';
import { SITE_CONFIG } from '../../config/site';
import { Star } from 'lucide-react';
import { SectionHeading, Reveal } from './Reveal';

type Review = (typeof SITE_CONFIG.reviews)[number];

const ReviewCard: React.FC<{ review: Review; hidden?: boolean }> = ({ review, hidden }) => (
  <figure
    aria-hidden={hidden}
    className="relative flex w-[320px] sm:w-[440px] flex-shrink-0 flex-col justify-between mx-3 sm:mx-4 rounded-3xl border border-slate-900/[0.08] dark:border-white/10 bg-white dark:bg-[#0C111D] p-7 sm:p-8 transition-colors duration-300 hover:border-brand-orange-500/40"
  >
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-2 right-6 font-display text-8xl leading-none text-brand-orange-500/10 select-none"
    >
      &rdquo;
    </span>

    <div className="relative space-y-5">
      <div className="flex items-center gap-1">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-brand-orange-500 text-brand-orange-500" />
        ))}
      </div>
      <blockquote className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-200 whitespace-normal">
        &ldquo;{review.content}&rdquo;
      </blockquote>
    </div>

    <figcaption className="relative mt-7 pt-5 border-t border-slate-900/[0.07] dark:border-white/10 flex items-center gap-3.5">
      <img
        src={review.image}
        alt={hidden ? '' : `${review.name}, ${review.role} at ${review.company}`}
        className="w-11 h-11 rounded-full object-cover ring-2 ring-brand-orange-500/60 ring-offset-2 ring-offset-white dark:ring-offset-[#0C111D]"
        loading="lazy"
        decoding="async"
        width={44}
        height={44}
      />
      <div className="min-w-0">
        <div className="text-sm font-semibold text-slate-950 dark:text-white">{review.name}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
          {review.role}, {review.company}
        </div>
        <div className="text-xs text-brand-orange-600 dark:text-brand-orange-400 truncate">{review.project}</div>
      </div>
    </figcaption>
  </figure>
);

export const TestimonialsSection: React.FC = () => {
  const reviews = SITE_CONFIG.reviews;
  // The track scrolls by half its width, so each half needs enough cards to cover wide screens
  const track = [...reviews, ...reviews, ...reviews, ...reviews];

  return (
    <div className="space-y-14 sm:space-y-20">
      <SectionHeading
        eyebrow="Client experiences"
        title="What founders & teams say"
        highlight={['founders', '&', 'teams']}
      />

      <Reveal>
        {/* Full-bleed strip that keeps scrolling; pauses while hovered so a review can be read */}
        <div className="relative left-1/2 w-screen -translate-x-1/2 marquee-mask hover:[&_.animate-marquee]:[animation-play-state:paused]">
          <div className="animate-marquee items-stretch py-2" style={{ animationDuration: '90s' }}>
            {track.map((review, i) => (
              <ReviewCard key={`${review.id}-${i}`} review={review} hidden={i >= reviews.length} />
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default TestimonialsSection;
