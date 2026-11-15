import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RentalProductCard from './RentalProductCard';

export default function RentalProductGrid({
  products,
  enquiryItemIds,
  onOpenDetails,
  onAddToEnquiry
}) {
  if (products.length === 0) {
    return (
      <div className="py-20 text-center space-y-3 bg-white border border-charcoal/10 p-8 my-8">
        <div className="text-xs uppercase font-mono tracking-widest text-terracotta font-bold">
          NO MATCHING EXPERIENCES
        </div>
        <h3 className="text-xl font-display font-bold text-charcoal">
          We couldn&apos;t find any rental experiences matching your search.
        </h3>
        <p className="text-xs text-charcoal-500 font-mono">
          Try adjusting your search terms or clearing the category filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
      <AnimatePresence mode="popLayout">
        {products.map((product) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.35 }}
          >
            <RentalProductCard
              product={product}
              isAdded={enquiryItemIds.includes(product.id)}
              onOpenDetails={onOpenDetails}
              onAddToEnquiry={onAddToEnquiry}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

