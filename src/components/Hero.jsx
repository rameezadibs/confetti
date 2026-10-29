import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Play, 
  Pause, 
  MapPin, 
  Eye, 
  Maximize2, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Volume2, 
  VolumeX, 
  ShieldCheck, 
  Check,
  Building2
} from 'lucide-react';
import { AngularCorner } from './GeometricDecoration';

// The 5 Core Pillars with keyword-rich SEO metadata across Dubai & the UAE
const HERO_PILLARS = [
  {
    id: 'brand-activations',
    name: 'Brand Activations',
    shortName: 'Brand Activations',
    seoService: 'Experiential Brand Activation Agency Dubai',
    eyebrow: '01 / SENSORY ARCHITECTURE',
    title: 'Transforming Spaces into Living Brand Worlds',
    tagline: 'Immersive pop-ups, kinetic art installations & interactive spatial journeys built to command global attention and drive viral cultural resonance.',
    image: '/home/1.png',
    imageAlt: 'Confetti Planner - Immersive Brand Activation & Interactive Pop-Up Pavilion Production in Dubai, UAE',
    location: 'Dubai • United Arab Emirates',
    scale: 'Multi-Sensory Pavilion',
    attendees: '12,000+ Visitors',
    deliverables: ['Custom Kinetic Fabrication', 'Interactive Projection', 'Live Spatial Audio'],
    color: '#B77458',
  },
  {
    id: 'exhibition-stands',
    name: 'Exhibition Stands',
    shortName: 'Exhibition Stands',
    seoService: 'Bespoke Exhibition Stand Builders Dubai',
    eyebrow: '02 / ARCHITECTURAL EXCELLENCE',
    title: 'Double-Deck Presence on Global Trade Floors',
    tagline: 'Bespoke structural architecture engineered for prestige international trade expositions with VIP mezzanines and digital facades.',
    image: '/home/2.png',
    imageAlt: 'Confetti Planner - Bespoke Double-Deck Exhibition Stands & Custom Pavilions in Dubai, UAE',
    location: 'Dubai • Abu Dhabi • GCC',
    scale: '1,200 m² Custom Build',
    attendees: 'Global Trade Expositions',
    deliverables: ['Structural Engineering', 'VIP Mezzanine Lounges', 'Digital Product Walls'],
    color: '#A15E43',
  },
  {
    id: 'corporate-galas',
    name: 'Corporate Galas',
    shortName: 'Corporate Galas',
    seoService: 'Luxury Corporate Gala & Awards Ceremony Organizers UAE',
    eyebrow: '03 / HIGH-END THEATRICS',
    title: 'Unrivaled Elegance for Prestige Evenings',
    tagline: 'Black-tie annual galas, anniversary spectaculars & luxury awards ceremonies staged with symphonic precision and bespoke culinary atmospheres.',
    image: '/home/3.png',
    imageAlt: 'Confetti Planner - Luxury Corporate Gala, Annual Banquets and Black-Tie Awards Ceremony Production in Dubai, UAE',
    location: 'Dubai • Abu Dhabi • UAE',
    scale: '1,500 VIP Guests',
    attendees: 'Heads of State & C-Suite',
    deliverables: ['Theatrical Lighting Design', 'Symphonic Staging', 'Curated Banquet Environments'],
    color: '#834A33',
  },
  {
    id: 'product-launches',
    name: 'Product Launches',
    shortName: 'Product Launches',
    seoService: 'Product Launch Event Production Agency Dubai',
    eyebrow: '04 / CINEMATIC REVEALS',
    title: 'High-Impact Unveilings that Dominate Media',
    tagline: 'Dramatic vehicle unveils, luxury tech keynotes & viral moments that fuse theatrical drama with precision synchronized reveal mechanics.',
    image: '/home/4.png',
    imageAlt: 'Confetti Planner - Cinematic Product Launch, Stage Unveilings and Global Press Keynote Production in Dubai, UAE',
    location: 'Dubai • Across the UAE',
    scale: 'Global Broadcast + 2,000 On-Site',
    attendees: 'Global Press & Influencers',
    deliverables: ['Kinetic Reveal Staging', 'Synchronized Laser Mapping', 'VIP Media Lounges'],
    color: '#B77458',
  },
  {
    id: 'corporate-conferences',
    name: 'Corporate Conferences',
    shortName: 'Conferences & Summits',
    seoService: 'Corporate Conference Organizers Abu Dhabi & Dubai',
    eyebrow: '05 / THOUGHT LEADERSHIP',
    title: 'Precision Summits that Shape Industry Discourse',
    tagline: 'Multi-track international summits blending intellectual gravitas with sleek broadcast-grade stage production and custom networking lounges.',
    image: '/home/5.png',
    imageAlt: 'Confetti Planner - Multi-Track International Corporate Conference and Global Leadership Summit Production in Dubai, UAE',
    location: 'Dubai • Abu Dhabi • GCC',
    scale: '3-Day Global Summit',
    attendees: '4,000 Delegates',
    deliverables: ['Multi-Stage Audio/Visual', 'Speaker Concierge Suites', 'Interactive Networking Hubs'],
    color: '#444646',
  },
];

export default function Hero({ onStartProject }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isReelOpen, setIsReelOpen] = useState(false);
  const [isSoundMuted, setIsSoundMuted] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const activePillar = HERO_PILLARS[activeIndex];

  // Subtle Mouse Parallax Tracker
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  // Next / Prev Navigation
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_PILLARS.length);
    setProgress(0);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_PILLARS.length) % HERO_PILLARS.length);
    setProgress(0);
  }, []);

  // 6-Second Auto-play timer with smooth progress bar
  useEffect(() => {
    if (!isPlaying) return;

    const intervalTime = 60; // 60ms increments
    const totalDuration = 6000; // 6 seconds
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
  }, [isPlaying, handleNext]);

  return (
    <section
      id="hero"
      role="banner"
      aria-label="Confetti Planner - Experiential Corporate Event Production & Management Company in Dubai, UAE"
      itemScope
      itemType="https://schema.org/ProfessionalService"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-36 pb-8 lg:pt-44 lg:pb-10 overflow-hidden bg-warm-white bg-grid-pattern flex flex-col justify-between"
    >
      {/* Hidden Structured Data for Search Engine Bots */}
      <meta itemProp="name" content="Confetti Planner" />
      <meta itemProp="legalName" content="Confetti Planner Corporate Events UAE" />
      <meta itemProp="description" content="Premier corporate event management and experiential event production company in Dubai, UAE. Specializing in bespoke exhibition stands, corporate galas, product launches, corporate conferences, and brand activations." />
      <meta itemProp="areaServed" content="Dubai, Abu Dhabi, United Arab Emirates, GCC" />
      <meta itemProp="telephone" content="+971-4-000-0000" />
      <meta itemProp="priceRange" content="$$$$" />

      {/* ============================================================== */}
      {/* 1. SOPHISTICATED CONFETTI PRISMS (Architectural Shards)       */}
      {/* ============================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {/* Floating Terracotta Rhombus */}
        <div
          className="absolute w-8 h-8 rotate-45 border border-terracotta/40 bg-terracotta/10 transition-transform duration-700 ease-out animate-float-slow"
          style={{
            top: '14%',
            left: '5%',
            transform: `translate(${mousePos.x * -25}px, ${mousePos.y * -25}px) rotate(45deg)`,
          }}
        />

        {/* Slender Terracotta Shard */}
        <div
          className="absolute w-3.5 h-12 -rotate-12 bg-gradient-to-b from-terracotta/35 to-transparent transition-transform duration-700 ease-out animate-float-reverse"
          style={{
            top: '25%',
            right: '7%',
            transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px) rotate(-12deg)`,
          }}
        />

        {/* Minimal Champagne Triangle */}
        <div
          className="absolute w-7 h-7 border-l-2 border-b-2 border-champagne/60 rotate-12 transition-transform duration-700 ease-out"
          style={{
            bottom: '20%',
            left: '8%',
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px) rotate(12deg)`,
          }}
        />

        {/* Geometric Crosshairs / Coordinate Markers */}
        <div className="absolute top-28 right-1/4 text-charcoal/20 font-mono text-[10px] select-none">
          + 25.2048° N, 55.2708° E • DUBAI
        </div>
        <div className="absolute bottom-28 right-12 text-charcoal/20 font-mono text-[10px] select-none hidden lg:block">
          GRID // ATELIER-UAE
        </div>

        {/* Large Faint Architectural Watermark */}
        <div className="absolute -top-12 right-0 select-none opacity-[0.025] text-[260px] font-display font-black text-charcoal leading-none pointer-events-none">
          CONFETTI
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex-grow flex flex-col justify-between">
        
        {/* ============================================================== */}
        {/* 2. SEO-OPTIMIZED CRAWLABLE KEYWORD SILO STRIP                  */}
        {/* ============================================================== */}
        <nav aria-label="Core Corporate Event Disciplines" className="mb-6 pb-4 border-b border-charcoal/10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-charcoal-400">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <span className="text-terracotta font-bold uppercase tracking-wider">
              UAE CORE DISCIPLINES:
            </span>
            <a href="#services" className="hover:text-terracotta transition-colors">Exhibition Stands</a>
            <span>•</span>
            <a href="#services" className="hover:text-terracotta transition-colors">Corporate Galas</a>
            <span>•</span>
            <a href="#services" className="hover:text-terracotta transition-colors">Product Launches</a>
            <span>•</span>
            <a href="#services" className="hover:text-terracotta transition-colors">Conferences</a>
            <span>•</span>
            <a href="#services" className="hover:text-terracotta transition-colors">Brand Activations</a>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-charcoal-300">
            <span>LOCATIONS: DUBAI • ABU DHABI • RIYADH • GCC</span>
          </div>
        </nav>

        {/* ============================================================== */}
        {/* 3. COMMANDING EDITORIAL HEADLINE (PRIMARY H1 FOR GOOGLE SEO)   */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-16">
          
          {/* Main Title Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-4"
          >
            {/* Editorial Category Tags */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-soft-cream border border-charcoal/10 text-charcoal text-[11px] font-semibold tracking-ultra-wide uppercase">
                <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
                <span>EXPERIENTIAL CORPORATE EVENT PRODUCTION</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-warm-white border border-charcoal/10 text-charcoal-500 text-[11px] font-mono">
                DUBAI & ABU DHABI • UAE
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 bg-warm-white border border-charcoal/10 text-charcoal-500 text-[11px] font-mono">
                100% IN-HOUSE FABRICATION
              </span>
            </div>

            {/* High-Authority H1 Tag: Rich in Dubai/UAE Corporate Event Keywords for Google Ranking */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-display font-extrabold text-charcoal leading-[1.02] tracking-tight">
              {/* Screen reader & search engine keyword boost */}
              <span className="sr-only">
                Confetti Planner — Leading Experiential Corporate Event Management & Event Production Company in Dubai & Abu Dhabi, UAE.
              </span>
              We Architect Events <br />
              That{' '}
              <span className="relative inline-block text-terracotta">
                Command Attention.
                {/* Refined geometric underline */}
                <svg
                  className="absolute -bottom-2 left-0 w-full h-2.5 text-terracotta/40"
                  viewBox="0 0 100 8"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polygon points="0,4 88,4 100,0 92,8 0,4" fill="currentColor" />
                </svg>
              </span>
            </h1>
          </motion.div>

          {/* Right Narrative & Action Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:pl-2 space-y-6"
          >
            <p className="text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
              Confetti Planner is the UAE’s premier experiential event production company. We specialize in bespoke exhibition stands, luxury corporate galas, viral product launches, summits, and immersive brand activations across Dubai, Abu Dhabi, and the GCC.
            </p>

            {/* Action Button */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onStartProject(activePillar.name)}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-architectural transition-all duration-300 shadow-md hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
                aria-label={`Plan your event with ${activePillar.name}`}
              >
                <span>Plan Your Event</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* ============================================================== */}
        {/* 4. THE PANORAMIC EXPERIENTIAL STAGE (Interactive Showcase)     */}
        {/* ============================================================== */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 35 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25 }}
          className="relative bg-charcoal text-warm-white overflow-hidden shadow-2xl border border-charcoal/20"
          itemScope
          itemType="https://schema.org/ItemList"
        >
          {/* Top Pillar Selector Tabs (Interactive 5-way switcher) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-b border-charcoal-700 bg-charcoal-900/90 backdrop-blur-md" role="tablist" aria-label="Event Services">
            {HERO_PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={pillar.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${pillar.id}`}
                  onClick={() => {
                    setActiveIndex(idx);
                    setProgress(0);
                  }}
                  className={`relative p-4 sm:p-5 text-left transition-all duration-300 group border-r border-charcoal-800 last:border-r-0 ${
                    isActive ? 'bg-charcoal-800/80' : 'hover:bg-charcoal-800/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-[11px] font-mono tracking-wider ${isActive ? 'text-terracotta font-bold' : 'text-charcoal-400'}`}>
                      0{idx + 1}
                    </span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
                    )}
                  </div>
                  <div className={`text-xs sm:text-sm font-semibold tracking-wide truncate ${isActive ? 'text-white' : 'text-charcoal-300 group-hover:text-white'}`}>
                    {pillar.shortName}
                  </div>

                  {/* Active Animated Progress Bar */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-charcoal-700 overflow-hidden">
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

          {/* Main Cinematic Visual Canvas (Expanded Height with High Core Web Vitals Performance) */}
          <div id={`panel-${activePillar.id}`} role="tabpanel" className="relative h-[480px] sm:h-[560px] lg:h-[620px] w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                {/* Background Image with High Priority SEO Alt and Dimensions */}
                <img
                  src={activePillar.image}
                  alt={activePillar.imageAlt}
                  width="1600"
                  height="900"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center filter brightness-[0.85] contrast-[1.08]"
                />

                {/* Multi-layer Gradient Vignette for Editorial Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/45 to-transparent opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/80 via-transparent to-charcoal-950/50" />
              </motion.div>
            </AnimatePresence>

            {/* Corner Precision Markings */}
            <AngularCorner position="top-left" color="terracotta" />
            <AngularCorner position="bottom-right" color="terracotta" />

            {/* Overlay 1: Top HUD Information Strip */}
            <div className="absolute top-6 left-6 right-6 z-20 flex items-center justify-between pointer-events-none">
              {/* Technical Code & Category Tag */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 bg-charcoal-950/75 backdrop-blur-md border border-charcoal-700/60 text-[11px] font-mono tracking-wider text-charcoal-200">
                <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
                <span>{activePillar.eyebrow}</span>
                <span className="text-charcoal-500">|</span>
                <span className="text-terracotta font-semibold">{activePillar.seoService}</span>
              </div>

              {/* Top Right: Soundscape Simulation & Controls */}
              <div className="flex items-center gap-2 pointer-events-auto">
                {/* Interactive Soundscape Indicator */}
                <button
                  onClick={() => setIsSoundMuted(!isSoundMuted)}
                  className="flex items-center gap-2 px-3.5 py-1.5 bg-charcoal-950/75 hover:bg-charcoal-900 backdrop-blur-md border border-charcoal-700/60 text-[11px] text-warm-white transition-colors"
                  title="Toggle Ambient Audio Experience"
                >
                  {isSoundMuted ? (
                    <VolumeX className="w-3.5 h-3.5 text-charcoal-400" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-terracotta animate-pulse" />
                  )}
                  <span className="hidden sm:inline text-[10px] tracking-wider uppercase">
                    {isSoundMuted ? 'Ambience Muted' : 'Spatial Audio Active'}
                  </span>
                  {!isSoundMuted && (
                    <div className="flex items-center gap-0.5 h-2.5">
                      <span className="w-0.5 h-full bg-terracotta animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <span className="w-0.5 h-2 bg-terracotta animate-bounce" style={{ animationDelay: '0.3s' }} />
                      <span className="w-0.5 h-3 bg-terracotta animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  )}
                </button>

                {/* Play / Pause Toggle */}
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2 bg-charcoal-950/75 hover:bg-charcoal-900 backdrop-blur-md border border-charcoal-700/60 text-warm-white transition-colors"
                  aria-label={isPlaying ? 'Pause Autoplay' : 'Resume Autoplay'}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                </button>
              </div>
            </div>

            {/* Overlay 2: Center-Bottom Cinematic Narrative Card */}
            <div className="absolute bottom-8 left-6 right-6 sm:left-10 sm:right-10 z-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                
                {/* Narrative Details */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-charcoal-300">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-charcoal-900/80 backdrop-blur-md border border-charcoal-700 text-terracotta font-medium">
                      <MapPin className="w-3 h-3" />
                      {activePillar.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-charcoal-900/80 backdrop-blur-md border border-charcoal-700 text-charcoal-200">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      {activePillar.scale}
                    </span>
                    <span className="hidden sm:inline-block text-charcoal-400 text-[11px] font-mono">
                      {activePillar.attendees}
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePillar.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.4 }}
                    >
                      <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-tight">
                        {activePillar.title}
                      </h2>
                      <p className="text-sm sm:text-base text-charcoal-200 mt-2 max-w-2xl line-clamp-2 sm:line-clamp-none font-light leading-relaxed">
                        {activePillar.tagline}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Architectural Deliverables Badges */}
                  <div className="hidden sm:flex flex-wrap items-center gap-2 pt-1">
                    {activePillar.deliverables.map((item, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-mono px-2.5 py-1 bg-charcoal-950/60 border border-charcoal-700/50 text-charcoal-300 flex items-center gap-1.5"
                      >
                        <span className="w-1 h-1 bg-terracotta" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Direct Stage Actions & Navigation */}
                <div className="lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4">
                  {/* Direct Inquiry for this specific pillar */}
                  <button
                    onClick={() => onStartProject(activePillar.name)}
                    className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-xl hover:shadow-terracotta/30"
                    aria-label={`Inquire about ${activePillar.shortName} in Dubai`}
                  >
                    <span>Plan {activePillar.shortName}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  {/* Manual Arrow Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrev}
                      className="p-3 bg-charcoal-900/80 hover:bg-charcoal-800 text-warm-white border border-charcoal-700/80 transition-colors"
                      aria-label="Previous Showcase"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono text-charcoal-400 px-2">
                      0{activeIndex + 1} / 0{HERO_PILLARS.length}
                    </span>
                    <button
                      onClick={handleNext}
                      className="p-3 bg-charcoal-900/80 hover:bg-charcoal-800 text-warm-white border border-charcoal-700/80 transition-colors"
                      aria-label="Next Showcase"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </motion.div>

        {/* ============================================================== */}
        {/* 5. ARCHITECTURAL STUDIO BENCHMARK STRIP                        */}
        {/* ============================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-8 lg:mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 border-t border-charcoal/10 pt-6"
        >
          <div className="space-y-1.5">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-charcoal">
              150+
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-terracotta">
              Flagship Activations
            </div>
            <div className="text-[11px] text-charcoal-400 leading-snug">
              Government summits, flagship expos & luxury galas across UAE.
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-charcoal">
              100%
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-terracotta">
              Turnkey Production
            </div>
            <div className="text-[11px] text-charcoal-400 leading-snug">
              In-house 3D design, Dubai structural permits, fabrication & strike.
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-charcoal">
              AED 50M+
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-terracotta">
              Event Value Staged
            </div>
            <div className="text-[11px] text-charcoal-400 leading-snug">
              Proven high-stakes execution for Fortune 500 & GCC brands.
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-charcoal">
              48 Hours
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-terracotta">
              Rapid Concept Deck
            </div>
            <div className="text-[11px] text-charcoal-400 leading-snug">
              Dedicated experiential producer & spatial designer assigned.
            </div>
          </div>
        </motion.div>

      </div>

      {/* ============================================================== */}
      {/* 6. IMMERSIVE SHOWREEL PREVIEW MODAL                            */}
      {/* ============================================================== */}
      <AnimatePresence>
        {isReelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/90 backdrop-blur-xl"
            onClick={() => setIsReelOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-charcoal border border-charcoal-700 shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 sm:p-5 border-b border-charcoal-800 bg-charcoal-900">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-terracotta animate-pulse" />
                  <span className="text-xs font-mono tracking-widest uppercase text-warm-white">
                    CONFETTI PLANNER // 2026 EXPERIENTIAL SHOWREEL
                  </span>
                </div>
                <button
                  onClick={() => setIsReelOpen(false)}
                  className="p-1.5 text-charcoal-400 hover:text-white transition-colors"
                  aria-label="Close Showreel"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Showreel Cinematic Frame */}
              <div className="relative aspect-video w-full bg-black overflow-hidden flex items-center justify-center">
                <img
                  src={activePillar.image}
                  alt="Showreel Preview"
                  className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.1]"
                />

                {/* Ambient Center Glow & Reel Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/60" />

                <div className="absolute text-center px-6 max-w-xl space-y-4">
                  <div className="w-16 h-16 rounded-full bg-terracotta/90 text-white flex items-center justify-center mx-auto shadow-2xl hover:scale-105 transition-transform cursor-pointer">
                    <Play className="w-7 h-7 fill-white ml-1" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white">
                      Where Vision Meets Architectural Reality
                    </h3>
                    <p className="text-xs text-charcoal-300 mt-2 font-light">
                      A cinematic showcase of premier corporate galas, high-tech product launches, and bespoke pavilions built across Dubai & Abu Dhabi.
                    </p>
                  </div>
                </div>

                {/* Reel Specs Footer */}
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-[11px] font-mono text-charcoal-400">
                  <span>RES: 4K MASTER CINEMATIC</span>
                  <span>LOCATION: DUBAI & ABU DHABI</span>
                  <span>CONFETTI PLANNER ATELIER</span>
                </div>
              </div>

              {/* Modal Bottom CTA Strip */}
              <div className="p-5 bg-charcoal-900 border-t border-charcoal-800 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-charcoal-300">
                  Ready to produce an unforgettable event for your brand?
                </div>
                <button
                  onClick={() => {
                    setIsReelOpen(false);
                    onStartProject(activePillar.name);
                  }}
                  className="px-5 py-2.5 bg-terracotta hover:bg-terracotta-600 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Plan Event With Our Directors
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
