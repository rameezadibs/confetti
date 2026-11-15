import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RentalsCTA({ onBuildEnquiry }) {
  return (
    <section className="py-20 sm:py-28 bg-soft-cream/60 text-charcoal relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-charcoal/15 shadow-xs">
          <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
          <span className="text-xs uppercase font-mono tracking-ultra-wide font-bold text-terracotta">
            YOUR NEXT EVENT
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-charcoal tracking-tight leading-[1.08] max-w-2xl mx-auto">
          Let&apos;s Add <span className="text-terracotta italic font-normal">Something Special.</span>
        </h2>

        {/* Supporting Copy */}
        <p className="text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed max-w-xl mx-auto">
          From one standout station to a complete hospitality experience, share what you&apos;re planning and discover what could work for your event.
        </p>

        {/* Actions */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={onBuildEnquiry}
            className="group inline-flex items-center gap-2.5 px-8 py-4 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-xl cursor-pointer"
          >
            <span>Build Your Enquiry</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-charcoal hover:text-white border border-charcoal/20 text-charcoal font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-xs cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Our Team</span>
          </Link>
        </div>

      </div>
    </section>
  );
}

