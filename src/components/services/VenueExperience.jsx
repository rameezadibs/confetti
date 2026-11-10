import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Landmark, Waves, Tent, ShoppingBag, Briefcase } from 'lucide-react';

export default function VenueExperience() {
  const venues = [
    {
      title: 'Exhibition & Trade Centres',
      desc: 'Seamless coordination for double-deck stands, heavy equipment loads, and official hall contractor protocols.',
      icon: Landmark,
    },
    {
      title: 'Luxury Hotels & Ballrooms',
      desc: 'High-touch black-tie production respecting five-star property protection, acoustic limits, and banquet service flows.',
      icon: Building2,
    },
    {
      title: 'Conference Venues & Auditoriums',
      desc: 'Multi-stage AV integration, simultaneous translation booths, speaker prep suites, and high-density delegate routing.',
      icon: Briefcase,
    },
    {
      title: 'Outdoor & Waterfront Destinations',
      desc: 'Weather-resilient staging, temporary power generation, wind-load certified structures, and ambient skyline integration.',
      icon: Waves,
    },
    {
      title: 'Malls & Retail Destinations',
      desc: 'Strict overnight installation windows, mall management compliance, and high-footfall interactive pop-up safety.',
      icon: ShoppingBag,
    },
    {
      title: 'Temporary Structures & Pavilions',
      desc: 'Custom climate-controlled geodesic domes, clear-span pavilions, and custom architectural temporary buildouts.',
      icon: Tent,
    },
  ];

  return (
    <section 
      id="venues"
      className="relative py-20 sm:py-24 lg:py-32 bg-soft-cream/30 text-charcoal border-b border-charcoal/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Eyebrow and H2 */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
            <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
              PHYSICAL REALM EXPERTISE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-charcoal tracking-tight leading-[1.1]">
            Designed for Dubai’s Exhibition, Hospitality &amp; Event Environment
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed">
            Every physical venue operates under unique architectural boundaries, ceiling heights, access hours, and municipal safety regulations. Our team delivers turnkey projects across Dubai’s major exhibition, hospitality and corporate event environments.
          </p>
        </div>

        {/* Structured 6-Grid Venue Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {venues.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 sm:p-7 bg-white border border-charcoal/10 transition-all duration-300 hover:border-terracotta hover:shadow-lg group"
              >
                <div className="w-10 h-10 bg-soft-cream/80 border border-charcoal/10 flex items-center justify-center text-charcoal group-hover:bg-terracotta group-hover:text-white transition-colors mb-5">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-lg sm:text-xl font-display font-bold text-charcoal group-hover:text-terracotta transition-colors">
                  {v.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-charcoal-500 font-normal leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Compliant Context Note */}
        <div className="mt-10 p-4 bg-white/80 border border-charcoal/10 text-xs text-charcoal-500 font-mono flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>OPERATIONAL INTEGRATION WITH LEADING VENUE PROTOCOLS</span>
          <span className="text-terracotta font-semibold">DUBAI &bull; ABU DHABI &bull; SHARJAH</span>
        </div>

      </div>
    </section>
  );
}
