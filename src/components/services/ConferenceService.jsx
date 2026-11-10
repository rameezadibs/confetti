import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AngularCorner } from '../GeometricDecoration';

export default function ConferenceService({ onOpenPlanModal }) {
  const capabilities = [
    'Conference Stage Design',
    'Ultra-Wide LED Screens',
    'Hybrid Event Broadcasting',
    'Live Streaming',
    'Simultaneous Interpretation',
    'Speaker Management',
    'Speaker Ready Rooms',
    'Executive Networking Lounges',
    'Audience Engagement Technology',
    'Show Calling',
  ];

  return (
    <section 
      id="service-conferences"
      className="relative py-20 sm:py-24 lg:py-32 bg-warm-white text-charcoal border-b border-charcoal/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* TOP SECTION IDENTIFIER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-12 sm:mb-16 border-b border-charcoal/15 gap-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl sm:text-5xl font-mono font-light text-terracotta tracking-tighter">
              04
            </span>
            <div className="h-8 w-[1px] bg-charcoal/20" />
            <div>
              <span className="block text-[11px] uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
                CORPORATE CONFERENCES • DUBAI
              </span>
              <span className="text-xs text-charcoal-400 font-mono">
                LEADERSHIP SUMMITS &bull; MULTI-TRACK FORUMS &bull; HYBRID BROADCAST
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-charcoal-500">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            <span>GLOBAL DELEGATES &bull; SIMULTANEOUS TRANSLATION &bull; ULTRA-WIDE LED</span>
          </div>
        </div>

        {/* STRUCTURED BROADCAST-STYLE COMPOSITION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-charcoal tracking-tight leading-[1.1]">
                Corporate Conference Production in Dubai
              </h2>
              <p className="mt-4 text-xl sm:text-2xl font-editorial font-light text-terracotta leading-snug">
                Broadcast-grade environments for conversations that matter.
              </p>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed">
              <p>
                From regional leadership forums to international summits, Confetti Planner delivers conference environments that combine professional production, intelligent stage design, audience experience and seamless technical execution.
              </p>
            </div>

            <div className="pt-4 border-t border-charcoal/15">
              <h3 className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-charcoal mb-4">
                BROADCAST &amp; TECHNICAL INFRASTRUCTURE
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {capabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-2.5 p-2 bg-soft-cream/40 border border-charcoal/5 text-xs font-medium text-charcoal hover:border-terracotta transition-colors">
                    <span className="w-1.5 h-1.5 bg-terracotta rotate-45 flex-shrink-0" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4 sm:gap-6">
              <Link
                to="/services/corporate-conferences-dubai"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-charcoal hover:bg-terracotta text-warm-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span>Explore Corporate Conferences</span>
                <ArrowUpRight className="w-4 h-4 text-terracotta group-hover:text-white transition-colors" />
              </Link>

              <button
                onClick={() => onOpenPlanModal('Corporate Conferences')}
                className="text-xs font-mono font-semibold text-terracotta hover:text-charcoal transition-colors cursor-pointer"
              >
                Request Summit Proposal →
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="relative group overflow-hidden border border-charcoal/20 shadow-xl bg-charcoal">
              <AngularCorner position="top-left" color="terracotta" />
              <AngularCorner position="bottom-right" color="terracotta" />

              <img
                src="/home/5.png"
                alt="Corporate conference stage production Dubai"
                className="w-full h-[440px] sm:h-[500px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                width="800"
                height="500"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 p-4 bg-warm-white/95 backdrop-blur-md border border-charcoal/15 shadow-lg flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-ultra-wide text-terracotta block">
                    SUMMIT CAPABILITY
                  </span>
                  <span className="font-display text-sm font-bold text-charcoal">
                    Global Innovation &amp; Leadership Forum
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-mono text-charcoal-400 block">
                    CAPACITY
                  </span>
                  <span className="text-xs font-mono font-bold text-charcoal">
                    4,000+ Delegates &bull; Multi-Track
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 bg-soft-cream/60 border border-charcoal/10 text-center">
                <span className="text-[10px] uppercase font-mono text-charcoal-400 block">LED STAGE</span>
                <span className="text-xs sm:text-sm font-bold font-display text-charcoal">Curved Ultra-Wide</span>
              </div>
              <div className="p-4 bg-soft-cream/60 border border-charcoal/10 text-center">
                <span className="text-[10px] uppercase font-mono text-charcoal-400 block">AUDIO</span>
                <span className="text-xs sm:text-sm font-bold font-display text-charcoal">Line Array / D&amp;B</span>
              </div>
              <div className="p-4 bg-soft-cream/60 border border-charcoal/10 text-center">
                <span className="text-[10px] uppercase font-mono text-charcoal-400 block">STREAMING</span>
                <span className="text-xs sm:text-sm font-bold font-display text-terracotta">Low-Latency Hybrid</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
