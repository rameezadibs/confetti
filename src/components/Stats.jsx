import React from 'react';
import { motion } from 'framer-motion';
import { ConfettiFragments } from './GeometricDecoration';

export default function Stats() {
  const stats = [
    {
      value: '150+',
      label: 'Experiences Delivered',
      detail: 'From high-profile galas to international expo builds',
    },
    {
      value: '50+',
      label: 'Brands Collaborated With',
      detail: 'Multinational corporations, luxury houses & government bodies',
    },
    {
      value: '10+',
      label: 'Years of Creative Production',
      detail: 'Seasoned in-house directors and master fabricators',
    },
    {
      value: 'UAE',
      label: 'Across All Emirates',
      detail: 'Seamless delivery in Dubai, Abu Dhabi, Sharjah & beyond',
    },
  ];

  return (
    <section className="relative pt-10 sm:pt-14 pb-10 sm:pb-12 bg-charcoal text-warm-white overflow-hidden bg-dark-grid-pattern border-t border-b border-warm-white/10">
      {/* Restrained light geometric confetti shards */}
      <ConfettiFragments count={5} theme="dark" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Label */}
        <div className="flex items-center justify-between mb-8 sm:mb-12">
          <div className="flex items-center gap-3 text-terracotta text-xs font-bold uppercase tracking-ultra-wide">
            <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
            <span>MEASURED IMPACT</span>
          </div>
          <span className="text-[11px] text-warm-white/50 font-mono uppercase tracking-wider">
            [ Verified Studio Metrics • UAE ]
          </span>
        </div>

        {/* Minimal Editorial Statistics Grid (Dark Theme with Hairline Dividers) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-warm-white/15">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="py-8 sm:py-4 px-4 sm:px-8 flex flex-col justify-between group hover:bg-charcoal-700/30 transition-colors duration-300"
            >
              <div>
                {/* Oversized Typography */}
                <div className="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight">
                  <span className="group-hover:text-terracotta transition-colors duration-300">
                    {stat.value}
                  </span>
                </div>

                <div className="text-base sm:text-lg font-display font-bold text-warm-white mt-3">
                  {stat.label}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-warm-white/10 text-xs text-warm-white/60 font-normal leading-relaxed">
                {stat.detail}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footnote note */}
        <div className="mt-12 text-center">
          <p className="text-[11px] text-warm-white/40 italic">
            * Benchmark figures reflecting Confetti Planner studio delivery and experiential production across the United Arab Emirates.
          </p>
        </div>

      </div>
    </section>
  );
}
