import { useState } from 'react';
import { ArrowRight, Gift, Snowflake } from 'lucide-react';

export const OFFER_CONFIG = {
  logoImage: '/innout-logo.svg',
  rewardAmount: '$250',
  towardsText: 'Holiday Reward Towards In-N-Out Burger',
  claimUrl: 'https://giftclick.org/?offer_id=6220&aff_id=144361',
} as const;

const OFFER_STEPS = [
  'Click the Button Below',
  'Enter Email and Basic Info',
  'Complete 3-5 Recommended Deals',
  'Claim Reward in your Email',
] as const;

export function OfferCard() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-label="Holiday gift card offer"
      className="relative w-full overflow-hidden rounded-3xl bg-white p-6 sm:p-8 shadow-[0_20px_50px_-18px_rgba(125,15,23,0.16)] ring-1 ring-stone-200/90"
    >
      {/* Festive Holiday Top Accent Strip */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-600 via-emerald-700 to-gold-400"
      />

      {/* Subtle Corner Snowflakes */}
      <Snowflake
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-5 h-4 w-4 text-emerald-700/20"
      />
      <Snowflake
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 h-4 w-4 text-brand-500/20"
      />

      {/* Centered Brand Logo (176px / h-44) */}
      <div className="mt-1 flex h-44 w-full items-center justify-center">
        {!imgError ? (
          <img
            src={OFFER_CONFIG.logoImage}
            alt={OFFER_CONFIG.towardsText}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-44 w-full max-w-[300px] object-contain select-none"
          />
        ) : (
          <div className="flex h-44 w-full max-w-[300px] flex-col items-center justify-center gap-2 rounded-2xl bg-brand-50 px-6 text-center ring-1 ring-brand-200/80">
            <Gift className="h-10 w-10 text-brand-500" aria-hidden="true" />
            <span className="text-sm font-semibold text-brand-700">
              {OFFER_CONFIG.towardsText}
            </span>
          </div>
        )}
      </div>

      {/* Gradient Divider */}
      <div
        aria-hidden="true"
        className="my-5 h-px w-full bg-gradient-to-r from-transparent via-brand-500 to-transparent"
      />

      {/* Reward Amount & Holiday Target */}
      <div className="text-center">
        <p className="text-xs font-semibold tracking-wide text-emerald-700">
          Holiday Reward <span aria-hidden="true">·</span> Limited Seasonal Offer
        </p>
        <p className="mt-1 animate-breathe font-[family-name:var(--font-display)] text-6xl font-extrabold tracking-tight text-brand-500 tabular-nums">
          {OFFER_CONFIG.rewardAmount}
        </p>
        <h1 className="mt-2 text-lg font-medium text-stone-900 text-balance">
          {OFFER_CONFIG.towardsText}
        </h1>
      </div>

      {/* Numbered Steps */}
      <div className="mt-6 rounded-2xl border border-stone-200/90 bg-[#FAF7F2] p-4 sm:p-5">
        <ol className="space-y-3.5">
          {OFFER_STEPS.map((step, index) => (
            <li key={step} className="flex items-center gap-3.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white shadow-xs shadow-brand-700/20 tabular-nums">
                {index + 1}
              </span>
              <span className="text-sm sm:text-[15px] font-medium leading-snug text-stone-800">
                {step}
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* Primary Claim CTA */}
      <div className="mt-6">
        <a
          href={OFFER_CONFIG.claimUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 text-base font-semibold text-white shadow-md shadow-brand-500/25 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/35 active:translate-y-0 active:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          <span className="whitespace-nowrap">Claim Holiday Reward</span>
          <ArrowRight
            className="h-5 w-5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
