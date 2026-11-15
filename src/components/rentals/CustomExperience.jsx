import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CustomExperience() {
  return (
    <section className="py-18 sm:py-24 bg-charcoal text-warm-white border-b border-charcoal-700 relative overflow-hidden">
      {/* Subtle architectural background grid */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at center, #FFFFFF 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Visual Showcase (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] bg-charcoal-950 border border-warm-white/10 shadow-2xl overflow-hidden group">
              <img
                src="/rentals/white-food-cart.svg"
                alt="Custom styled event food cart Dubai"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-white text-xs font-mono space-y-1">
                <span className="text-terracotta uppercase font-bold text-[10px] tracking-widest block">
                  UAE WORKSHOP FABRICATION
                </span>
                <span className="text-sm font-display font-bold block text-warm-white">
                  Bespoke Joinery &amp; Wrap Graphics
                </span>
              </div>
            </div>
          </div>

          {/* Narrative Content (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide">
              <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
              <span>SOMETHING MORE PERSONAL</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-[1.12]">
              Not every experience <br />
              <span className="text-terracotta italic font-normal">comes off the shelf.</span>
            </h2>

            <p className="text-base sm:text-lg text-charcoal-300 font-light leading-relaxed max-w-xl">
              Have a particular theme, audience or event concept in mind? Explore tailored cart styling, station presentation and hospitality setups designed around your event.
            </p>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
              >
                <span>Discuss a Custom Setup</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

