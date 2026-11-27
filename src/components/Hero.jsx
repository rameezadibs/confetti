import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronRight, ChevronLeft, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const HERO_PILLARS = [
  {
    id: 'exhibition-stands',
    name: 'Exhibition Stands',
    shortName: 'Exhibition Stands',
    path: '/services/exhibition-stands-dubai',
    title: 'Bespoke Double-Deck Pavilions & Trade Builds',
    tagline: 'Custom exhibition architecture engineered for global trade expositions across Dubai and the UAE with in-house workshop fabrication.',
    image: 'https://res.cloudinary.com/cqqkyt5x/image/upload/service1',
    imageAlt: 'Confetti Planner - Bespoke Double-Deck Exhibition Stands in Dubai, UAE',
    location: 'Dubai • Abu Dhabi',
    badge: 'In-House Fabrication',
  },
  {
    id: 'corporate-galas',
    name: 'Corporate Galas',
    shortName: 'Corporate Galas',
    path: '/services/corporate-galas-dubai',
    title: 'Unrivaled Elegance for Prestige Evenings',
    tagline: 'Black-tie annual galas, anniversary spectaculars, and luxury awards ceremonies staged with symphonic theatrical precision.',
    image: 'https://res.cloudinary.com/cqqkyt5x/image/upload/service3',
    imageAlt: 'Confetti Planner - Luxury Corporate Gala and Black-Tie Awards Ceremony Production in Dubai, UAE',
    location: 'Dubai • Abu Dhabi',
    badge: 'VIP Protocol & Scenography',
  },
  {
    id: 'product-launches',
    name: 'Product Launches',
    shortName: 'Product Launches',
    path: '/services/product-launches-dubai',
    title: 'High-Impact Reveals That Dominate Media',
    tagline: 'Cinematic unveilings uniting dramatic kinetic reveals, 3D laser mapping, and broadcast-grade streaming across UAE landmarks.',
    image: 'https://res.cloudinary.com/cqqkyt5x/image/upload/service4',
    imageAlt: 'Confetti Planner - Cinematic Product Launch and Reveal Staging in Dubai, UAE',
    location: 'Dubai • UAE',
    badge: 'Kinetic Staging & Press',
  },
  {
    id: 'corporate-conferences',
    name: 'Corporate Conferences',
    shortName: 'Conferences & Summits',
    path: '/services/corporate-conferences-dubai',
    title: 'Precision Summits That Shape Discourse',
    tagline: 'Multi-track international summits blending broadcast-grade ultra-wide LED stages, interpretation suites, and executive lounges.',
    image: 'https://res.cloudinary.com/cqqkyt5x/image/upload/service5',
    imageAlt: 'Confetti Planner - International Corporate Conference Production in Dubai, UAE',
    location: 'Dubai • GCC',
    badge: 'Broadcast Staging',
  },
  {
    id: 'brand-activations',
    name: 'Brand Activations',
    shortName: 'Brand Activations',
    path: '/services/brand-activations-dubai',
    title: 'Transforming Spaces into Living Brand Worlds',
    tagline: 'Multi-sensory brand pop-ups, kinetic art installations, and experiential journeys designed to command viral attention.',
    image: 'https://res.cloudinary.com/cqqkyt5x/image/upload/service1',
    imageAlt: 'Confetti Planner - Immersive Brand Activation and Pop-Up Pavilion Production in Dubai, UAE',
    location: 'Dubai • Abu Dhabi',
    badge: 'Multi-Sensory Pop-Ups',
  },
];

export default function Hero({ onStartProject }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const activePillar = HERO_PILLARS[activeIndex];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_PILLARS.length);
    setProgress(0);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_PILLARS.length) % HERO_PILLARS.length);
    setProgress(0);
  }, []);

  // 6-Second Auto-play timer
  useEffect(() => {
    const intervalTime = 60;
    const totalDuration = 6000;
    const step = (intervalTime / totalDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [handleNext]);

  return (
    <section
      id="hero"
      role="banner"
      aria-label="Confetti Planner - Experiential Corporate Event Production & Management Company in Dubai, UAE"
      className="relative pt-32 pb-14 sm:pt-40 sm:pb-20 bg-warm-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Heading & Subtitle Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide">
              <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
              <span>EXPERIENTIAL EVENT PRODUCTION • DUBAI & ABU DHABI</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-charcoal leading-[1.08] tracking-tight">
              We Architect Events <br className="hidden sm:inline" />
              That <span className="text-terracotta">Command Attention.</span>
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <p className="text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
              Confetti Planner is an elite experiential event production company in the UAE. Specializing in bespoke exhibition stands, luxury corporate galas, high-impact product launches, and brand activations across Dubai and the GCC.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={() => onStartProject(activePillar.name)}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-architectural transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                aria-label="Plan your event"
              >
                <span>Plan Your Event</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#services"
                onClick={(e) => {
                  const target = document.getElementById('services');
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-architectural transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                aria-label="Explore services"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Cinematic Showcase Canvas */}
        <div className="relative bg-charcoal rounded-none overflow-hidden shadow-2xl border border-charcoal/10">
          
          {/* Top Discipline Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-b border-charcoal-800 bg-charcoal-900/95" role="tablist">
            {HERO_PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={pillar.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveIndex(idx);
                    setProgress(0);
                  }}
                  className={`relative p-3.5 sm:p-4 text-left transition-all duration-300 ${
                    isActive ? 'bg-charcoal-800' : 'hover:bg-charcoal-800/40 opacity-75 hover:opacity-100'
                  } border-r border-charcoal-800 last:border-r-0`}
                >
                  <div className="text-[10px] font-mono tracking-wider text-charcoal-400 mb-1">
                    0{idx + 1}
                  </div>
                  <div className={`text-xs sm:text-sm font-semibold tracking-wide truncate ${isActive ? 'text-white' : 'text-charcoal-300'}`}>
                    {pillar.shortName}
                  </div>

                  {/* Active Timer Indicator */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-charcoal-700 overflow-hidden">
                      <div
                        className="h-full bg-terracotta transition-all duration-75 ease-linear"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Main Visual Display */}
          <div className="relative h-[380px] sm:h-[480px] lg:h-[540px] w-full overflow-hidden">
            {HERO_PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={pillar.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    width="1600"
                    height="900"
                    loading="eager"
                    className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-transparent" />
                </div>
              );
            })}

            {/* Bottom Caption Overlay */}
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="max-w-xl space-y-2">
                <div className="flex items-center gap-2 text-xs text-charcoal-300">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-charcoal-900/80 border border-charcoal-700 text-terracotta text-[11px] font-medium">
                    <MapPin className="w-3 h-3" />
                    {activePillar.location}
                  </span>
                  <span className="text-[11px] font-mono text-charcoal-400">
                    {activePillar.badge}
                  </span>
                </div>

                <h2 className="text-xl sm:text-3xl lg:text-4xl font-display font-bold text-white tracking-tight leading-snug">
                  {activePillar.title}
                </h2>
                <p className="text-xs sm:text-sm text-charcoal-200 line-clamp-2 font-light leading-relaxed">
                  {activePillar.tagline}
                </p>
              </div>

              {/* Actions & Arrows */}
              <div className="flex items-center gap-3 shrink-0">
                <Link
                  to={activePillar.path}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-warm-white/10 hover:bg-warm-white/20 text-warm-white border border-warm-white/20 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-1">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 bg-charcoal-900/80 hover:bg-charcoal-800 text-warm-white border border-charcoal-700 transition-colors"
                    aria-label="Previous Showcase"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2.5 bg-charcoal-900/80 hover:bg-charcoal-800 text-warm-white border border-charcoal-700 transition-colors"
                    aria-label="Next Showcase"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
