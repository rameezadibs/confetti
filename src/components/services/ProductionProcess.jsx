import React from 'react';
import { motion } from 'framer-motion';

export default function ProductionProcess() {
  const stages = [
    { number: '01', title: 'Strategy', detail: 'Brief definition, venue feasibility & commercial alignment' },
    { number: '02', title: 'Creative Direction', detail: 'Concept development, spatial narrative & visual identity' },
    { number: '03', title: 'Design', detail: '3D spatial visualization, CAD drafting & guest journey mapping' },
    { number: '04', title: 'Technical Development', detail: 'Structural calculations, AV engineering & authority permits' },
    { number: '05', title: 'Fabrication', detail: 'Bespoke joinery, metalwork, finishing & modular pre-assembly' },
    { number: '06', title: 'Production', detail: 'Lighting, audio, LED screens & system staging integration' },
    { number: '07', title: 'Installation', detail: 'Site build, structural assembly & technical calibration' },
    { number: '08', title: 'Live Execution', detail: 'Show calling, protocol coordination & operational control' },
    { number: '09', title: 'Dismantling', detail: 'Safe de-rigging, sustainable recycling & site handover' },
  ];

  return (
    <section 
      id="process"
      className="relative py-20 sm:py-24 lg:py-32 bg-charcoal text-warm-white overflow-hidden border-b border-charcoal-700"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-terracotta/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
            <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
              ONE PARTNER. COMPLETE DELIVERY.
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-warm-white tracking-tight leading-[1.1]">
            From the first sketch to event day.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-warm-white/70 font-normal leading-relaxed">
            A single, continuous production architecture connecting initial concept through fabrication and live show calling across Dubai and the UAE.
          </p>
        </div>

        {/* Architectural Timeline — Non-card horizontal progression */}
        <div className="relative">
          {/* Continuous Architectural Progression Rail */}
          <div className="hidden xl:block absolute top-[22px] left-0 right-0 h-[2px] bg-gradient-to-r from-terracotta via-terracotta/60 to-terracotta/20 z-0" />

          {/* Desktop Timeline Grid / Mobile Vertical Flow */}
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-9 gap-8 xl:gap-4 relative z-10">
            {stages.map((stage, idx) => (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative flex flex-col pt-0 xl:pt-10"
              >
                {/* Node Marker along the timeline rail */}
                <div className="flex items-center gap-4 xl:gap-0 xl:block mb-3">
                  <div className="w-11 h-11 xl:w-8 xl:h-8 rounded-none border border-terracotta bg-charcoal flex items-center justify-center transition-all duration-300 group-hover:bg-terracotta group-hover:border-warm-white xl:mb-6">
                    <span className="font-mono text-xs font-bold text-terracotta group-hover:text-warm-white transition-colors">
                      {stage.number}
                    </span>
                  </div>

                  {/* Stage Title for mobile view beside the node */}
                  <h3 className="xl:hidden text-lg font-display font-bold text-warm-white group-hover:text-terracotta transition-colors">
                    {stage.title}
                  </h3>
                </div>

                {/* Stage Title for desktop view */}
                <h3 className="hidden xl:block text-base font-display font-bold text-warm-white mb-2 group-hover:text-terracotta transition-colors">
                  {stage.title}
                </h3>

                {/* Stage Detail */}
                <p className="text-xs text-warm-white/60 font-normal leading-relaxed pl-15 xl:pl-0">
                  {stage.detail}
                </p>

                {/* Vertical connecting line for mobile / tablet */}
                {idx < stages.length - 1 && (
                  <div className="xl:hidden w-[1px] h-6 bg-charcoal-700 ml-5 my-2" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer telemetry */}
        <div className="mt-16 pt-8 border-t border-charcoal-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-warm-white/50">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-400 rounded-full" />
            <span>DISCIPLINED CRITICAL PATH MILESTONES &bull; IN-HOUSE WORKSHOPS</span>
          </div>
          <span className="text-terracotta font-semibold">
            SINGLE-SOURCE ACCOUNTABILITY FOR EVERY STAGE
          </span>
        </div>

      </div>
    </section>
  );
}
