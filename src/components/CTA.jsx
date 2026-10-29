import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ConfettiFragments } from './GeometricDecoration';

export default function CTA({ onStartProject }) {
  return (
    <section id="contact" className="relative pt-10 sm:pt-14 pb-10 sm:pb-12 bg-terracotta text-white overflow-hidden">
      
      {/* Subtle oversized abstract geometric confetti composition in background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        {/* Large architectural triangles and polyhedral facets in deep terracotta shades */}
        <svg
          viewBox="0 0 1200 600"
          className="absolute -right-40 -top-20 w-[800px] h-[800px] opacity-15 fill-white"
        >
          <polygon points="400,0 800,200 600,600 200,400" />
        </svg>

        <svg
          viewBox="0 0 600 600"
          className="absolute -left-20 -bottom-20 w-[500px] h-[500px] opacity-10 fill-charcoal-900"
        >
          <polygon points="100,500 500,600 400,100" />
        </svg>

        {/* Scattered sophisticated geometric shards */}
        <div className="absolute top-1/4 left-1/4 w-8 h-8 border border-white/20 rotate-12" />
        <div className="absolute bottom-1/3 right-1/4 w-12 h-12 border border-white/15 rotate-45" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/15 border border-white/20 text-white text-[11px] font-bold uppercase tracking-ultra-wide mb-6"
        >
          <span className="w-1.5 h-1.5 bg-white rotate-45 inline-block" />
          <span>COLLABORATE WITH CONFETTI PLANNER</span>
        </motion.div>

        {/* Dominant Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[1.08] max-w-4xl mx-auto"
        >
          Have an idea? <br className="hidden sm:inline" />
          Let’s turn it into an experience.
        </motion.h2>

        {/* Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-base sm:text-xl text-white/90 font-normal max-w-2xl mx-auto mt-6 leading-relaxed"
        >
          Tell us what you’re planning and let’s create something people won’t forget.
        </motion.p>

        {/* Bold CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10"
        >
          <button
            onClick={onStartProject}
            className="group inline-flex items-center gap-3 px-9 py-5 bg-charcoal hover:bg-charcoal-900 text-warm-white font-bold text-xs uppercase tracking-architectural transition-all duration-300 shadow-2xl transform hover:-translate-y-1 active:translate-y-0"
          >
            <span>Start Your Project</span>
            <span className="text-terracotta group-hover:translate-x-1.5 transition-transform duration-300 text-sm">→</span>
          </button>
        </motion.div>

        {/* Reassurance text */}
        <div className="mt-8 text-xs text-white/70">
          Serving Dubai, Abu Dhabi & international brands operating across the GCC.
        </div>

      </div>
    </section>
  );
}
