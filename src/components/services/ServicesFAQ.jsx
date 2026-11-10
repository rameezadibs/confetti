import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export default function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'What event services does Confetti Planner provide in Dubai?',
      answer: 'Confetti Planner delivers comprehensive event production and experiential services across Dubai and the UAE. Our core capabilities include bespoke exhibition stands and double-deck pavilions, corporate galas and executive awards ceremonies, cinematic product launches and reveal staging, corporate conferences and leadership summits, and immersive brand activations and experiential pop-ups.',
    },
    {
      question: 'Do you manage complete event production?',
      answer: 'Yes. We provide complete end-to-end production support from strategic brief definition and creative concept through 3D spatial design, structural engineering, in-house fabrication, audiovisual systems, lighting, stage build, show calling, and live on-site execution under a single senior producer.',
    },
    {
      question: 'Do you work outside Dubai?',
      answer: 'While Dubai serves as our primary production hub and design atelier, Confetti Planner actively delivers corporate events, trade exhibitions, and experiential activations across Abu Dhabi, Sharjah, and other UAE locations, as well as select GCC projects subject to project scope.',
    },
    {
      question: 'Do you design and build exhibition stands in Dubai?',
      answer: 'Yes. We design and build bespoke custom exhibition stands, double-deck structures, and corporate pavilions for major trade shows across Dubai and the UAE. Our turnkey scope covers 3D renders, structural engineering coordination, custom joinery fabrication, LED integration, installation, and post-show dismantling.',
    },
    {
      question: 'Can you produce corporate conferences and leadership summits?',
      answer: 'Yes. We produce high-level corporate conferences and international summits. Our technical capabilities cover stage design, curved ultra-wide LED walls, broadcast-grade AV, simultaneous interpretation systems, speaker management, executive ready rooms, live streaming, and dedicated show calling.',
    },
    {
      question: 'Do you manage product launches?',
      answer: 'Yes. We create cinematic product launch experiences designed around anticipation, storytelling, and impact. We combine launch creative direction, kinetic reveal staging, synchronized media production, press staging, and global live broadcast integration for automotive, technology, and luxury brands.',
    },
    {
      question: 'Can you produce brand activations in malls and public spaces?',
      answer: 'Yes. We design and produce pop-ups, interactive installations, and site-specific experiential brand activations across premier shopping malls, waterfronts, transit hubs, and public destinations in Dubai and the UAE, managing spatial design, interactive tech, and authority approvals.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section 
      id="faq"
      className="relative py-20 sm:py-24 lg:py-32 bg-warm-white text-charcoal border-b border-charcoal/10 overflow-hidden"
    >
      {/* FAQPage Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Eyebrow and H2 */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-soft-cream/80 border border-charcoal/10">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
              CLEAR ANSWERS &bull; DUBAI EVENT PRODUCTION
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-charcoal tracking-tight leading-[1.1]">
            Event Production FAQs
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
            Essential operational, technical, and logistical information for planning corporate events, exhibition pavilions, and brand experiences in Dubai and the UAE.
          </p>
        </div>

        {/* Accessible Accordion Stack */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const faqId = `faq-item-${index}`;
            const buttonId = `faq-btn-${index}`;

            return (
              <div
                key={faq.question}
                className={`border transition-all duration-300 ${
                  isOpen
                    ? 'border-terracotta bg-soft-cream/30 shadow-sm'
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
                      <div className="px-6 sm:px-8 pb-6 pt-1 text-sm sm:text-base text-charcoal-600 font-normal leading-relaxed border-t border-charcoal/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Support Note */}
        <div className="mt-12 text-center text-xs font-mono text-charcoal-400">
          HAVE A SPECIFIC REQUIREMENT OR RFQ? &bull; OUR PRODUCERS ARE AVAILABLE FOR DISCUSSIONS
        </div>

      </div>
    </section>
  );
}
