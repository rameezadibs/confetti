import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AngularCorner } from '../GeometricDecoration';

export default function ExhibitionService({ onOpenPlanModal }) {
  const capabilities = [
    'Bespoke Exhibition Stand Design',
    'Double-Deck Exhibition Pavilions',
    'Custom Joinery & Fabrication',
    'Structural Engineering Coordination',
    'Interactive LED Integration',
    'VIP Hospitality Lounges',
    'Graphics & Branding',
    'Installation & Dismantling',
    'Exhibition Project Management',
  ];

  return (
    <section 
      id="service-exhibitions"
      className="relative py-20 sm:py-24 lg:py-32 bg-warm-white text-charcoal border-b border-charcoal/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* TOP SECTION IDENTIFIER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-12 sm:mb-16 border-b border-charcoal/15 gap-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl sm:text-5xl font-mono font-light text-terracotta tracking-tighter">
              01
            </span>
            <div className="h-8 w-[1px] bg-charcoal/20" />
            <div>
              <span className="block text-[11px] uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
                EXHIBITION STANDS • DUBAI
              </span>
              <span className="text-xs text-charcoal-400 font-mono">
                BESPOKE TRADE PAVILIONS &bull; UAE FABRICATION
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-charcoal-500">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            <span>TRADE CENTRES &bull; EXPO VENUES &bull; GLOBAL EXHIBITORS</span>
          </div>
        </div>

        {/* IMAGE-HEAVY ARCHITECTURAL LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-charcoal tracking-tight leading-[1.1]">
                Exhibition Stands in Dubai
              </h2>
              <p className="mt-4 text-xl sm:text-2xl font-editorial font-light text-terracotta leading-snug">
                Custom exhibition architecture engineered for attention, engagement and performance.
              </p>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed">
              <p>
                Confetti Planner designs and delivers bespoke exhibition stands and double-deck pavilions for major trade shows across Dubai and the UAE. From concept development and technical drawings to fabrication, installation and final handover, every environment is developed around the brand, visitor journey and exhibition objective.
              </p>
            </div>

            {/* Structured Architectural List of Capabilities */}
            <div className="pt-4 border-t border-charcoal/15">
              <h3 className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-charcoal mb-4">
                CORE EXHIBITION CAPABILITIES
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {capabilities.map((cap) => (
                  <div key={cap} className="flex items-start gap-2.5 py-1.5 border-b border-charcoal/5 group">
                    <span className="w-1.5 h-1.5 bg-terracotta rotate-45 mt-2 flex-shrink-0 transition-transform group-hover:scale-125" />
                    <span className="text-xs sm:text-sm font-medium text-charcoal group-hover:text-terracotta transition-colors">
                      {cap}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Service Page Link & Modal CTA */}
            <div className="pt-4 flex flex-wrap items-center gap-4 sm:gap-6">
              <Link
                to="/services/exhibition-stands-dubai"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-charcoal hover:bg-terracotta text-warm-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span>Explore Exhibition Stands</span>
                <ArrowUpRight className="w-4 h-4 text-terracotta group-hover:text-white transition-colors" />
              </Link>

              <button
                onClick={() => onOpenPlanModal('Exhibition Stands')}
                className="text-xs font-mono font-semibold text-terracotta hover:text-charcoal transition-colors cursor-pointer"
              >
                Request Stand Quote →
              </button>
            </div>

          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="relative group overflow-hidden border border-charcoal/20 shadow-xl bg-charcoal">
              <AngularCorner position="top-right" color="terracotta" />
              <AngularCorner position="bottom-left" color="terracotta" />

              <img
                src="/images/exhibition_stand.jpg"
                alt="Custom double deck exhibition stand at Dubai trade show"
                className="w-full h-[440px] sm:h-[500px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                width="800"
                height="500"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 p-4 bg-warm-white/95 backdrop-blur-md border border-charcoal/15 shadow-md flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-ultra-wide text-terracotta block">
                    PROJECT PROFILE
                  </span>
                  <span className="font-display text-sm font-bold text-charcoal">
                    Double-Deck Exhibition Pavilion
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-mono text-charcoal-400 block">
                    VENUE COMPLIANCE
                  </span>
                  <span className="text-xs font-mono font-bold text-charcoal">
                    Civil Defence Approved
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 bg-soft-cream/60 border border-charcoal/10 text-center">
                <span className="text-[10px] uppercase font-mono text-charcoal-400 block">SCALE</span>
                <span className="text-sm font-bold font-display text-charcoal">Up to 2,500m²</span>
              </div>
              <div className="p-4 bg-soft-cream/60 border border-charcoal/10 text-center">
                <span className="text-[10px] uppercase font-mono text-charcoal-400 block">STRUCTURE</span>
                <span className="text-sm font-bold font-display text-charcoal">Double-Deck / Steel</span>
              </div>
              <div className="p-4 bg-soft-cream/60 border border-charcoal/10 text-center">
                <span className="text-[10px] uppercase font-mono text-charcoal-400 block">FABRICATION</span>
                <span className="text-sm font-bold font-display text-terracotta">UAE Facility</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
