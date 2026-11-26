import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles, MapPin } from 'lucide-react';
import { ConfettiFragments } from '../GeometricDecoration';

export default function RentalsHero({ onBuildEnquiry, onExploreCollection }) {
  return (
    <section className="relative pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 bg-warm-white border-b border-charcoal/10 overflow-hidden min-h-[70vh] lg:min-h-[78vh] flex items-center">
      {/* Subtle Confetti Particles in Terracotta tone */}
      <ConfettiFragments count={6} theme="terracotta" />

      {/* Ambient Terracotta Glow */}
      <div className="absolute -top-32 right-1/4 w-[500px] h-[500px] bg-terracotta/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* ============================================================== */}
          {/* LEFT: EDITORIAL COPY (7 COLS)                                  */}
          {/* ============================================================== */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            {/* Small Label / Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-soft-cream/80 border border-charcoal/10"
            >
              <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
              <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
                CONFETTI COLLECTION • DUBAI &amp; UAE
              </span>
            </motion.div>

            {/* Main H1 Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-charcoal tracking-tight leading-[1.06]"
            >
              The Little Details. <br />
              <span className="text-terracotta italic font-normal">The Big Experience.</span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed max-w-2xl"
            >
              From interactive food stations and beautifully styled carts to curated hospitality experiences, discover the details that bring events to life across Dubai and the UAE.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <button
                onClick={onBuildEnquiry}
                className="group inline-flex items-center gap-2.5 px-7 py-4 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-xl cursor-pointer"
              >
                <span>Build Your Enquiry</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreCollection}
                className="group inline-flex items-center gap-2.5 px-7 py-4 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-xl cursor-pointer"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </motion.div>

            {/* Trust Markers */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 border-t border-charcoal/10 flex flex-wrap items-center gap-6 text-xs font-mono text-charcoal-500"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>UAE Food-Safe Certified Attendants</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                <span>Custom Brandable Facades</span>
              </div>
            </motion.div>
          </div>

          {/* ============================================================== */}
          {/* RIGHT: ASYMMETRIC EDITORIAL PHOTO COMPOSITION (5 COLS)         */}
          {/* ============================================================== */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full max-w-lg mx-auto">
              
              {/* Primary Large Anchor: White Event Food Cart (Center) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative aspect-[4/5] bg-charcoal-900 border border-charcoal/20 shadow-2xl overflow-hidden group"
              >
                <img
                  src="https://res.cloudinary.com/cqqkyt5x/image/upload/hero-generated"
                  alt="Ivory event cart styled with pastries, fresh lemonade and flowers in a sunlit courtyard"
                  width={1122}
                  height={1402}
                  fetchPriority="high"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-mono flex items-center justify-between">
                  <span className="text-terracotta font-bold uppercase tracking-wider">
                    01 // Bespoke Event Cart
                  </span>
                  <span className="text-warm-white/70">Satin Joinery</span>
                </div>
              </motion.div>

              {/* Offset Overlapping Card 1: Popcorn (Bottom Left) */}
              <motion.div
                initial={{ opacity: 0, x: -20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="absolute -bottom-8 -left-6 sm:-left-10 w-44 sm:w-56 aspect-[4/3] bg-charcoal-900 border-2 border-warm-white shadow-2xl overflow-hidden hidden sm:block group"
              >
                <img
                  src="https://res.cloudinary.com/cqqkyt5x/image/upload/popcorn-generated"
                  alt="Popcorn live station"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-2.5 left-3 text-[10px] font-mono text-white">
                  <span className="text-terracotta font-bold">02 // </span>Live Kettle Station
                </div>
              </motion.div>

              {/* Offset Overlapping Card 2: Ice Cream (Top Right) */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="absolute -top-6 -right-4 sm:-right-8 w-40 sm:w-48 aspect-square bg-charcoal-900 border-2 border-warm-white shadow-2xl overflow-hidden hidden sm:block group"
              >
                <img
                  src="https://res.cloudinary.com/cqqkyt5x/image/upload/ice-cream-generated"
                  alt="Artisanal ice cream and dessert experience"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-2.5 left-3 text-[10px] font-mono text-white">
                  <span className="text-terracotta font-bold">03 // </span>Gelato Dipping Bar
                </div>
              </motion.div>

              {/* Vertical Collection Index Glyph */}
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 bg-charcoal text-warm-white px-2 py-3 text-[9px] font-mono uppercase tracking-ultra-wide rotate-90 origin-right border border-warm-white/10 hidden md:block">
                DUBAI • ABU DHABI
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

