import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Layers, CheckCircle2, ArrowUpRight, ArrowRight, ShieldCheck, Ruler, Sparkles } from 'lucide-react';
import { AngularCorner } from '../GeometricDecoration';

export default function PortfolioModal({ item, isOpen, onClose, onPlanEvent }) {
  if (!isOpen || !item) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="portfolio-modal-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-charcoal-950/85 backdrop-blur-md"
        />

        {/* Modal Dialog Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 30 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl bg-warm-white border border-charcoal/20 shadow-2xl rounded-none z-10 overflow-hidden my-6 flex flex-col max-h-[92vh]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2.5 bg-charcoal/90 text-warm-white hover:bg-terracotta transition-colors shadow-md cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Scrollable Container */}
          <div className="overflow-y-auto">
            {/* Visual Hero Canvas */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/10] max-h-[480px] bg-charcoal-950 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-transparent pointer-events-none" />

              {/* Top Accent Pill */}
              <div className="absolute top-5 left-5 z-20 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-terracotta text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 shadow-md">
                  <span className="w-1.5 h-1.5 bg-white rotate-45" />
                  {item.category}
                </span>
                <span className="hidden sm:inline-block bg-charcoal/80 text-warm-white/90 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 border border-warm-white/10 backdrop-blur-xs">
                  {item.year}
                </span>
              </div>

              {/* Bottom Title Overlay */}
              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-terracotta font-mono uppercase tracking-widest">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-warm-white/90">{item.location}</span>
                </div>
                <h2 id="portfolio-modal-title" className="text-2xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-[1.1]">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-warm-white/80 font-editorial italic">
                  {item.subtitle}
                </p>
              </div>
            </div>

            {/* Content Details Matrix */}
            <div className="p-6 sm:p-10 space-y-8 bg-warm-white">
              {/* Meta Grid Strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5 border-b border-charcoal/10 pb-6 text-charcoal">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal-400 block font-bold">
                    Client / Partner
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-charcoal block mt-0.5">
                    {item.client}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal-400 block font-bold">
                    Scale & Footprint
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-charcoal block mt-0.5">
                    {item.scale}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal-400 block font-bold">
                    Live Duration
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-charcoal block mt-0.5">
                    {item.duration}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal-400 block font-bold">
                    Core Discipline
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-terracotta block mt-0.5">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Tagline & Curatorial Statement */}
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-terracotta font-bold">
                  <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
                  <span>CURATORIAL ARCHIVE // OVERVIEW</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-charcoal leading-snug">
                  &ldquo;{item.tagline}&rdquo;
                </h3>
              </div>

              {/* Technical Scope & Architectural Execution */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-soft-cream/40 border border-charcoal/10 p-6 sm:p-7">
                <div className="md:col-span-4 space-y-2 border-b md:border-b-0 md:border-r border-charcoal/10 pb-4 md:pb-0 md:pr-6">
                  <span className="text-[10px] uppercase font-mono tracking-ultra-wide text-charcoal font-bold block">
                    PRODUCTION SCOPE
                  </span>
                  <p className="text-xs text-charcoal-600 leading-relaxed font-normal">
                    {item.scope}
                  </p>
                </div>
                <div className="md:col-span-8 md:pl-2 space-y-3">
                  <span className="text-[10px] uppercase font-mono tracking-ultra-wide text-terracotta font-bold block">
                    KEY ENGINEERING MILESTONES
                  </span>
                  <ul className="space-y-2">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-charcoal-700 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Handshake Footer */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-charcoal/10">
                <div className="text-xs text-charcoal-500 font-mono">
                  <span>REF NO. // CP-AE-{item.id.toUpperCase()}</span>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={onClose}
                    className="w-1/2 sm:w-auto px-5 py-3 border border-charcoal/20 text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-charcoal/5 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onPlanEvent(item.category);
                    }}
                    className="w-1/2 sm:w-auto px-6 py-3 bg-terracotta hover:bg-terracotta-600 text-white text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  >
                    <span>Inquire On Similar Build</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
