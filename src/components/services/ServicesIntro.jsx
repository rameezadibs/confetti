import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function ServicesIntro() {
  const lifecycleSteps = [
    { step: '01', title: 'Strategy', desc: 'Commercial Goals & Audience Insights' },
    { step: '02', title: 'Space', desc: 'Architectural Design & 3D Spatial Plans' },
    { num: '03', title: 'Production', desc: 'In-House UAE Build, AV & Rigging' },
    { step: '04', title: 'Experience', desc: 'Live Show Calling & Flawless Delivery' },
  ];

  return (
    <section 
      id="services-positioning" 
      className="relative py-16 sm:py-20 lg:py-24 bg-soft-cream/40 text-charcoal border-b border-charcoal/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
          <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
            WHAT WE DO
          </span>
          <span className="w-12 h-[1px] bg-charcoal/20" />
        </motion.div>

        {/* Large Editorial Statement & Two Column Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-charcoal tracking-tight leading-[1.15]"
            >
              Strategy. Space.{' '}
              <span className="text-terracotta">Production.</span> Experience.
            </motion.h2>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-base sm:text-lg text-charcoal-700 font-normal leading-relaxed"
            >
              Every event begins with an objective. We translate that objective into a physical and emotional experience through creative direction, spatial design, fabrication, technical production and precise on-site execution.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-sm text-charcoal-500 font-normal leading-relaxed"
            >
              Based in Dubai, our team supports projects across exhibition halls, conference venues, hotels, arenas, retail destinations and bespoke event spaces throughout the UAE.
            </motion.p>
          </div>

        </div>

        {/* Elegant Linear Graphic */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-14 sm:mt-18 pt-10 sm:pt-12 border-t border-charcoal/15"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] uppercase tracking-ultra-wide font-mono text-charcoal-400">
              DISCIPLINED EVENT ARCHITECTURE WORKFLOW
            </span>
            <span className="text-[11px] font-mono text-terracotta font-semibold">
              DUBAI TURNKEY EXECUTION
            </span>
          </div>

          {/* Desktop Horizontally Connected Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {lifecycleSteps.map((item, idx) => (
              <div 
                key={item.title} 
                className="group relative bg-warm-white border border-charcoal/10 p-5 transition-all duration-300 hover:border-terracotta hover:shadow-md"
              >
                {/* Step Connector Line on Desktop */}
                {idx < lifecycleSteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-20 text-charcoal-300 group-hover:text-terracotta transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                )}

                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-terracotta">
                    {item.step || `0${idx + 1}`}
                  </span>
                  <span className="w-1.5 h-1.5 bg-charcoal-300 group-hover:bg-terracotta rotate-45 transition-colors" />
                </div>

                <div className="font-display text-lg font-bold text-charcoal tracking-tight group-hover:text-terracotta transition-colors">
                  {item.title}
                </div>
                <div className="text-xs text-charcoal-500 mt-1 font-normal leading-snug">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
