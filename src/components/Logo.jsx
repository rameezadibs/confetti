import React from 'react';

export default function Logo({ 
  variant = 'light', 
  className = '', 
  size = 'default' 
}) {
  const isSmall = size === 'small';
  const isDarkBg = variant === 'dark' || variant === 'charcoal';

  return (
    <div className={`inline-flex items-center select-none group ${className}`}>
      {/* Brand Logo PNG Container */}
      <div 
        className={`relative flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${
          isDarkBg 
            ? 'bg-warm-white p-2.5 sm:p-3 rounded-sm border border-warm-white/30 shadow-md' 
            : ''
        }`}
      >
        <img
          src="/logo.png"
          alt="Confetti Planner — Corporate Events & Experiential Production Studio Dubai"
          className={`w-auto object-contain transition-all duration-300 ${
            isDarkBg
              ? 'h-14 sm:h-16 md:h-20 max-w-[180px]'
              : isSmall
              ? 'h-9 sm:h-10 md:h-11 max-w-[140px]'
              : 'h-12 sm:h-14 md:h-16 max-w-[170px]'
          }`}
          loading="eager"
        />
      </div>
    </div>
  );
}
