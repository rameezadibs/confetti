import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function ServiceFAQ({
  title = 'Frequently Asked Questions',
  eyebrow = 'FAQ • DUBAI PRODUCTION',
  description = 'Answers to common questions regarding technical feasibility, timeline, and delivery in Dubai.',
  faqs = [],
  className = '',
}) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className={`relative pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 lg:pb-12 bg-warm-white text-charcoal border-b border-charcoal/10 overflow-hidden ${className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-soft-cream/80 border border-charcoal/10">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
              {eyebrow}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-charcoal tracking-tight leading-[1.1]">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed">
            {description}
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const faqId = `service-faq-${index}`;
            const buttonId = `service-btn-${index}`;

            return (
              <div
                key={faq.question}
                className={`border transition-all duration-300 ${
                  isOpen
                    ? 'border-terracotta bg-soft-cream/40 shadow-sm'
                    : 'border-charcoal/15 bg-white hover:border-charcoal/30'
                }`}
              >
                <button
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={faqId}
                  onClick={() => toggleAccordion(index)}
                  className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-charcoal pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 flex-shrink-0 flex items-center justify-center border transition-colors ${
                      isOpen
                        ? 'bg-terracotta text-white border-terracotta'
                        : 'bg-soft-cream text-charcoal border-charcoal/20'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={faqId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-8 pb-6 pt-1 text-sm sm:text-base text-charcoal-600 font-normal leading-relaxed border-t border-charcoal/10">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
