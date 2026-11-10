import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HINTS = {
  'Exhibition Stands': 'Tell us about your exhibition, stand dimensions or venue requirements.',
  'Corporate Galas': 'Share your occasion, expected guests and preferred atmosphere.',
  'Product Launches': 'What are you unveiling, and when is the big moment?',
  'Corporate Conferences': 'Let us know your conference format, audience and technical needs.',
  'Brand Activations': 'Tell us where you’d like to engage your audience.',
  'Multiple Services': 'Tell us which combination of services your event requires.',
  'Other / Not Sure Yet': 'Tell us about your event vision and what support you are looking for.',
};

export default function ServiceEnquiryHint({ selectedService }) {
  const hintText = HINTS[selectedService];

  return (
    <AnimatePresence mode="wait">
      {hintText && (
        <motion.div
          key={selectedService}
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-1.5 flex items-start gap-1.5 text-[11px] text-terracotta/90 font-mono"
        >
          <span className="text-terracotta font-bold select-none">↳</span>
          <span>{hintText}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
