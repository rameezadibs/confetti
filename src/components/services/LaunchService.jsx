import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Zap } from 'lucide-react';
import { AngularCorner } from '../GeometricDecoration';

export default function LaunchService({ onOpenPlanModal }) {
  const capabilities = [
    'Launch Creative Direction',
    'Product Reveal Staging',
    'Kinetic Reveal Mechanics',
    'LED & Projection Content',
    'Media & Press Staging',
    'VIP Launch Experiences',
    'Live Broadcast Integration',
    'Interactive Product Displays',
    'Lighting Design',
    'Technical Production',
  ];

  return (
    <section 
      id="service-launches"
      className="relative py-20 sm:py-24 lg:py-32 bg-soft-cream/50 text-charcoal border-b border-charcoal/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* TOP SECTION IDENTIFIER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-12 sm:mb-16 border-b border-charcoal/15 gap-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl sm:text-5xl font-mono font-light text-terracotta tracking-tighter">
              03
            </span>
            <div className="h-8 w-[1px] bg-charcoal/20" />
            <div>
              <span className="block text-[11px] uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
                PRODUCT LAUNCH EVENTS • DUBAI
              </span>
              <span className="text-xs text-charcoal-400 font-mono">
                CINEMATIC UNVEILINGS &bull; AUTOMOTIVE &bull; TECH &bull; LUXURY
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-charcoal-500">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            <span>GLOBAL MEDIA REVEALS &bull; LIVE PRESS &bull; SENSORY IMPACT</span>
          </div>
        </div>

        {/* DYNAMIC REVEAL COMPOSITION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-7 order-2 lg:order-1 relative">
            <div className="relative overflow-hidden border border-charcoal/20 shadow-2xl bg-charcoal group">
              <AngularCorner position="top-left" color="terracotta" />
              <AngularCorner position="bottom-right" color="terracotta" />

              <img
                src="/images/product_launch.jpg"
                alt="Luxury product launch event production Dubai"
                className="w-full h-[400px] sm:h-[480px] lg:h-[520px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                width="840"
                height="520"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute top-4 left-4 bg-charcoal/90 backdrop-blur-md border border-warm-white/10 px-3 py-1.5 text-warm-white font-mono text-[10px] uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>CHOREOGRAPHED REVEAL MECHANICS</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 p-4 bg-warm-white/95 backdrop-blur-md border border-charcoal/15 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-terracotta/10 text-terracotta flex items-center justify-center">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-terracotta tracking-wider block">
                      MEDIA REACH
                    </span>
                    <span className="text-xs sm:text-sm font-bold font-display text-charcoal">
                      Synchronized Livestream &amp; VIP Press Feed
                    </span>
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <span className="text-[10px] font-mono uppercase text-charcoal-400 block">
                    STAGE ARCHITECTURE
                  </span>
                  <span className="text-xs font-mono font-bold text-charcoal">
                    Kinetic LED &amp; 3D Projection
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-charcoal tracking-tight leading-[1.1]">
                Product Launch Events in Dubai
              </h2>
              <p className="mt-4 text-xl sm:text-2xl font-editorial font-light text-terracotta leading-snug">
                Cinematic unveilings designed to earn attention.
              </p>
            </div>

            <div className="space-y-4 text-base text-charcoal-600 font-normal leading-relaxed">
              <p>
                Confetti Planner creates product launch experiences designed around anticipation, storytelling and impact. From automotive reveals and technology launches to flagship unveilings, we combine staging, media production, interactive content and live event technology.
              </p>
            </div>

            <div className="pt-4 border-t border-charcoal/15">
              <h3 className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-charcoal mb-4">
                LAUNCH CAPABILITIES SCOPE
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-charcoal">
                {capabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-2 py-1">
                    <span className="w-1.5 h-1.5 bg-terracotta rotate-45 flex-shrink-0" />
                    <span className="hover:text-terracotta transition-colors">{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4 sm:gap-6">
              <Link
                to="/services/product-launches-dubai"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-charcoal hover:bg-terracotta text-warm-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span>Explore Product Launches</span>
                <ArrowUpRight className="w-4 h-4 text-terracotta group-hover:text-white transition-colors" />
              </Link>

              <button
                onClick={() => onOpenPlanModal('Product Launches')}
                className="text-xs font-mono font-semibold text-terracotta hover:text-charcoal transition-colors cursor-pointer"
              >
                Brief Your Launch →
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
