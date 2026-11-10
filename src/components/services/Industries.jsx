import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Industries() {
  const [hoveredIndustry, setHoveredIndustry] = useState(null);

  const industries = [
    { name: 'Automotive', scope: 'Dynamic vehicle unveilings, drive experiences & press reveals' },
    { name: 'Technology', scope: 'Keynote summits, interactive demo lounges & product reveals' },
    { name: 'Real Estate', scope: 'Mega project launches, investor galas & sales centre activations' },
    { name: 'Hospitality', scope: 'Destination inaugurations, culinary galas & experiential brand takeovers' },
    { name: 'Luxury', scope: 'Private VIP dinners, brand pop-ups & bespoke scenography' },
    { name: 'Finance', scope: 'Annual shareholder meetings, C-suite summits & awards banquets' },
    { name: 'Government', scope: 'Official ceremonies, diplomatic protocol & public national celebrations' },
    { name: 'Healthcare', scope: 'Medical congresses, scientific symposia & interactive exhibit stands' },
    { name: 'Retail', scope: 'Mall activations, experiential pop-up buildouts & brand flagships' },
    { name: 'Aviation', scope: 'Airshow hospitality pavilions, fleet announcements & executive chalets' },
    { name: 'Energy', scope: 'Trade expo pavilions, infrastructure summits & executive networking' },
    { name: 'Professional Services', scope: 'Partner conventions, client appreciation galas & leadership forums' },
  ];

  return (
    <section 
      id="industries"
      className="relative py-20 sm:py-24 lg:py-32 bg-warm-white text-charcoal border-b border-charcoal/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Eyebrow and H2 */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
            <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
              SECTOR EXPERTISE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-charcoal tracking-tight leading-[1.1]">
            Experiences Built Around Your Industry
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
            From regulated financial summits to avant-garde automotive reveals, each sector commands distinct regulatory protocols, technical standards, and audience expectations.
          </p>
        </div>

        {/* Editorial Typographic Matrix (Not 12 Icon Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-charcoal/15">
          {industries.map((ind, idx) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              onMouseEnter={() => setHoveredIndustry(ind.name)}
              onMouseLeave={() => setHoveredIndustry(null)}
              className="group relative p-6 sm:p-8 border-r border-b border-charcoal/15 transition-all duration-300 hover:bg-soft-cream/40"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="font-mono text-xs text-charcoal-300 group-hover:text-terracotta transition-colors">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="w-1.5 h-1.5 bg-charcoal-200 group-hover:bg-terracotta rotate-45 transition-colors" />
              </div>

              <h3 className="text-xl sm:text-2xl font-display font-bold text-charcoal group-hover:text-terracotta transition-colors">
                {ind.name}
              </h3>

              <p className="mt-2 text-xs sm:text-sm text-charcoal-500 font-normal leading-relaxed">
                {ind.scope}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Context Strip */}
        <div className="mt-10 pt-6 border-t border-charcoal/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-charcoal-400">
          <span>TAILORED TECHNICAL &amp; PRODUCTION RIDER COMPLIANCE</span>
          <span className="text-terracotta font-semibold">DUBAI &bull; ABU DHABI &bull; GCC</span>
        </div>

      </div>
    </section>
  );
}
