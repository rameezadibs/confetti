import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "What types of events does Confetti Planner handle?",
    a: "Confetti Planner works across exhibition stands, corporate galas, product launches, corporate conferences and experiential brand activations."
  },
  {
    q: "Do you handle both event design and production?",
    a: "Our services can cover concept development, spatial design, technical production, fabrication coordination, installation and on-site execution, depending on the project requirements."
  },
  {
    q: "Do you work on events outside Dubai?",
    a: "Yes. We support projects across Abu Dhabi, Sharjah and other UAE destinations, subject to the event scope and requirements."
  },
  {
    q: "What should I include in my enquiry?",
    a: "Share your event type, preferred date, location, approximate audience size and a brief description of your objectives. You can also contact us if your plans are still taking shape."
  },
  {
    q: "Can I discuss an event before the details are finalized?",
    a: "Absolutely. You can share your initial concept, and we can discuss the information needed to move the project forward."
  }
];

export default function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(prev => prev === index ? -1 : index);
  };

  return (
    <section className="bg-warm-white py-16 sm:py-24" aria-labelledby="faq-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[10px] font-mono tracking-widest text-terracotta uppercase block mb-3">
            BEFORE YOU GET IN TOUCH
          </span>
          <h2 
            id="faq-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light text-charcoal tracking-tight"
          >
            A Few Things You Might Want to Know
          </h2>
        </div>

        <div className="border-t border-charcoal/10 divide-y divide-charcoal/10">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-5 sm:py-6 transition-colors">
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between text-left gap-4 focus:outline-none focus:ring-1 focus:ring-terracotta rounded py-1 group cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span className="text-base sm:text-lg font-serif font-normal text-charcoal group-hover:text-terracotta transition-colors">
                    {faq.q}
                  </span>
                  <span className={`w-7 h-7 rounded-full border border-charcoal/15 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 border-terracotta bg-terracotta/5' : 'group-hover:border-terracotta'}`}>
                    <ChevronDown className={`w-4 h-4 transition-colors ${isOpen ? 'text-terracotta' : 'text-charcoal/60 group-hover:text-terracotta'}`} />
                  </span>
                </button>

                {isOpen && (
                  <div 
                    id={`faq-answer-${idx}`}
                    className="mt-3.5 pr-8 text-sm sm:text-base text-charcoal/70 leading-relaxed font-light animate-fadeIn"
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
