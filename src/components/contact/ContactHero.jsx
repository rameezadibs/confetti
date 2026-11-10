import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ContactHero() {
  const scrollToForm = (e) => {
    e.preventDefault();
    const element = document.getElementById('enquiry-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-12 sm:pt-40 sm:pb-16 bg-warm-white border-b border-charcoal/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Layout with Left Vertical Accent Line */}
        <div className="max-w-4xl relative pl-4 sm:pl-6 border-l-2 border-terracotta/40">
          
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide mb-3"
          >
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
            <span>CONTACT • DUBAI, UAE</span>
          </motion.div>

          {/* Main H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-charcoal tracking-tight leading-[1.08]"
          >
            Let's Make Your{' '}
            <span className="text-terracotta">Next Event</span> Happen.
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed max-w-2xl"
          >
            Planning an exhibition, corporate gala, product launch, conference or brand activation? Share what you have in mind. We'll help you explore the possibilities and shape the next steps.
          </motion.p>

          {/* Action Links */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-6 sm:gap-8 pt-2"
          >
            <a
              href="#enquiry-form"
              onClick={scrollToForm}
              className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-architectural text-charcoal hover:text-terracotta transition-colors py-1 border-b border-charcoal/30 hover:border-terracotta"
            >
              <span>Start an Enquiry</span>
              <ArrowDown className="w-3.5 h-3.5 text-terracotta transition-transform group-hover:translate-y-0.5" />
            </a>

            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-architectural text-charcoal-500 hover:text-terracotta transition-colors py-1"
            >
              <span>Explore Our Services</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
