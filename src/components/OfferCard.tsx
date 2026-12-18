import { useState } from 'react';
import { ArrowRight, Gift } from 'lucide-react';

export const OFFER_CONFIG = {
  brandName: 'Tractor Supply Co.',
  brandShort: 'Tractor Supply',
  logoImage: '/tsc-plaque.svg',
  rewardAmount: '$750',
  towardsText: 'Holiday Reward Towards Tractor Supply Co',
  claimUrl: 'https://linkthem.net/?offer_id=5488&aff_id=144361',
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
      aria-label="Holiday reward offer"
      className="w-full rounded-3xl bg-white p-6 sm:p-8 shadow-[0_18px_44px_-16px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/90"
    >
      {/* Rustic eReward Showcase Tile */}
      <div
        className="mx-auto flex w-full max-w-[272px] flex-col items-center rounded-2xl bg-white bg-[repeating-linear-gradient(90deg,rgba(15,23,42,0.035)_0px,rgba(15,23,42,0.035)_1px,transparent_1px,transparent_54px)] px-3 pt-2.5 pb-4 shadow-[0_16px_36px_-12px_rgba(15,23,42,0.18)] ring-1 ring-slate-200/80"
      >
        <div className="flex h-44 w-full items-center justify-center">
          {!imgError ? (
            <img
              src={OFFER_CONFIG.logoImage}
              alt={OFFER_CONFIG.towardsText}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-44 w-full object-contain select-none"
            />
          ) : (
            <div className="flex h-40 w-full flex-col items-center justify-center gap-2 rounded-xl bg-brand-50 px-4 text-center ring-1 ring-brand-200/80">
              <Gift className="h-10 w-10 text-brand-500" aria-hidden="true" />
              <span className="text-sm font-semibold text-brand-700">
                {OFFER_CONFIG.brandShort}
              </span>
            </div>
          )}
        </div>

        <div className="-mt-1 text-center select-none">
          <p className="font-[family-name:var(--font-slab)] text-[14px] font-black tracking-[0.04em] text-neutral-950 uppercase leading-tight">
            {OFFER_CONFIG.brandName}
          </p>
          <p className="mt-0.5 font-[family-name:var(--font-slab)] text-[32px] font-black tracking-tight leading-none text-brand-500">
            Reward
          </p>
        </div>
      </div>

      {/* High-Contrast Mixed-Color Headline */}
      <h1 className="mt-6 text-center font-[family-name:var(--font-display)] text-[28px] sm:text-[31px] font-extrabold leading-[1.15] tracking-tight text-neutral-950 text-balance">
        Get a{' '}
        <span className="text-brand-500">
          <span className="inline-block animate-breathe tabular-nums">
            {OFFER_CONFIG.rewardAmount}
          </span>{' '}
          {OFFER_CONFIG.brandShort}
        </span>{' '}
        Holiday Reward!
      </h1>

      <p className="mt-3 text-center text-sm sm:text-[15px] leading-relaxed text-slate-600 text-balance">
        You&apos;re invited to participate—follow the quick steps below to unlock your reward today.
      </p>

      {/* Subtle Gradient Divider */}
      <div
        aria-hidden="true"
        className="my-5 h-px w-full bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"
      />

      {/* Numbered Steps */}
      <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4 sm:p-5">
        <ol className="space-y-3.5">
          {OFFER_STEPS.map((step, index) => (
            <li key={step} className="flex items-center gap-3.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white shadow-xs shadow-brand-700/20 tabular-nums">
                {index + 1}
              </span>
              <span className="text-sm sm:text-[15px] font-medium leading-snug text-neutral-800">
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
          <span className="whitespace-nowrap">Claim</span>
          <ArrowRight
            className="h-5 w-5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
