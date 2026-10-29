import React from 'react';
import { motion } from 'framer-motion';

export default function OurPromise() {
  return (
    <section className="relative pt-8 sm:pt-10 lg:pt-12 pb-8 sm:pb-10 lg:pb-12 bg-charcoal text-warm-white bg-dark-grid-pattern border-b border-charcoal-700 overflow-hidden">
      {/* Subtle ambient glow & vertical grid lines */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-terracotta/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute inset-y-0 left-8 sm:left-16 w-px bg-warm-white/5 pointer-events-none hidden md:block" />
      <div className="absolute inset-y-0 right-8 sm:right-16 w-px bg-warm-white/5 pointer-events-none hidden md:block" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Small Top Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-4"
        >
          <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
          <span className="text-xs uppercase tracking-ultra-wide font-semibold text-terracotta">
            OUR PROMISE
          </span>
          <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
        </motion.div>

        {/* Large Emotional Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight text-warm-white leading-[1.15] max-w-4xl mx-auto"
        >
          Your audience may only experience the event once.{' '}
          <span className="block text-terracotta font-editorial italic font-normal mt-2">
            We treat every detail like it matters.
          </span>
        </motion.h2>

        {/* Supporting Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 text-base sm:text-lg text-warm-white/80 max-w-2xl mx-auto leading-relaxed font-normal"
        >
          “From the first sketch to the final guest leaving the venue, our focus remains the same — create something thoughtful, beautifully executed and worth remembering.”
        </motion.p>

        {/* Terracotta Signature Graphic & Architectural Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-8 sm:mt-10 flex flex-col items-center justify-center gap-3"
        >
          {/* Subtle curved terracotta signature vector line */}
          <svg className="w-48 sm:w-64 h-8 text-terracotta" viewBox="0 0 200 30" fill="none">
            <path
              d="M10 20 C50 5, 80 28, 120 15 C150 5, 170 25, 190 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-ultra-wide text-warm-white/50">
            <span>CONFETTI PLANNER</span>
            <span>•</span>
            <span>DUBAI, UAE</span>
            <span>•</span>
            <span>COMMITMENT TO EXCELLENCE</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
