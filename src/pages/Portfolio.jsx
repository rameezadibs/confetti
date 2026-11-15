import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EventModal from '../components/EventModal';
import SEO from '../components/SEO';
import { portfolioItems } from '../data/portfolio';

export default function Portfolio() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev + 1) % portfolioItems.length);
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      <SEO
        title="Portfolio | Confetti Planner Dubai"
        description="Curated visual showcase of bespoke exhibition pavilions, luxury galas, product reveals, and experiential spaces engineered across Dubai and the UAE."
        canonicalUrl="/portfolio"
      />

      <Navbar onOpenPlanModal={() => setIsPlanModalOpen(true)} />

      {/* Main Container: Clean Header then directly into pure visual pictures */}
      <main className="flex-grow pt-24 sm:pt-28 pb-16 sm:pb-24">
        {/* ============================================================== */}
        {/* HEADER SECTION                                                */}
        {/* ============================================================== */}
        <section className="pt-10 sm:pt-14 pb-8 sm:pb-12 bg-warm-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-terracotta mb-3">
              <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
              <span>PORTFOLIO • DUBAI &amp; UAE</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-charcoal tracking-tight">
              Selected Works
            </h1>
          </div>
        </section>

        {/* ============================================================== */}
        {/* PURE CLEAN PICTURES (No text, badges, or overlays on photos)   */}
        {/* ============================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6 space-y-5 sm:space-y-6">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                onClick={() => setLightboxIndex(index)}
                className="group relative cursor-pointer overflow-hidden bg-charcoal-900 border border-charcoal/10 shadow-sm hover:shadow-xl transition-all duration-300 break-inside-avoid"
              >
                <img
                  src={item.image}
                  alt={`Portfolio showcase ${index + 1}`}
                  className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-102"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Clean Fullscreen Image Lightbox on Click */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-charcoal-950/92 backdrop-blur-md cursor-zoom-out"
            />

            {/* Close button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 z-50 p-2.5 bg-charcoal/80 text-warm-white hover:bg-terracotta transition-colors shadow-md cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length);
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 bg-charcoal/80 text-warm-white hover:bg-terracotta transition-colors shadow-md cursor-pointer hidden sm:flex items-center justify-center"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev + 1) % portfolioItems.length);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 bg-charcoal/80 text-warm-white hover:bg-terracotta transition-colors shadow-md cursor-pointer hidden sm:flex items-center justify-center"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Pure image preview container */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-6xl max-h-[90vh] z-10 flex items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={portfolioItems[lightboxIndex].image}
                alt={`Portfolio full view ${lightboxIndex + 1}`}
                className="max-w-full max-h-[88vh] object-contain shadow-2xl border border-warm-white/10"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer onOpenPlanModal={() => setIsPlanModalOpen(true)} />

      <EventModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        initialService="Portfolio"
      />
    </div>
  );
}
