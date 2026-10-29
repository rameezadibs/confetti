import React from 'react';
import { motion } from 'framer-motion';

export default function Manifesto() {
  return (
    <section className="relative pt-10 sm:pt-14 lg:pt-16 pb-6 sm:pb-8 bg-charcoal text-warm-white overflow-hidden bg-dark-grid-pattern">
      {/* Subtle ambient terracotta glow in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-terracotta/10 blur-[140px] pointer-events-none rounded-full" />

      {/* Subtle architectural vertical border guides */}
      <div className="absolute left-8 lg:left-16 top-0 bottom-0 w-[1px] bg-warm-white/5 pointer-events-none hidden md:block" />
      <div className="absolute right-8 lg:right-16 top-0 bottom-0 w-[1px] bg-warm-white/5 pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Subtle Top Marker */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6 sm:mb-8"
        >
          <span className="w-2 h-2 bg-terracotta rotate-45" />
          <span className="text-xs uppercase tracking-ultra-wide font-mono text-terracotta">
            CONFETTI PLANNER MANIFESTO
          </span>
          <span className="w-12 h-[1px] bg-warm-white/20" />
        </motion.div>

        {/* Massive Brand Statement Typography */}
        <div className="space-y-2 sm:space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black font-display tracking-tight text-warm-white leading-[0.95] select-none">
              CREATIVE THINKING.
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black font-display tracking-tight text-terracotta leading-[0.95] select-none">
              PRECISE EXECUTION.
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black font-display tracking-tight text-warm-white/90 leading-[0.95] select-none">
              MEMORABLE EXPERIENCES.
            </span>
          </motion.div>
        </div>

        {/* Underneath Supporting Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-warm-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <p className="text-xl sm:text-2xl md:text-3xl font-editorial font-light text-warm-white/80 max-w-2xl leading-relaxed">
            “Every project is different. That is exactly how we approach it.”
          </p>

          <div className="flex items-center gap-3 text-xs uppercase font-mono tracking-ultra-wide text-warm-white/40">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            <span>DISCIPLINED RIGOR • UNCOMPROMISING CREATIVITY</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
