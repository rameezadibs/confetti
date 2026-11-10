import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { ConfettiFragments } from '../GeometricDecoration';

export default function ServiceCTA({
  eyebrow = 'START YOUR PROJECT',
  heading = 'Planning an event in Dubai? Let’s build the experience around it.',
  copy = 'Share your brief, event type, venue or objective and our team will help shape the next step.',
  buttonText = 'Discuss Your Project',
  serviceName = '',
  onOpenPlanModal,
  className = '',
}) {
  return (
    <section className={`relative pt-10 sm:pt-12 lg:pt-16 pb-16 sm:pb-20 lg:pb-24 bg-terracotta text-white overflow-hidden ${className}`}>
      {/* Subtle Confetti Particles in dark/white tones */}
      <ConfettiFragments count={5} theme="dark" />

      {/* Subtle architectural background grid */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at center, #FFFFFF 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Small Eyebrow */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-black/15 border border-white/20 backdrop-blur-sm">
          <span className="w-2 h-2 bg-white rotate-45 inline-block" />
          <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-white">
            {eyebrow}
          </span>
        </div>

        {/* Massive Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
          {heading}
        </h2>

        {/* Supporting Copy */}
        <p className="mt-6 text-base sm:text-lg lg:text-xl text-white/90 font-light font-editorial max-w-2xl mx-auto leading-relaxed">
          {copy}
        </p>

        {/* Action Buttons */}
        <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={() => onOpenPlanModal(serviceName)}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-charcoal hover:bg-charcoal-900 text-warm-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>{buttonText}</span>
            <ArrowUpRight className="w-4 h-4 text-terracotta group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <a
            href="mailto:hello@confettiplanner.ae"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 backdrop-blur-sm cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Confetti Planner</span>
          </a>
        </div>

        {/* Geographic Signature */}
        <div className="mt-12 pt-8 border-t border-white/20 flex items-center justify-center gap-3 text-xs uppercase font-mono tracking-ultra-wide text-white/80">
          <span className="w-1.5 h-1.5 bg-white rotate-45" />
          <span>DUBAI &bull; UAE</span>
          <span className="w-1.5 h-1.5 bg-white rotate-45" />
        </div>
      </div>
    </section>
  );
}
