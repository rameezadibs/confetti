import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function RentalFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const faqs = [
    {
      q: 'Do you provide event food stations in Dubai?',
      a: 'Confetti Planner offers enquiries for live food station and event hospitality experiences including popcorn, ice cream, sweet treats and selected savory stations, depending on availability and event requirements.'
    },
    {
      q: 'Can I request more than one food station?',
      a: 'Yes. Visitors should be able to select multiple catalogue items and submit a combined quotation request.'
    },
    {
      q: 'Do you provide event carts for corporate functions?',
      a: 'Visitors can enquire about suitable food cart setups and configurations for corporate functions, launches, exhibitions and private events.'
    },
    {
      q: 'Are your rental services available outside Dubai?',
      a: 'Projects in Abu Dhabi, Sharjah and other UAE destinations can be discussed according to event requirements and operational availability.'
    },
    {
      q: 'Can food stations be customized to match an event theme?',
      a: 'Station presentation and customization requests can be discussed as part of an event brief, subject to feasibility and availability.'
    },
    {
      q: 'How can I request a quotation?',
      a: 'Select the required items, provide your event details and send an enquiry through the available contact channel.'
    },
    {
      q: 'How far in advance should I enquire?',
      a: 'Availability and preparation requirements can vary by item, location and event size. Guests are encouraged to enquire once their preferred date is known.'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-warm-white border-b border-charcoal/10" aria-labelledby="rental-faq-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-soft-cream/80 border border-charcoal/10">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
              RENTAL &amp; HOSPITALITY FAQS
            </span>
          </div>
          <h2
            id="rental-faq-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-charcoal tracking-tight"
          >
            Questions About Event Rentals in Dubai
          </h2>
          <p className="mt-3 text-sm text-charcoal-600 font-normal leading-relaxed">
            Helpful answers to guide your event planning and rental requests across the UAE.
          </p>
        </div>

        {/* Accordion Stack */}
        <div className="border-t border-charcoal/10 divide-y divide-charcoal/10">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-5 sm:py-6 transition-colors">
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between text-left gap-4 focus:outline-none focus:ring-1 focus:ring-terracotta rounded py-1 group cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`rental-faq-answer-${idx}`}
                >
                  <span className="text-base sm:text-lg font-display font-bold text-charcoal group-hover:text-terracotta transition-colors">
                    {faq.q}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-none border border-charcoal/15 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 border-terracotta bg-terracotta/10 text-terracotta'
                        : 'group-hover:border-terracotta text-charcoal/60'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`rental-faq-answer-${idx}`}
                    className="mt-3 pr-8 text-sm sm:text-base text-charcoal-600 leading-relaxed font-normal"
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

