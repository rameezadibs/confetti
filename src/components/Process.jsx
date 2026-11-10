import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Hammer, Rocket } from 'lucide-react';
import { ConfettiFragments } from './GeometricDecoration';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      icon: Search,
      tag: 'Strategic Alignment',
      summary: 'Understanding the brand, audience and objective.',
      detail: 'Deep dive into brand guidelines, audience psychology, venue parameters, and core narrative targets to establish an unshakeable experiential thesis.',
    },
    {
      num: '02',
      title: 'Design',
      icon: PenTool,
      tag: 'Spatial Architecture',
      summary: 'Transforming strategy into a visual and experiential concept.',
      detail: 'Photorealistic 3D renders, architectural layouts, lighting plots, acoustic simulations, and sensory material boards crafted for stakeholder sign-off.',
    },
    {
      num: '03',
      title: 'Produce',
      icon: Hammer,
      tag: 'Technical Fabrication',
      summary: 'Managing suppliers, fabrication, logistics and technical production.',
      detail: 'Precision carpentry, metal fabrication, rigging permits, custom LED programming, and comprehensive logistics orchestration under tight UAE timelines.',
    },
    {
      num: '04',
      title: 'Deliver',
      icon: Rocket,
      tag: 'Flawless Live Execution',
      summary: 'Executing every detail and bringing the experience to life.',
      detail: 'Rehearsals, time-coded show calling, VIP guest flow management, real-time crisis contingencies, and spotless handoff from opening to closing.',
    },
  ];

  return (
    <section id="process" className="relative pt-8 sm:pt-10 pb-16 sm:pb-20 bg-warm-white border-t border-charcoal/10 overflow-hidden bg-grid-pattern">
      <ConfettiFragments count={5} theme="terracotta" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-28">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide mb-3">
            <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
            <span>HOW WE OPERATE</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-charcoal tracking-tight">
            From Idea to Experience
          </h2>
          <p className="text-base sm:text-lg text-charcoal-500 font-normal mt-3">
            A disciplined four-phase production roadmap designed to eliminate uncertainty and maximize emotional resonance.
          </p>
        </div>

        {/* Horizontal Timeline on Desktop */}
        <div className="relative">
          
          {/* Continuous Architectural Connection Line */}
          <div className="hidden lg:block absolute top-[52px] left-[6%] right-[6%] h-[2px] bg-charcoal/15 z-0">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-gradient-to-r from-terracotta via-terracotta to-champagne origin-left"
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="group relative flex flex-col items-start lg:items-center lg:text-center p-6 sm:p-8 bg-warm-white border border-charcoal/10 hover:border-terracotta/40 hover:shadow-xl transition-all duration-300"
                >
                  {/* Step Node / Indicator */}
                  <div className="w-14 h-14 bg-soft-cream border-2 border-charcoal/20 group-hover:border-terracotta text-charcoal group-hover:text-terracotta flex items-center justify-center transition-all duration-300 shadow-sm mb-6 relative">
                    <span className="font-display font-bold text-sm tracking-wider">
                      {step.num}
                    </span>

                    {/* Terracotta geometric accent dot on node */}
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-terracotta rotate-45" />
                  </div>

                  {/* Subtitle tag */}
                  <span className="text-[10px] uppercase font-bold tracking-widest text-terracotta mb-1 block">
                    {step.tag}
                  </span>

                  {/* Title */}
                  <h3 className="text-2xl font-display font-bold text-charcoal mb-3 group-hover:text-terracotta transition-colors duration-300">
                    {step.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-sm font-semibold text-charcoal mb-2 leading-snug">
                    {step.summary}
                  </p>

                  {/* Detail */}
                  <p className="text-xs text-charcoal-500 leading-relaxed font-normal">
                    {step.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
