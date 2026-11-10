import React from 'react';
import { motion } from 'framer-motion';

export default function WhyConfetti() {
  const reasons = [
    {
      number: '01',
      statement: 'Creative thinking backed by production reality.',
      details: 'Ideas remain connected to how they will actually be built and delivered. We eliminate the friction between conceptual designers and fabrication crews with buildable engineering from day one.',
    },
    {
      number: '02',
      statement: 'Dubai-based operational understanding.',
      details: 'Deep familiarity with UAE venue regulations, municipality permits, civil defence compliance, and the fast-paced logistical landscape of Dubai, Abu Dhabi and across the Emirates.',
    },
    {
      number: '03',
      statement: 'One team from concept to execution.',
      details: 'Creative, fabrication, technical and live production remain seamlessly aligned throughout delivery under a single senior producer.',
    },
    {
      number: '04',
      statement: 'Bespoke rather than template-driven.',
      details: 'Every environment is developed around the brand, visitor journey, and exhibition objective rather than recycled modular structures.',
    },
    {
      number: '05',
      statement: 'Built around the audience experience.',
      details: 'From spatial acoustics and sightlines to participatory tactile moments, every square meter is calibrated to engage, inform, and inspire.',
    },
  ];

  return (
    <section 
      id="why-confetti"
      className="relative py-20 sm:py-24 lg:py-32 bg-charcoal text-warm-white overflow-hidden bg-dark-grid-pattern border-b border-charcoal-700"
    >
      {/* Subtle ambient terracotta glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[400px] bg-terracotta/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Eyebrow and H2 */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
            <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
              THE CONFETTI ADVANTAGE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-warm-white tracking-tight leading-[1.1]">
            Why Brands Choose Confetti Planner
          </h2>
          <p className="mt-4 text-base sm:text-lg text-warm-white/70 font-normal leading-relaxed">
            Corporate event production in Dubai requires a partner who pairs bold architectural thinking with rigorous in-country execution.
          </p>
        </div>

        {/* Large Structured Rows with Thin Terracotta Dividers (No Icon Cards) */}
        <div className="border-t border-terracotta/40">
          {reasons.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group py-8 sm:py-12 border-b border-terracotta/30 transition-colors duration-300 hover:bg-warm-white/[0.02]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline">
                {/* Number */}
                <div className="lg:col-span-1">
                  <span className="font-mono text-3xl sm:text-4xl font-light text-terracotta tracking-tighter">
                    {item.number}
                  </span>
                </div>

                {/* Large Horizontal Statement */}
                <div className="lg:col-span-7">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-warm-white group-hover:text-terracotta transition-colors leading-snug">
                    {item.statement}
                  </h3>
                </div>

                {/* Details */}
                <div className="lg:col-span-4">
                  <p className="text-xs sm:text-sm text-warm-white/70 font-normal leading-relaxed">
                    {item.details}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
