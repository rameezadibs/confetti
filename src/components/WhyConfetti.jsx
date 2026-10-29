import React from 'react';
import { motion } from 'framer-motion';
import { ConfettiFragments } from './GeometricDecoration';
import { Building2, ShieldCheck, Cpu, Compass, MapPin } from 'lucide-react';

export default function WhyConfetti() {
  const differentiators = [
    {
      number: '01',
      code: 'STD // SCENO-DXB',
      title: 'Bespoke Dubai Scenography',
      subtitle: 'Concept-Driven Spatial Architecture',
      description: 'We reject generic banquet decor and rental templates. Our Dubai design studio originates bespoke spatial narratives for Fortune 500 brands and global enterprises that elevate corporate identity into living art.',
      dubaiPill: 'DUBAI • ABU DHABI • GCC',
      icon: Compass,
    },
    {
      number: '02',
      code: 'STD // FAB-UAE',
      title: 'In-House Dubai Workshop',
      subtitle: 'Direct Joinery & Structural CNC Fabrication',
      description: 'Operating our own dedicated carpentry, metalworking, and acrylic fabrication facility in the UAE. Zero subcontractor markups, zero third-party delays, and millimetric build precision for custom exhibition pavilions.',
      dubaiPill: '100% DIRECT UAE WORKSHOP',
      icon: Building2,
    },
    {
      number: '03',
      code: 'STD // PERMIT-DCD',
      title: 'Full Safety & Engineering Permits',
      subtitle: 'Civil Defense & Regulatory Mastery',
      description: 'Complete in-house processing of civil defense, structural engineering approvals, and municipality health & safety compliance with guaranteed on-time sign-off.',
      dubaiPill: 'CIVIL DEFENSE & STRUCTURAL COMPLIANCE',
      icon: ShieldCheck,
    },
    {
      number: '04',
      code: 'STD // SHOW-VIP',
      title: 'Broadcast AV & VIP Protocol',
      subtitle: 'Zero-Failure High-Stakes Show Direction',
      description: 'Bilingual international show callers, GrandMA3 synchronized lighting, spatial acoustics, and seasoned royal/C-Suite protocol for high-profile summits and luxury galas across the UAE.',
      dubaiPill: 'C-SUITE & DIGNITARY PROTOCOL',
      icon: Cpu,
    },
  ];

  return (
    <section
      id="why-confetti"
      role="region"
      aria-label="Why Choose Confetti Planner - Premier Corporate Event Management Company in Dubai, UAE"
      itemScope
      itemType="https://schema.org/ItemList"
      className="relative pt-10 sm:pt-14 pb-20 sm:pb-28 bg-charcoal text-warm-white overflow-hidden bg-dark-grid-pattern"
    >
      {/* Hidden Structured Data for Dubai SEO Ranking */}
      <meta itemProp="name" content="Why Choose Confetti Planner for Corporate Events in Dubai" />
      <meta itemProp="description" content="Discover why global conglomerates and UAE enterprises choose Confetti Planner: in-house Dubai fabrication, bespoke structural permits, and zero-failure event direction." />
      <meta itemProp="numberOfItems" content="4" />

      {/* Restrained light geometric confetti shards */}
      <ConfettiFragments count={6} theme="dark" />

      {/* Subtle architectural accent geometric polygon */}
      <div className="absolute -top-12 -right-12 w-96 h-96 border border-warm-white/5 rotate-45 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ============================================================== */}
        {/* 1. SECTION HEADER (DUBAI-FOCUSED SEO HEADING)                  */}
        {/* ============================================================== */}
        <div className="max-w-4xl mb-12 sm:mb-16">
          {/* Eyebrow */}
          <div className="flex flex-wrap items-center gap-3 text-terracotta text-xs font-bold uppercase tracking-ultra-wide mb-4">
            <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
            <span>WHY CONFETTI // THE DUBAI ADVANTAGE</span>
            <div className="h-[1px] w-8 bg-warm-white/10 hidden sm:block" />
            <span className="text-warm-white/60 font-mono text-[11px] font-normal hidden sm:inline">
              TURNKEY EXECUTION • UAE HEADQUARTERS
            </span>
          </div>

          {/* H2 Heading with Screen Reader SEO Keyword Context */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.12]">
            <span className="sr-only">
              Why Confetti Planner is the Leading Corporate Event Management Company in Dubai & UAE — 
            </span>
            Built around ideas.{' '}
            <span className="text-terracotta block sm:inline">
              Delivered with precision.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-charcoal-200 font-light leading-relaxed max-w-2xl mt-4">
            In a city defined by architectural spectacle, we give visionary brands the technical rigor, in-house fabrication, and flawless show direction required to stand out across Dubai.
          </p>
        </div>

        {/* ============================================================== */}
        {/* 2. 4 ARCHITECTURAL PILLARS (SCHEMA INDEXED LIST ITEMS)        */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-warm-white/15 divide-y md:divide-y-0 md:divide-x divide-warm-white/15">
          {differentiators.map((diff, index) => {
            const DiffIcon = diff.icon;
            return (
              <motion.article
                key={diff.number}
                role="article"
                aria-label={diff.title}
                itemScope
                itemType="https://schema.org/ListItem"
                itemProp="itemListElement"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="py-10 px-6 sm:px-8 group hover:bg-charcoal-700/50 transition-colors duration-500 relative flex flex-col justify-between"
              >
                {/* Microdata Meta Tags */}
                <meta itemProp="position" content={`${index + 1}`} />
                <meta itemProp="name" content={diff.title} />
                <meta itemProp="description" content={diff.description} />

                {/* Subtle top indicator on hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-terracotta opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Top Number & Icon Row */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-4xl sm:text-5xl font-light text-warm-white/30 group-hover:text-terracotta transition-colors duration-300">
                      {diff.number}
                    </span>
                    <div className="w-8 h-8 rounded-none bg-warm-white/5 border border-warm-white/10 flex items-center justify-center text-terracotta group-hover:bg-terracotta group-hover:text-white transition-colors duration-300">
                      <DiffIcon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-display font-bold text-white mb-1.5 tracking-wide group-hover:text-warm-white">
                    {diff.title}
                  </h3>

                  {/* Subtitle */}
                  <div className="text-[11px] font-mono text-terracotta font-semibold uppercase tracking-wider mb-3">
                    {diff.subtitle}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-warm-white/70 font-light leading-relaxed">
                    {diff.description}
                  </p>
                </div>

                {/* Bottom Dubai Pillar Tag */}
                <div className="mt-8 pt-4 border-t border-warm-white/10 flex items-center justify-between text-[10px] text-warm-white/50 uppercase tracking-widest font-mono">
                  <span>{diff.dubaiPill}</span>
                  <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
                </div>

              </motion.article>
            );
          })}
        </div>

        {/* ============================================================== */}
        {/* 3. DUBAI ATELIER CREDO & GEOGRAPHIC AUTHORITY BAR              */}
        {/* ============================================================== */}
        <div className="mt-14 pt-6 border-t border-warm-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-warm-white/60">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-terracotta" />
            <span className="uppercase tracking-widest font-semibold text-warm-white">
              The Confetti Dubai Standard:
            </span>
            <span className="text-charcoal-200">100% In-House Turnkey Execution With Zero Subcontracting Risk.</span>
          </div>

          <div className="uppercase tracking-wider font-mono text-[11px] text-terracotta flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 inline" />
            <span>DUBAI • ABU DHABI • UAE • GCC</span>
          </div>
        </div>

      </div>
    </section>
  );
}
