/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OfferCard } from './components/OfferCard';
import { FaqCard } from './components/FaqCard';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#FAF8F5] bg-[radial-gradient(ellipse_at_top,_rgba(21,128,61,0.06)_0%,_rgba(217,30,42,0.05)_38%,_transparent_70%)] text-stone-900">
      <main className="mx-auto flex w-full max-w-[448px] flex-col gap-6 px-4 py-8 sm:py-12">
        <OfferCard />
        <FaqCard />
      </main>
    </div>
  );
}
