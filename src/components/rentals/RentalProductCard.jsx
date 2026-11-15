import React from 'react';
import { Plus, ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { productTypeBadges } from '../../data/rentalProducts';

export default function RentalProductCard({
  product,
  onOpenDetails,
  onAddToEnquiry,
  isAdded
}) {
  const badge = productTypeBadges[product.productType] || {
    label: 'Experience',
    badgeClass: 'bg-charcoal/10 text-charcoal border-charcoal/20'
  };

  const whatsappUrl = `https://wa.me/971501738789?text=${encodeURIComponent(
    `Hello Confetti Planner, I would like to enquire about renting ${product.name} in Dubai.`
  )}`;

  return (
    <article
      onClick={() => onOpenDetails(product)}
      className="group cursor-pointer bg-white border border-charcoal/10 hover:border-terracotta/40 transition-all duration-300 shadow-xs hover:shadow-xl flex flex-col justify-between overflow-hidden relative"
    >
      <div>
        {/* ============================================================ */}
        {/* 4:3 RATIO PRODUCT PHOTOGRAPHY CANVAS                         */}
        {/* ============================================================ */}
        <div className="relative w-full aspect-[4/3] bg-charcoal-900 overflow-hidden">
          <img
            src={product.image}
            alt={product.imageAlt}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent pointer-events-none opacity-80 group-hover:opacity-90 transition-opacity" />

          {/* Top Category and Product Type Badge */}
          <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
            <span className="inline-block bg-warm-white/95 text-charcoal text-[9px] uppercase font-mono font-bold tracking-widest px-2.5 py-1 border border-charcoal/10 backdrop-blur-xs">
              {product.category}
            </span>
          </div>

          {/* Add-to-Enquiry Quick Action Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToEnquiry(product);
            }}
            aria-label={`Add ${product.name} to enquiry`}
            className={`absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center border transition-all duration-200 cursor-pointer ${
              isAdded
                ? 'bg-terracotta text-white border-terracotta shadow-md'
                : 'bg-warm-white/90 hover:bg-terracotta hover:text-white text-charcoal border-charcoal/15 shadow-sm'
            }`}
          >
            {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>

          {/* Subtle animated bottom border on card hover */}
          <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-terracotta opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* ============================================================ */}
        {/* CARD BODY CONTENT                                            */}
        {/* ============================================================ */}
        <div className="p-5 sm:p-6 space-y-2">
          {/* Small Terracotta Sub-tag */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-terracotta">
              {badge.label}
            </span>
            {product.capacity && (
              <span className="text-[9px] font-mono text-charcoal-400">
                {product.capacity}
              </span>
            )}
          </div>

          {/* Product Name */}
          <h3 className="text-lg sm:text-xl font-display font-bold text-charcoal group-hover:text-terracotta transition-colors leading-snug">
            {product.name}
          </h3>

          {/* Short Description (2 Lines) */}
          <p className="text-xs text-charcoal-600 line-clamp-2 leading-relaxed font-normal">
            {product.shortDescription}
          </p>
        </div>
      </div>

      {/* ============================================================ */}
      {/* BOTTOM ACTION BAR                                            */}
      {/* ============================================================ */}
      <div className="px-5 sm:px-6 pb-5 pt-0">
        <div className="pt-3 border-t border-charcoal/10 flex items-center justify-between text-xs font-mono">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="font-semibold text-terracotta hover:text-terracotta-600 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Enquire via WhatsApp</span>
          </a>

          <span className="text-[10px] uppercase text-charcoal-400 group-hover:text-charcoal transition-colors">
            Details →
          </span>
        </div>
      </div>
    </article>
  );
}

