import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'duration',
    question: 'How long do offers take?',
    answer:
      'Offers vary in time to complete. Depending on the partner offer, some may require a brief sign-up or trial period.',
  },
  {
    id: 'quantity',
    question: 'How many offers do I need to complete?',
    answer:
      'You will need to complete between 3 and 5 sponsored partner offers to qualify for a gift card.',
  },
  {
    id: 'delivery',
    question: 'When will I receive my reward?',
    answer:
      'Once all required offers are verified as complete, your gift card will be delivered to you via email.',
  },
];

export function FaqCard() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full rounded-3xl bg-white p-6 sm:p-8 shadow-[0_20px_50px_-18px_rgba(125,15,23,0.12)] ring-1 ring-stone-200/90"
    >
      <h2
        id="faq-heading"
        className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-stone-900"
      >
        Common Questions
      </h2>

      <div className="mt-4 divide-y divide-stone-200/80">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${item.id}`;
          const triggerId = `faq-trigger-${item.id}`;

          return (
            <div key={item.id} className="py-1 first:pt-0 last:pb-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="flex min-h-[48px] w-full items-center justify-between gap-4 rounded-xl py-2.5 text-left text-sm sm:text-[15px] font-medium text-stone-900 transition-colors duration-150 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-stone-500 transition-transform duration-200 ease-out ${
                    isOpen ? 'rotate-180 text-brand-500' : ''
                  }`}
                />
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-3.5 pr-6 text-sm leading-relaxed text-stone-600">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
