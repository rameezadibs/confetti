import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building, Globe, Shield, Wrench } from 'lucide-react';
import { AngularCorner } from '../GeometricDecoration';

export default function DubaiExpertise() {
  const hubs = [
    {
      label: 'HUB & HEADQUARTERS',
      title: 'Dubai, UAE',
      description: 'Strategic production coordination, design atelier, and fabrication facility handling projects throughout the emirate.',
    },
    {
      label: 'REGIONAL DELIVERY',
      title: 'Across the Emirates',
      description: 'Seamless event logistics across Dubai, Abu Dhabi, Sharjah, and regional GCC destinations with mobile production teams.',
    },
    {
      label: 'VENUE CAPABILITY',
      title: 'Diverse Venue Typologies',
      description: 'Exhibition Centres • Luxury Hotels • Conference Venues • Arenas • Retail Destinations • Outdoor Event Environments',
    },
  ];

  return (
    <section 
      id="dubai-expertise"
      className="relative py-20 sm:py-24 lg:py-32 bg-soft-cream/40 text-charcoal border-b border-charcoal/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Eyebrow */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
            <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
              DUBAI EXPERTISE • UAE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-charcoal tracking-tight leading-[1.1]">
            Event Production Expertise Across Dubai &amp; the UAE
          </h2>
        </div>

        {/* Two-Column Grid: Copy + High-Quality UAE Production Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Editorial Copy and Strategic Pillars */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4 text-base sm:text-lg text-charcoal-700 font-normal leading-relaxed">
              <p className="font-editorial text-xl sm:text-2xl text-terracotta leading-snug">
                “Dubai&apos;s event landscape ranges from international exhibition halls and luxury hotels to arenas, retail destinations and purpose-built venues. Our production approach combines local operational understanding with the standards expected by international brands.”
              </p>
              <p>
                From complex structural approvals and civil defence compliance to precision acoustics, power grids and fast-turnaround logistical coordination, our production team supports seamless execution across Dubai, Abu Dhabi and the wider Emirates.
              </p>
            </div>

            {/* Three Geographic & Capability Pillars */}
            <div className="space-y-4 pt-2">
              {hubs.map((hub) => (
                <div 
                  key={hub.label}
                  className="p-5 bg-white border border-charcoal/10 transition-all duration-300 hover:border-terracotta hover:shadow-md"
                >
                  <span className="text-[10px] font-mono uppercase tracking-ultra-wide text-terracotta font-semibold block mb-1">
                    {hub.label}
                  </span>
                  <h3 className="text-lg font-display font-bold text-charcoal">
                    {hub.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-500 mt-1 font-normal leading-relaxed">
                    {hub.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: High-Quality UAE Architectural / Production Visual */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative group overflow-hidden border border-charcoal/20 shadow-2xl bg-charcoal">
              <AngularCorner position="top-right" color="terracotta" />
              <AngularCorner position="bottom-left" color="terracotta" />

              <img
                src="/images/dubai_architecture.jpg"
                alt="Dubai event venue architecture and production operations across the UAE"
                className="w-full h-[440px] sm:h-[500px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                width="800"
                height="500"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent pointer-events-none" />

              {/* In-Frame Operational Telemetry */}
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-warm-white/95 backdrop-blur-md border border-charcoal/15 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-ultra-wide text-terracotta block">
                      PRODUCTION CAPACITY
                    </span>
                    <span className="text-sm font-display font-bold text-charcoal">
                      Turnkey In-Country Operations
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-mono text-charcoal-400 block">
                      GEOGRAPHY
                    </span>
                    <span className="text-xs font-mono font-bold text-charcoal">
                      Dubai &bull; Abu Dhabi &bull; UAE
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Operational Metrics */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-4 bg-white border border-charcoal/10">
                <span className="text-[10px] font-mono text-charcoal-400 uppercase block">APPROVALS</span>
                <span className="text-xs font-bold text-charcoal">Civil Defence &amp; Municipality</span>
              </div>
              <div className="p-4 bg-white border border-charcoal/10">
                <span className="text-[10px] font-mono text-charcoal-400 uppercase block">STANDARDS</span>
                <span className="text-xs font-bold text-charcoal">ISO Rigging &amp; Safety</span>
              </div>
              <div className="p-4 bg-white border border-charcoal/10">
                <span className="text-[10px] font-mono text-charcoal-400 uppercase block">NETWORK</span>
                <span className="text-xs font-bold text-terracotta">UAE-Wide Staging Fleet</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
