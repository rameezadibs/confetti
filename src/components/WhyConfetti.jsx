import React from 'react';
import { motion } from 'framer-motion';
import { Building2, ShieldCheck, Cpu, Compass } from 'lucide-react';

export default function WhyConfetti() {
  const differentiators = [
    {
      number: '01',
      title: 'Bespoke Scenography',
      subtitle: 'Concept-Driven Spatial Architecture',
      description: 'We reject generic rental templates. Our Dubai design studio originates bespoke spatial narratives for global brands that elevate corporate identity into unforgettable physical architecture.',
      icon: Compass,
    },
    {
      number: '02',
      title: 'In-House UAE Workshop',
      subtitle: 'Direct Joinery & CNC Fabrication',
      description: 'Operating our dedicated carpentry, metalworking, and acrylic fabrication facility in the UAE. Zero subcontractor markups, zero third-party delays, and millimetric build precision.',
      icon: Building2,
    },
    {
      number: '03',
      title: 'Certified Engineering & Permits',
      subtitle: 'Civil Defense & Municipality Compliance',
      description: 'Complete in-house management of civil defense approvals, structural calculations, and venue safety compliance with guaranteed on-time sign-off.',
      icon: ShieldCheck,
    },
    {
      number: '04',
      title: 'Broadcast AV & VIP Protocol',
      subtitle: 'Zero-Failure Show Direction',
      description: 'Bilingual international show callers, synchronized lighting, spatial acoustics, and seasoned dignitary protocol for high-profile summits and luxury galas across the UAE.',
      icon: Cpu,
    },
  ];

  return (
    <section
      id="why-confetti"
      role="region"
      aria-label="Why Choose Confetti Planner - Premier Corporate Event Management Company in Dubai, UAE"
      className="relative pt-10 sm:pt-14 pb-16 sm:pb-24 bg-charcoal text-warm-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide mb-3">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
            <span>THE CONFETTI STANDARD</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight">
            Built Different. <br />
            <span className="text-terracotta">Delivered In-House.</span>
          </h2>
          <p className="text-base sm:text-lg text-charcoal-300 font-normal mt-4 leading-relaxed">
            We bridge the gap between creative design agency and heavy-duty industrial fabrication workshop, providing single-source accountability for the UAE’s most ambitious events.
          </p>
        </div>

        {/* 4 Clean Minimalist Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {differentiators.map((diff, index) => {
            const Icon = diff.icon;
            return (
              <motion.div
                key={diff.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 bg-charcoal-900/60 border border-warm-white/10 flex flex-col justify-between hover:border-terracotta/40 transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold text-terracotta">
                      {diff.number}
                    </span>
                    <Icon className="w-5 h-5 text-charcoal-400 group-hover:text-terracotta transition-colors" />
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-1">
                    {diff.title}
                  </h3>
                  <div className="text-xs text-terracotta/90 font-medium mb-3">
                    {diff.subtitle}
                  </div>

                  <p className="text-xs sm:text-sm text-charcoal-300 leading-relaxed font-normal">
                    {diff.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
