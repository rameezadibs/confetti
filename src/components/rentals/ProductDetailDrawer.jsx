import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Plus, Minus, ArrowRight, ShieldCheck, Clock, Users } from 'lucide-react';
import { productTypeBadges } from '../../data/rentalProducts';

export default function ProductDetailDrawer({
  product,
  isOpen,
  onClose,
  onAddToEnquiry,
  isAlreadyAdded
}) {
  const [quantity, setQuantity] = useState(1);
  const [selectedConfig, setSelectedConfig] = useState('');

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSelectedConfig(product.configurations ? product.configurations[0] : '');
    }
  }, [product]);

  // Trap Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const badge = productTypeBadges[product.productType] || {
    label: 'Live Experience',
    badgeClass: 'bg-terracotta/10 text-terracotta border-terracotta/20'
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-detail-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-charcoal-950/85 backdrop-blur-sm"
        />

        {/* Modal Dialog Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 25 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 25 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-warm-white border border-charcoal/20 shadow-2xl rounded-none z-10 overflow-hidden my-6 flex flex-col max-h-[90vh]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2.5 bg-charcoal/90 text-warm-white hover:bg-terracotta transition-colors shadow-md cursor-pointer"
            aria-label="Close product details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Scrollable Container */}
          <div className="overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
              
              {/* LEFT: Product Visual Canvas (5 cols) */}
              <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto min-h-[280px] bg-charcoal-950 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-mono">
                  <span className="text-terracotta font-bold block uppercase tracking-wider text-[10px]">
                    {badge.label}
                  </span>
                  <span className="text-warm-white/80">{product.category}</span>
                </div>
              </div>

              {/* RIGHT: Product Specs & Enquiry Selection (7 cols) */}
              <div className="md:col-span-7 p-6 sm:p-9 space-y-6 bg-warm-white text-charcoal">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-terracotta uppercase tracking-widest mb-1.5">
                    <span>{product.category}</span>
                    <span className="text-charcoal-300">•</span>
                    <span className="text-charcoal-500 font-normal">{product.serviceType}</span>
                  </div>

                  <h2 id="product-detail-title" className="text-2xl sm:text-3xl font-display font-extrabold text-charcoal tracking-tight">
                    {product.name}
                  </h2>
                </div>

                {/* Detailed Description */}
                <p className="text-sm text-charcoal-600 leading-relaxed font-normal">
                  {product.detailedDescription}
                </p>

                {/* Technical Ledger Strip */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-soft-cream/40 border border-charcoal/10 text-xs font-mono">
                  <div>
                    <span className="text-[10px] uppercase text-charcoal-400 block font-bold">Delivery Scope</span>
                    <span className="text-charcoal font-medium mt-0.5 block">{product.productType}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-charcoal-400 block font-bold">Serving Output</span>
                    <span className="text-charcoal font-medium mt-0.5 block">{product.capacity || 'Custom event scale'}</span>
                  </div>
                </div>

                {/* Configuration Options if available */}
                {product.configurations && product.configurations.length > 0 && (
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-charcoal font-bold block">
                      Select Setup Configuration:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {product.configurations.map((config) => (
                        <button
                          key={config}
                          type="button"
                          onClick={() => setSelectedConfig(config)}
                          className={`text-xs font-mono px-3 py-1.5 border transition-all cursor-pointer ${
                            selectedConfig === config
                              ? 'bg-charcoal text-warm-white border-charcoal font-semibold shadow-xs'
                              : 'bg-white text-charcoal-600 border-charcoal/15 hover:border-terracotta'
                          }`}
                        >
                          {config}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Station Count / Quantity Selector */}
                <div className="flex items-center gap-4 pt-2">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-charcoal-500 block mb-1">
                      Station / Setup Count:
                    </span>
                    <div className="inline-flex items-center border border-charcoal/20 bg-white">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="p-2.5 text-charcoal-600 hover:text-terracotta transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-xs font-mono font-bold text-charcoal">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        className="p-2.5 text-charcoal-600 hover:text-terracotta transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-charcoal/10 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToEnquiry(product, quantity, selectedConfig);
                      onClose();
                    }}
                    className="w-full sm:w-auto px-7 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{isAlreadyAdded ? 'Update in My Enquiry' : 'Add to My Enquiry'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-5 py-3.5 border border-charcoal/20 text-charcoal text-xs font-semibold uppercase tracking-wider hover:bg-charcoal/5 transition-colors cursor-pointer"
                  >
                    Continue Browsing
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

