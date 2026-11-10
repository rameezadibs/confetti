import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Crown } from 'lucide-react';
import { AngularCorner } from '../GeometricDecoration';

export default function GalaService({ onOpenPlanModal }) {
  const capabilities = [
    'Creative Event Direction',
    'Stage & Set Design',
    'Gala Production',
    'Awards Ceremony Production',
    'Lighting & Audio',
    'Entertainment Coordination',
    'Executive & VIP Protocol',
    'Banquet Environment Design',
    'Show Calling',
    'Event Styling',
  ];

  return (
    <section 
      id="service-galas"
      className="relative py-20 sm:py-24 lg:py-32 bg-charcoal text-warm-white overflow-hidden bg-dark-grid-pattern border-b border-charcoal-700"
    >
      <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] bg-terracotta/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* TOP SECTION IDENTIFIER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-12 sm:mb-16 border-b border-warm-white/10 gap-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl sm:text-5xl font-mono font-light text-terracotta tracking-tighter">
              02
            </span>
            <div className="h-8 w-[1px] bg-warm-white/20" />
            <div>
              <span className="block text-[11px] uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
                CORPORATE GALAS • DUBAI
              </span>
              <span className="text-xs text-warm-white/50 font-mono">
                BLACK-TIE EVENINGS &bull; ANNUAL CEREMONIES &bull; AWARDS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-warm-white/40">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            <span>EXECUTIVE DESTINATIONS &bull; FIVE-STAR BALLROOMS &bull; C-SUITE</span>
          </div>
        </div>

        {/* Headline Banner */}
        <div className="max-w-4xl mb-12 sm:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-warm-white tracking-tight leading-[1.1]">
            Corporate Gala Events in Dubai
          </h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-editorial font-light text-terracotta leading-snug">
            Elegant corporate evenings produced with theatrical precision.
          </p>
        </div>

        {/* Wide Photography */}
        <div className="relative mb-14 overflow-hidden border border-warm-white/10 shadow-2xl group">
          <AngularCorner position="top-left" color="terracotta" />
          <AngularCorner position="bottom-right" color="terracotta" />

          <img
            src="/images/corporate_gala.jpg"
            alt="Corporate gala stage production in Dubai"
            className="w-full h-[400px] sm:h-[500px] lg:h-[560px] object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            width="1200"
            height="560"
            loading="lazy"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-900/30 to-transparent pointer-events-none" />

          <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-6 p-6 bg-charcoal-900/80 backdrop-blur-md border border-warm-white/10">
            <div>
              <div className="flex items-center gap-2 text-terracotta text-[10px] font-mono uppercase tracking-ultra-wide mb-1">
                <Crown className="w-3.5 h-3.5" />
                <span>CEREMONIAL EXCELLENCE</span>
              </div>
              <p className="text-base sm:text-lg font-display font-semibold text-warm-white max-w-xl">
                Grand Ballroom Scenography with Synchronized Theatrical Rigging &amp; VIP Seating Architecture
              </p>
            </div>

            <div className="flex items-center gap-6 text-xs font-mono text-warm-white/70">
              <div>
                <span className="text-[10px] uppercase text-terracotta block">ATTENDANCE</span>
                <span className="font-bold text-warm-white">Up to 1,500 VIPs</span>
              </div>
              <div className="h-8 w-[1px] bg-warm-white/10" />
              <div>
                <span className="text-[10px] uppercase text-terracotta block">SHOW CALLING</span>
                <span className="font-bold text-warm-white">Minute-by-Minute</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Copy & Capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-6 space-y-5 text-base sm:text-lg text-warm-white/80 font-normal leading-relaxed">
            <p>
              From annual corporate celebrations and awards evenings to milestone events and executive dinners, Confetti Planner produces sophisticated gala experiences across Dubai and the UAE.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4 sm:gap-6">
              <Link
                to="/services/corporate-galas-dubai"
                className="group inline-flex items-center gap-3 px-7 py-4 bg-terracotta hover:bg-terracotta-600 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-xl"
              >
                <span>Explore Corporate Galas</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <button
                onClick={() => onOpenPlanModal('Corporate Galas')}
                className="text-xs font-mono font-semibold text-terracotta hover:text-white transition-colors cursor-pointer"
              >
                Request Gala Proposal →
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-charcoal-800/60 border border-warm-white/10 p-6 sm:p-8">
            <h3 className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta mb-6 flex items-center justify-between">
              <span>GALA PRODUCTION CAPABILITIES</span>
              <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {capabilities.map((cap, i) => (
                <div key={cap} className="flex items-center gap-3 py-2 border-b border-warm-white/5">
                  <span className="text-xs font-mono text-terracotta">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-warm-white/90">
                    {cap}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-warm-white/10 flex items-center justify-between text-xs font-mono text-warm-white/40">
              <span>DUBAI &bull; ABU DHABI LUXURY DESTINATIONS</span>
              <span className="text-terracotta">PROTOCOL DISCIPLINE</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
