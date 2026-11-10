import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ContactCTA() {
  return (
    <section className="bg-charcoal text-warm-white py-20 sm:py-24 relative overflow-hidden" aria-labelledby="contact-cta-heading">
      {/* Subtle Architectural Graphic */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-5 pointer-events-none hidden md:block" aria-hidden="true">
        <svg viewBox="0 0 400 400" className="w-full h-full stroke-current" fill="none">
          <circle cx="200" cy="200" r="180" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="120" strokeWidth="1" />
          <line x1="20" y1="200" x2="380" y2="200" strokeWidth="1" />
          <line x1="200" y1="20" x2="200" y2="380" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-[10px] font-mono tracking-widest text-terracotta uppercase block mb-3">
          EXPLORE WHAT WE DO
        </span>
        
        <h2 
          id="contact-cta-heading"
          className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light tracking-tight text-white max-w-2xl mx-auto"
        >
          The right experience starts with the right thinking.
        </h2>

        <p className="mt-4 text-sm sm:text-base text-warm-white/75 font-light leading-relaxed max-w-xl mx-auto">
          Explore our creative and production capabilities across exhibitions, launches, conferences, galas and brand experiences.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            to="/services"
            className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-terracotta text-white text-xs font-mono tracking-wider uppercase hover:bg-terracotta-dark transition-all duration-200"
          >
            <span>Discover Our Services</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
