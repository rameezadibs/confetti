import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';
import { ConfettiFragments } from './GeometricDecoration';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? testimonialsData.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx === testimonialsData.length - 1 ? 0 : prevIdx + 1));
  };

  const current = testimonialsData[currentIndex];

  return (
    <section className="relative pt-10 sm:pt-14 pb-10 sm:pb-14 bg-soft-cream/60 overflow-hidden">
      <ConfettiFragments count={4} theme="charcoal" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Eyebrow */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3 text-terracotta text-xs font-bold uppercase tracking-ultra-wide">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
            <span>CLIENT PERSPECTIVE</span>
          </div>

          <div className="text-xs font-mono text-charcoal-400">
            0{currentIndex + 1} / 0{testimonialsData.length}
          </div>
        </div>

        {/* Large Premium Testimonial Container */}
        <div className="relative bg-warm-white border border-charcoal/10 p-8 sm:p-14 lg:p-16 shadow-xl">
          
          {/* Oversized Architectural Quotation Mark in Background */}
          <div className="absolute top-4 left-6 sm:top-6 sm:left-10 text-terracotta/15 select-none pointer-events-none font-serif text-8xl sm:text-9xl leading-none">
            “
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 space-y-8"
            >
              {/* Quote Headline */}
              <blockquote className="text-xl sm:text-2xl lg:text-3xl font-display font-medium text-charcoal leading-relaxed sm:leading-relaxed">
                "{current.quote}"
              </blockquote>

              {/* Client Attributions */}
              <div className="pt-6 border-t border-charcoal/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-base font-display font-bold text-charcoal">
                    {current.clientName}
                  </div>
                  <div className="text-xs text-charcoal-500 font-medium mt-0.5">
                    {current.position}
                    {current.location && (
                      <> • <span className="text-terracotta font-semibold">{current.location}</span></>
                    )}
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-[11px] uppercase tracking-wider text-charcoal-400 font-semibold">
                    {current.event}
                  </div>
                  <div className="text-xs font-bold text-charcoal mt-0.5">
                    {current.metric}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls: Previous / Next */}
          <div className="absolute -bottom-6 right-8 flex items-center gap-2">
            <button
              onClick={prev}
              className="w-12 h-12 bg-charcoal text-warm-white hover:bg-terracotta transition-colors flex items-center justify-center shadow-md"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 bg-charcoal text-warm-white hover:bg-terracotta transition-colors flex items-center justify-center shadow-md"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
