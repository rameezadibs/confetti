import React from 'react';

// Restrained, sophisticated confetti geometric particles
export function ConfettiFragments({ count = 6, className = '', theme = 'terracotta' }) {
  const fragments = [
    { type: 'triangle', size: 'w-3 h-3', rotate: 'rotate-12', top: '10%', left: '5%', delay: '0s', duration: '6s' },
    { type: 'polygon', size: 'w-4 h-2', rotate: '-rotate-45', top: '25%', right: '8%', delay: '1.2s', duration: '7.5s' },
    { type: 'shard', size: 'w-2 h-5', rotate: 'rotate-30', bottom: '15%', left: '12%', delay: '0.6s', duration: '8s' },
    { type: 'triangle', size: 'w-3.5 h-3.5', rotate: 'rotate-60', top: '65%', right: '15%', delay: '2s', duration: '6.8s' },
    { type: 'rhombus', size: 'w-2.5 h-2.5', rotate: 'rotate-45', bottom: '30%', right: '4%', delay: '1.5s', duration: '7s' },
    { type: 'shard', size: 'w-1.5 h-4', rotate: '-rotate-15', top: '45%', left: '8%', delay: '2.5s', duration: '8.2s' },
  ].slice(0, count);

  const fillColor = theme === 'dark' 
    ? 'fill-warm-white/20' 
    : theme === 'charcoal'
    ? 'fill-charcoal/20'
    : 'fill-terracotta/30';

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      {fragments.map((frag, i) => (
        <div
          key={i}
          className="absolute animate-float-slow transition-opacity duration-1000"
          style={{
            top: frag.top,
            bottom: frag.bottom,
            left: frag.left,
            right: frag.right,
            animationDelay: frag.delay,
            animationDuration: frag.duration,
          }}
        >
          {frag.type === 'triangle' && (
            <svg viewBox="0 0 20 20" className={`${frag.size} ${frag.rotate}`}>
              <polygon points="10,0 20,20 0,15" className={fillColor} />
            </svg>
          )}
          {frag.type === 'polygon' && (
            <svg viewBox="0 0 30 15" className={`${frag.size} ${frag.rotate}`}>
              <polygon points="0,0 25,2 30,15 5,12" className={fillColor} />
            </svg>
          )}
          {frag.type === 'shard' && (
            <svg viewBox="0 0 10 30" className={`${frag.size} ${frag.rotate}`}>
              <polygon points="5,0 10,25 0,30" className={fillColor} />
            </svg>
          )}
          {frag.type === 'rhombus' && (
            <svg viewBox="0 0 20 20" className={`${frag.size} ${frag.rotate}`}>
              <polygon points="10,0 20,10 10,20 0,10" className={fillColor} />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

// Sophisticated architectural section divider
export function ArchitecturalDivider({ theme = 'light', flipped = false }) {
  const isDark = theme === 'dark' || theme === 'charcoal';
  const strokeColor = isDark ? 'border-warm-white/10' : 'border-charcoal/10';
  const accentColor = 'bg-terracotta';

  return (
    <div className={`w-full py-4 relative flex items-center justify-between ${flipped ? 'flex-row-reverse' : ''}`}>
      <div className={`h-[1px] flex-grow ${strokeColor} border-t`} />
      <div className="flex items-center gap-2 px-4">
        {/* Subtle geometric fragments in the divider */}
        <div className={`w-1.5 h-1.5 rotate-45 ${accentColor}`} />
        <div className={`w-2 h-2 ${isDark ? 'bg-warm-white/30' : 'bg-charcoal/30'}`} />
        <div className="w-8 h-[1px] bg-terracotta/40" />
        <div className={`w-1 h-1 rotate-45 ${accentColor}`} />
      </div>
      <div className={`h-[1px] flex-grow ${strokeColor} border-t`} />
    </div>
  );
}

// Corner angular frame marker
export function AngularCorner({ position = 'top-right', color = 'terracotta' }) {
  const isTerracotta = color === 'terracotta';
  const borderColor = isTerracotta ? 'border-terracotta' : 'border-charcoal';

  const positionClasses = {
    'top-left': 'top-0 left-0 border-t-2 border-l-2',
    'top-right': 'top-0 right-0 border-t-2 border-r-2',
    'bottom-left': 'bottom-0 left-0 border-b-2 border-l-2',
    'bottom-right': 'bottom-0 right-0 border-b-2 border-r-2',
  }[position];

  return (
    <div className={`absolute w-4 h-4 ${positionClasses} ${borderColor} opacity-80 pointer-events-none`} />
  );
}
