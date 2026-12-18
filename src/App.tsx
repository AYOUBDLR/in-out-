/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OfferCard } from './components/OfferCard';
import { FaqCard } from './components/FaqCard';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#F5F6F8] text-neutral-950">
      <main className="mx-auto flex w-full max-w-[448px] flex-col gap-5 px-4 py-8 sm:py-12">
        <OfferCard />
        <FaqCard />
      </main>
    </div>
  );
}
