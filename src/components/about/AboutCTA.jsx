import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutCTA({ onStartProject }) {
  return (
    <section className="relative pt-8 sm:pt-10 lg:pt-12 pb-8 sm:pb-10 lg:pb-12 bg-terracotta text-white overflow-hidden">
      {/* Background Image from about/CTA.png with rich atmospheric blending */}
      <div className="absolute inset-0 -z-0">
        <img
          src="/about/CTA.png"
          alt="Confetti Planner - Live Experiential Event Production UAE"
          className="w-full h-full object-cover object-center opacity-25 mix-blend-multiply filter contrast-125"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-terracotta via-terracotta/90 to-terracotta/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-terracotta via-transparent to-terracotta/60" />
      </div>

      {/* Large subtle geometric shape in background inspired by Confetti Planner logo */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] border-[2px] border-white/10 rotate-45 pointer-events-none -z-0" />
      <div className="absolute right-12 top-1/2 -translate-y-1/2 translate-x-1/4 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] border border-white/15 rotate-12 pointer-events-none -z-0" />
      <div className="absolute left-[-100px] bottom-[-100px] w-96 h-96 bg-terracotta-700/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Subtle Top Marker */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-3 sm:mb-4"
        >
          <span className="w-1.5 h-1.5 bg-white rotate-45" />
          <span className="text-xs uppercase tracking-ultra-wide font-mono text-white/90">
            BEGIN THE JOURNEY
          </span>
          <span className="w-1.5 h-1.5 bg-white rotate-45" />
        </motion.div>

        {/* Large Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-white leading-[1.08] max-w-4xl mx-auto"
        >
          Let’s create something worth remembering.
        </motion.h2>

        {/* Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-4 sm:mt-5 text-base sm:text-lg text-white/90 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          “Tell us what you are planning and let’s explore what it could become.”
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          {/* Primary CTA */}
          <button
            onClick={onStartProject}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-charcoal hover:bg-charcoal-700 text-warm-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Secondary CTA */}
          <Link
            to="/#services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 text-xs font-semibold uppercase tracking-wider transition-all duration-300 backdrop-blur-xs"
          >
            <span>Explore Our Work</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Bottom Location Assurance */}
        <div className="mt-7 sm:mt-8 text-xs font-mono uppercase tracking-architectural text-white/70">
          DUBAI • ABU DHABI • CIVIL DEFENSE CERTIFIED • 24/7 PRODUCTION CAPABILITY
        </div>

      </div>
    </section>
  );
}
