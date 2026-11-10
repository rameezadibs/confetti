import React from 'react';
import { motion } from 'framer-motion';

export default function Stats() {
  const stats = [
    {
      value: '10+',
      unit: 'Years',
      label: 'Bespoke Production',
      detail: 'Master carpenters, technical directors & in-house joinery',
    },
    {
      value: '150+',
      unit: 'Events',
      label: 'Curated Experiences',
      detail: 'From double-deck pavilions to luxury royal galas',
    },
    {
      value: '50k+',
      unit: 'Guests',
      label: 'Wowed Across UAE',
      detail: 'High-profile summits, summits, activations & trade expos',
    },
    {
      value: '100%',
      unit: 'Turnkey',
      label: 'Direct Delivery',
      detail: 'In-house workshop fabrication with zero third-party delay',
    },
  ];

  const tickerItems = [
    'Bespoke Exhibition Stands',
    'Corporate Galas & Awards',
    'High-Impact Product Launches',
    'Summits & Conferences',
    'Experiential Brand Activations',
    '100% In-House UAE Fabrication',
    'Civil Defense & Structural Permits',
  ];

  return (
    <section className="relative bg-charcoal text-warm-white overflow-hidden border-t border-b border-warm-white/10">
      
      {/* Sleek Moving Ticker Ribbon */}
      <div className="py-3.5 bg-charcoal-900 border-b border-warm-white/10 overflow-hidden select-none">
        <div className="flex whitespace-nowrap animate-marquee pl-6 sm:pl-10">
          <div className="flex items-center gap-8 text-[11px] font-mono tracking-widest uppercase text-warm-white/70">
            <span className="text-terracotta">✦</span>
            {tickerItems.map((item, idx) => (
              <React.Fragment key={idx}>
                <span>{item}</span>
                <span className="text-terracotta">✦</span>
              </React.Fragment>
            ))}
          </div>
          <div className="flex items-center gap-8 text-[11px] font-mono tracking-widest uppercase text-warm-white/70 ml-8" aria-hidden="true">
            <span className="text-terracotta">✦</span>
            {tickerItems.map((item, idx) => (
              <React.Fragment key={`repeat-${idx}`}>
                <span>{item}</span>
                <span className="text-terracotta">✦</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* 4 Minimal Metric Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-8 sm:pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 divide-y sm:divide-y-0 sm:divide-x divide-warm-white/10">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`flex flex-col justify-between ${index !== 0 ? 'sm:pl-8' : ''} ${index > 1 ? 'pt-8 sm:pt-0' : ''}`}
            >
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight">
                    {stat.value}
                  </span>
                </div>
                <div className="text-sm font-display font-bold text-warm-white mt-2">
                  {stat.label}
                </div>
              </div>

              <p className="text-xs text-warm-white/50 mt-3 font-normal leading-relaxed">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
}
