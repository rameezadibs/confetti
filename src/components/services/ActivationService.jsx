import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Touchpad } from 'lucide-react';
import { AngularCorner } from '../GeometricDecoration';

export default function ActivationService({ onOpenPlanModal }) {
  const capabilities = [
    'Experiential Marketing Activations',
    'Branded Pop-Ups',
    'Interactive Installations',
    'Retail Activations',
    'Immersive Projection',
    'Sensory Environments',
    'Product Sampling Environments',
    'Experiential Pavilion Design',
    'Mall Activations',
    'Turnkey Production',
  ];

  return (
    <section 
      id="service-activations"
      className="relative py-20 sm:py-24 lg:py-32 bg-soft-cream/30 text-charcoal border-b border-charcoal/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ========================================================= */}
        {/* TOP SECTION IDENTIFIER & SEO EYEBROW                       */}
        {/* ========================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-12 sm:mb-16 border-b border-charcoal/15 gap-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl sm:text-5xl font-mono font-light text-terracotta tracking-tighter">
              05
            </span>
            <div className="h-8 w-[1px] bg-charcoal/20" />
            <div>
              <span className="block text-[11px] uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
                BRAND ACTIVATIONS • DUBAI • UAE
              </span>
              <span className="text-xs text-charcoal-400 font-mono">
                EXPERIENTIAL MARKETING &bull; INTERACTIVE PAVILIONS &bull; SENSORY POP-UPS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-charcoal-500">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            <span>MALLS &bull; WATERFRONTS &bull; PUBLIC DESTINATIONS &bull; RETAIL</span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* COMPOSITION 05: EXPERIENTIAL SPATIAL COMPOSITION           */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Experiential Photography Showing Human Interaction */}
          <div className="lg:col-span-7 relative">
            <div className="relative overflow-hidden border border-charcoal/20 shadow-2xl bg-charcoal group">
              <AngularCorner position="top-left" color="terracotta" />
              <AngularCorner position="bottom-right" color="terracotta" />

              <img
                src="/images/brand_activation.jpg"
                alt="Interactive brand activation in Dubai UAE"
                className="w-full h-[420px] sm:h-[500px] lg:h-[540px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                width="840"
                height="540"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent pointer-events-none" />

              {/* Experiential Spatial Badge */}
              <div className="absolute top-4 left-4 bg-terracotta text-white font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 shadow-md flex items-center gap-2">
                <Touchpad className="w-3.5 h-3.5" />
                <span>PARTICIPATORY SPATIAL ARCHITECTURE</span>
              </div>

              {/* Lower Visitor Metrics Banner */}
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-warm-white/95 backdrop-blur-md border border-charcoal/15 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-terracotta tracking-wider block">
                    DESTINATION IMPACT
                  </span>
                  <span className="text-xs sm:text-sm font-bold font-display text-charcoal">
                    High-Footfall Interactive Tunnel Installation
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono uppercase text-charcoal-400 block">
                    SOCIAL ENGAGEMENT
                  </span>
                  <span className="text-xs font-mono font-bold text-terracotta">
                    100,000+ Direct Interactions
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Capabilities */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-charcoal tracking-tight leading-[1.1]">
                Brand Activations in Dubai
              </h2>
              <p className="mt-4 text-xl sm:text-2xl font-editorial font-light text-terracotta leading-snug">
                Physical experiences designed for participation, discovery and connection.
              </p>
            </div>

            <div className="space-y-4 text-base text-charcoal-600 font-normal leading-relaxed">
              <p>
                Confetti Planner creates experiential brand activations, pop-ups and interactive environments across Dubai and the UAE that bring audiences inside the brand story.
              </p>
              <p className="text-sm text-charcoal-500">
                Across exhibition halls, conference venues, hotels, arenas, retail destinations and bespoke event spaces throughout the UAE, our team supports projects that leave a lasting mark.
              </p>
            </div>

            {/* Structured Capabilities Matrix */}
            <div className="pt-4 border-t border-charcoal/15">
              <h3 className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-charcoal mb-4">
                CAPABILITIES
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

            {/* CTA */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/services/brand-activations-dubai"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-charcoal hover:bg-terracotta text-warm-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Explore Brand Activations</span>
                <ArrowUpRight className="w-4 h-4 text-terracotta group-hover:text-white transition-colors" />
              </Link>

              <button
                onClick={() => onOpenPlanModal('Brand Activations')}
                className="text-xs font-mono font-semibold text-terracotta hover:text-charcoal transition-colors cursor-pointer"
              >
                Plan Your Activation →
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
