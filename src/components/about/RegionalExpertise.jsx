import React from 'react';
import { motion } from 'framer-motion';

export default function RegionalExpertise() {
  return (
    <section className="relative pt-10 sm:pt-14 lg:pt-16 pb-8 sm:pb-10 lg:pb-12 bg-charcoal text-warm-white overflow-hidden bg-dark-grid-pattern border-b border-charcoal-700">
      {/* Subtle ambient terracotta glow in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-terracotta/10 blur-[140px] pointer-events-none rounded-full" />

      {/* Subtle architectural vertical border guides */}
      <div className="absolute left-8 lg:left-16 top-0 bottom-0 w-[1px] bg-warm-white/5 pointer-events-none hidden md:block" />
      <div className="absolute right-8 lg:right-16 top-0 bottom-0 w-[1px] bg-warm-white/5 pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Regional Storytelling */}
          <div className="lg:col-span-6 space-y-6">
            
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
              <span className="text-xs uppercase tracking-ultra-wide font-semibold text-terracotta">
                BASED IN THE UAE
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight text-warm-white leading-[1.1]"
            >
              Local understanding.{' '}
              <span className="block text-terracotta font-editorial italic font-normal">
                International standards.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-warm-white/80 leading-relaxed font-normal"
            >
              Working across the UAE requires a combination of creativity, local knowledge, production relationships and operational experience. We bring these together to deliver projects efficiently while maintaining the quality and consistency expected by modern brands.
            </motion.p>

            {/* Regional Specs Grid */}
            <div className="pt-6 border-t border-warm-white/10 grid grid-cols-2 gap-4">
              <div className="p-4 bg-charcoal-700/60 border border-warm-white/10">
                <span className="text-[10px] font-mono uppercase tracking-ultra-wide text-terracotta block mb-1">
                  HUB & HEADQUARTERS
                </span>
                <span className="text-sm font-bold font-display text-warm-white">
                  Dubai, UAE
                </span>
                <p className="text-xs text-warm-white/60 mt-0.5">
                  Strategic production footprint across the Emirates
                </p>
              </div>

              <div className="p-4 bg-charcoal-700/60 border border-warm-white/10">
                <span className="text-[10px] font-mono uppercase tracking-ultra-wide text-terracotta block mb-1">
                  REGIONAL REACH
                </span>
                <span className="text-sm font-bold font-display text-warm-white">
                  Across All Emirates
                </span>
                <p className="text-xs text-warm-white/60 mt-0.5">
                  Premier exhibition centers & bespoke arenas
                </p>
              </div>
            </div>

            {/* Micro map-line details */}
            <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-architectural text-warm-white/60 pt-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-[2px] bg-terracotta" />
                <span>DUBAI</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-[2px] bg-terracotta" />
                <span>ABU DHABI</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-[2px] bg-terracotta" />
                <span>SHARJAH</span>
              </div>
            </div>

          </div>

          {/* Right Column: Architectural Photography (No Burj Khalifa Cliché) */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[16/11] overflow-hidden bg-sand border border-charcoal/15 shadow-xl group"
            >
              <img
                src="/images/dubai_architecture.jpg"
                alt="Contemporary Dubai exhibition architecture and venue design"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-warm-white text-xs font-mono">
                <span className="bg-charcoal/90 px-3 py-1 border border-warm-white/10 uppercase tracking-wider">
                  MODERN UAE EXHIBITION ARCHITECTURE
                </span>
                <span className="text-warm-white/70">
                  UAE PRODUCTION DIRECTORY
                </span>
              </div>
            </motion.div>

            {/* Terracotta Angular Frame Accent */}
            <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-terracotta pointer-events-none" />
          </div>

        </div>

      </div>
    </section>
  );
}
