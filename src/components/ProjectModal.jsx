import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, isOpen, onClose, onPlanEvent }) {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-charcoal-900/85 backdrop-blur-md"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 30 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-warm-white border border-charcoal/20 shadow-2xl rounded-none z-10 overflow-hidden my-6"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 bg-charcoal/80 text-warm-white hover:bg-terracotta transition-colors"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero Image within modal */}
          <div className="relative w-full h-72 sm:h-96 overflow-hidden bg-charcoal-900">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <span className="inline-block bg-terracotta text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 mb-2">
                {project.category}
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-warm-white">
                {project.title}
              </h2>
              <p className="text-sm text-warm-white/80 flex items-center gap-2 mt-1">
                <MapPin className="w-4 h-4 text-terracotta" />
                {project.location} • {project.year}
              </p>
            </div>
          </div>

          {/* Content details */}
          <div className="p-6 sm:p-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-charcoal/10 pb-6">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 block font-semibold">
                  Client / Partner
                </span>
                <span className="text-base font-semibold text-charcoal block mt-0.5">
                  {project.client}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 block font-semibold">
                  Scale & Capacity
                </span>
                <span className="text-base font-semibold text-charcoal block mt-0.5">
                  {project.size}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-charcoal-400 block font-semibold">
                  Key Distinction
                </span>
                <span className="text-base font-semibold text-terracotta block mt-0.5">
                  {project.highlight}
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-ultra-wide font-bold text-terracotta mb-2">
                PROJECT OVERVIEW & ARCHITECTURAL SCOPE
              </h4>
              <p className="text-base text-charcoal-600 leading-relaxed font-normal">
                {project.excerpt} Confetti Planner managed the spatial architecture, technical production, audiovisual integration, bespoke fabrication, and live event calling with zero margin for error.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-charcoal/10 pt-6">
              <div className="text-xs text-charcoal-400">
                Interested in creating a similar experience for your brand?
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  onClick={onClose}
                  className="w-1/2 sm:w-auto px-5 py-2.5 border border-charcoal/20 text-xs font-semibold uppercase tracking-wider text-charcoal hover:bg-charcoal/5 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onPlanEvent(project.category);
                  }}
                  className="w-1/2 sm:w-auto px-6 py-2.5 bg-terracotta hover:bg-terracotta-600 text-white text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 shadow-sm"
                >
                  Inquire on Similar Project
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
