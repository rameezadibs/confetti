import React from 'react';
import { motion } from 'framer-motion';

const STATS = [
  {
    number: '150+',
    label: 'Experiences Delivered',
    subtext: 'Exhibition pavilions, galas & launches',
  },
  {
    number: '50+',
    label: 'Brands Collaborated With',
    subtext: 'Global enterprises & UAE entities',
  },
  {
    number: '10+',
    label: 'Years of Creative Production',
    subtext: 'Continuous on-ground regional execution',
  },
  {
    number: 'UAE',
    label: 'Projects Across the Emirates',
    subtext: 'Dubai, Abu Dhabi, Sharjah & beyond',
  },
];

export default function AboutStats() {
  return (
    <section className="relative pt-8 sm:pt-10 lg:pt-12 pb-8 sm:pb-10 lg:pb-12 bg-soft-cream/40 text-charcoal border-b border-charcoal/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Top Label & Client Notice */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 sm:mb-12 pb-5 border-b border-charcoal/10">
          <div className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            <span className="text-xs uppercase tracking-ultra-wide font-semibold text-terracotta">
              EXPERIENCE METRICS
            </span>
          </div>

          <div className="text-[11px] font-mono text-charcoal/40 uppercase tracking-wider">
            * REPRESENTATIVE IMPACT DATA // VERIFIED BY PRODUCTION DIRECTORS
          </div>
        </div>

        {/* Editorial Numbers Row Stretching Across Screen (No Cards!) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 divide-y sm:divide-y-0 lg:divide-x divide-charcoal/15">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`pt-6 sm:pt-0 ${idx > 0 ? 'lg:pl-8' : ''} group`}
            >
              {/* Oversized Typography */}
              <div className="text-5xl sm:text-6xl md:text-7xl font-black font-display tracking-tight text-charcoal group-hover:text-terracotta transition-colors duration-300">
                {stat.number}
              </div>

              {/* Label */}
              <div className="mt-3 text-base sm:text-lg font-bold font-display text-charcoal leading-snug">
                {stat.label}
              </div>

              {/* Small Editorial Description */}
              <p className="mt-1 text-xs text-charcoal/60 font-mono tracking-wide">
                {stat.subtext}
              </p>

              {/* Minimal Terracotta Accent Bar on Hover */}
              <div className="w-8 h-[2px] bg-charcoal/15 group-hover:bg-terracotta group-hover:w-14 transition-all duration-300 mt-4" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
