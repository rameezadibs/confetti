import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, MapPin } from 'lucide-react';
import { ConfettiFragments, AngularCorner } from '../GeometricDecoration';

export default function ServicesHero({ onOpenPlanModal }) {
  const scrollToServices = () => {
    const el = document.getElementById('services-index');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const panels = [
    {
      title: 'Exhibition',
      image: '/images/exhibition_stand.jpg',
      alt: 'Exhibition architecture in Dubai',
      widthClass: 'w-24 sm:w-28 lg:w-32',
      delay: 0.1,
    },
    {
      title: 'Gala',
      image: '/images/corporate_gala.jpg',
      alt: 'Corporate gala staging Dubai',
      widthClass: 'w-28 sm:w-32 lg:w-36',
      delay: 0.2,
      offset: '-translate-y-4',
    },
    {
      title: 'Reveal',
      image: '/images/product_launch.jpg',
      alt: 'Product launch staging Dubai',
      widthClass: 'w-24 sm:w-28 lg:w-32',
      delay: 0.3,
      offset: 'translate-y-4',
    },
    {
      title: 'Summit',
      image: '/images/corporate_conference.jpg',
      alt: 'Corporate conference production Dubai',
      widthClass: 'w-24 sm:w-28 lg:w-32',
      delay: 0.4,
      offset: '-translate-y-2',
    },
    {
      title: 'Activation',
      image: '/images/brand_activation.jpg',
      alt: 'Brand activation experience Dubai',
      widthClass: 'w-24 sm:w-28 lg:w-32',
      delay: 0.5,
      offset: 'translate-y-6',
    },
  ];

  return (
    <header className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24 bg-warm-white text-charcoal overflow-hidden bg-grid-pattern border-b border-charcoal/10">
      {/* Confetti geometric fragments */}
      <ConfettiFragments count={6} theme="terracotta" />

      {/* Subtle ambient glow */}
      <div className="absolute -top-32 right-1/4 w-[500px] h-[500px] bg-terracotta/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Split Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* ========================================================= */}
          {/* LEFT SIDE: EDITORIAL TYPOGRAPHY & CONVERSION CTAs         */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            
            {/* Small Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 px-3 py-1.5 bg-soft-cream/80 border border-charcoal/10"
            >
              <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
              <span className="text-xs uppercase tracking-ultra-wide font-mono font-semibold text-terracotta">
                SERVICES • DUBAI • UAE
              </span>
            </motion.div>

            {/* Semantic H1 & Large Editorial Headline */}
            <div>
              <h1 className="sr-only">
                Event Production &amp; Experiential Services in Dubai
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-display font-extrabold text-charcoal tracking-tight leading-[1.05]"
              >
                We Build Experiences <br />
                That <span className="text-terracotta">Move People.</span>
              </motion.div>
            </div>

            {/* Supporting Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4 max-w-2xl"
            >
              <p className="text-lg sm:text-xl text-charcoal-700 font-medium leading-relaxed">
                From custom exhibition architecture and corporate galas to product launches, leadership conferences and immersive brand activations, Confetti Planner delivers end-to-end event production across Dubai and the UAE.
              </p>
              
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-charcoal-500 bg-soft-cream/60 px-3 py-1.5 border border-charcoal/10">
                <MapPin className="w-3.5 h-3.5 text-terracotta" />
                <span>Dubai • Abu Dhabi • Across the UAE</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <button
                onClick={() => onOpenPlanModal('')}
                className="group relative inline-flex items-center gap-3 px-7 py-4 bg-terracotta hover:bg-terracotta-600 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Discuss Your Event</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                onClick={scrollToServices}
                className="group inline-flex items-center gap-2 px-6 py-4 border border-charcoal/20 hover:border-charcoal text-charcoal text-xs font-semibold uppercase tracking-wider transition-all duration-300 bg-white/50 backdrop-blur-xs cursor-pointer"
              >
                <span>Explore Our Services</span>
                <ArrowDown className="w-3.5 h-3.5 text-terracotta transition-transform duration-300 group-hover:translate-y-1" />
              </button>
            </motion.div>

          </div>

          {/* ========================================================= */}
          {/* RIGHT SIDE: OVERLAPPING VERTICAL CINEMATIC STRIPS         */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-[480px] sm:h-[540px] flex items-center justify-center gap-2 sm:gap-3 p-4 bg-soft-cream/30 border border-charcoal/15 shadow-2xl"
            >
              <AngularCorner position="top-left" color="terracotta" />
              <AngularCorner position="bottom-right" color="terracotta" />

              {panels.map((panel, idx) => (
                <motion.div
                  key={panel.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: panel.delay }}
                  className={`relative h-[360px] sm:h-[420px] ${panel.widthClass} ${panel.offset || ''} overflow-hidden border border-charcoal/20 shadow-lg group flex-shrink-0`}
                >
                  <img
                    src={panel.image}
                    alt={panel.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="eager"
                    width="180"
                    height="420"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Vertical Discipline Label */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-center text-white text-[10px] font-mono uppercase tracking-ultra-wide whitespace-nowrap bg-charcoal/80 px-2 py-0.5 border border-warm-white/10">
                    {panel.title}
                  </div>
                </motion.div>
              ))}

              {/* Floating Geo Badge */}
              <div className="absolute -top-3 -right-3 z-30 bg-warm-white border border-charcoal/20 px-3 py-1.5 shadow-md font-mono text-[10px] text-charcoal flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
                <span>DUBAI EVENT ATELIER</span>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </header>
  );
}
