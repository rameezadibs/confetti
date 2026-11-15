import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

export default function Navbar({ onOpenPlanModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const location = useLocation();

  const isAboutPage = location.pathname === '/about';
  const isServicesActive = location.pathname.startsWith('/services');
  const isBlogActive = location.pathname.startsWith('/blog') || location.pathname.startsWith('/blogs');
  const isContactActive = location.pathname === '/contact';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  const serviceItems = [
    { name: '01 Exhibition Stands', path: '/services/exhibition-stands-dubai' },
    { name: '02 Corporate Galas', path: '/services/corporate-galas-dubai' },
    { name: '03 Product Launches', path: '/services/product-launches-dubai' },
    { name: '04 Corporate Conferences', path: '/services/corporate-conferences-dubai' },
    { name: '05 Brand Activations', path: '/services/brand-activations-dubai' },
  ];

  const navLinks = [
    { name: 'Home', path: '/', isRoute: true },
    { name: 'About', path: '/about', isRoute: true },
    { name: 'Services', path: '/services', isRoute: true, hasDropdown: true },
    { name: 'Rentals', path: '/rentals', isRoute: true },
    { name: 'Portfolio', path: '/portfolio', isRoute: true },
    { name: 'Blogs', path: '/blog', isRoute: true },
    { name: 'Contact', path: '/contact', isRoute: true },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-warm-white/95 backdrop-blur-md border-b border-charcoal/10 py-1.5 sm:py-2 shadow-sm'
          : 'bg-warm-white/80 backdrop-blur-xs border-b border-charcoal/5 py-2.5 sm:py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/' && !location.hash) {
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center focus:outline-none"
            aria-label="Confetti Planner Home"
          >
            <Logo variant="light" size={scrolled ? 'small' : 'default'} />
          </Link>

          {/* Center / Right Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = (link.name === 'About' && isAboutPage) || 
                               (link.name === 'Services' && isServicesActive) || 
                               (link.name === 'Blogs' && isBlogActive) || 
                               (link.name === 'Contact' && isContactActive) || 
                               (link.name === 'Home' && !isAboutPage && !isServicesActive && !isBlogActive && !isContactActive && !location.hash);

              if (link.isAction) {
                return (
                  <button
                    key={link.name}
                    onClick={() => onOpenPlanModal()}
                    className="group relative text-xs uppercase tracking-architectural font-medium text-charcoal hover:text-terracotta transition-colors py-1 cursor-pointer"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-terracotta transition-all duration-300 ease-out group-hover:w-full" />
                  </button>
                );
              }

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesDropdownOpen((prev) => !prev)}
                      className={`group inline-flex items-center gap-1 text-xs uppercase tracking-architectural font-medium transition-colors py-1 cursor-pointer focus:outline-none ${
                        isActive ? 'text-terracotta font-semibold' : 'text-charcoal hover:text-terracotta'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-terracotta' : 'text-charcoal-400'}`} />
                      <span
                        className={`absolute bottom-0 left-0 h-[1.5px] bg-terracotta transition-all duration-300 ease-out ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </button>

                    {/* Services Dropdown Menu */}
                    <AnimatePresence>
                      {servicesDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 w-64 bg-warm-white border border-charcoal/15 shadow-xl py-2 mt-1 z-50 backdrop-blur-md"
                        >
                          {serviceItems.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              className={`block px-4 py-2.5 text-xs font-mono transition-colors ${
                                location.pathname === item.path
                                  ? 'bg-soft-cream/80 text-terracotta font-semibold border-l-2 border-terracotta'
                                  : 'text-charcoal-700 hover:bg-soft-cream/40 hover:text-terracotta'
                              }`}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              if (link.isRoute) {
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => {
                      if (location.pathname === link.path && !location.hash) {
                        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                      }
                    }}
                    className={`group relative text-xs uppercase tracking-architectural font-medium transition-colors py-1 ${
                      isActive ? 'text-terracotta font-semibold' : 'text-charcoal hover:text-terracotta'
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-terracotta transition-all duration-300 ease-out ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                );
              }

              return (
                <a
                  key={link.name}
                  href={link.path}
                  className="group relative text-xs uppercase tracking-architectural font-medium text-charcoal hover:text-terracotta transition-colors py-1"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-terracotta transition-all duration-300 ease-out group-hover:w-full" />
                </a>
              );
            })}
          </nav>

          {/* Standout CTA button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => onOpenPlanModal()}
              className="relative inline-flex items-center gap-2 px-5 py-2.5 bg-terracotta hover:bg-terracotta-600 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Plan Your Event</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => onOpenPlanModal()}
              className="px-3 py-1.5 bg-terracotta text-white text-[11px] font-semibold uppercase tracking-wider"
            >
              Plan Event
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-charcoal hover:text-terracotta transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-warm-white border-b border-charcoal/10 overflow-hidden max-h-[85vh] overflow-y-auto"
          >
            <div className="px-6 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => {
                const isActive = (link.name === 'About' && isAboutPage) || 
                                 (link.name === 'Services' && isServicesActive) || 
                                 (link.name === 'Blogs' && isBlogActive) || 
                                 (link.name === 'Contact' && isContactActive) || 
                                 (link.name === 'Home' && !isAboutPage && !isServicesActive && !isBlogActive && !isContactActive);

                if (link.isAction) {
                  return (
                    <button
                      key={link.name}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenPlanModal();
                      }}
                      className="block w-full text-left text-sm uppercase tracking-wider font-medium text-charcoal hover:text-terracotta py-2 border-b border-charcoal/5 cursor-pointer"
                    >
                      {link.name}
                    </button>
                  );
                }

                if (link.hasDropdown) {
                  return (
                    <div key={link.name} className="border-b border-charcoal/5 pb-2">
                      <button
                        type="button"
                        onClick={() => setMobileServicesExpanded(!mobileServicesExpanded)}
                        className={`w-full flex items-center justify-between py-2 text-left cursor-pointer focus:outline-none`}
                      >
                        <span
                          className={`text-sm uppercase tracking-wider font-medium ${
                            isServicesActive ? 'text-terracotta font-semibold' : 'text-charcoal hover:text-terracotta'
                          }`}
                        >
                          Services
                        </span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesExpanded ? 'rotate-180 text-terracotta' : 'text-charcoal-400'}`} />
                      </button>

                      {/* Expanded Mobile Services */}
                      {mobileServicesExpanded && (
                        <div className="pl-4 space-y-2 pt-1 pb-2 border-l-2 border-terracotta/30 ml-1">
                          {serviceItems.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block text-xs font-mono py-1 ${
                                location.pathname === item.path ? 'text-terracotta font-bold' : 'text-charcoal-600 hover:text-terracotta'
                              }`}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                if (link.isRoute) {
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        if (location.pathname === link.path && !location.hash) {
                          window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                        }
                      }}
                      className={`block text-sm uppercase tracking-wider font-medium py-2 border-b border-charcoal/5 ${
                        isActive ? 'text-terracotta font-semibold' : 'text-charcoal hover:text-terracotta'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                }

                return (
                  <a
                    key={link.name}
                    href={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-sm uppercase tracking-wider font-medium text-charcoal hover:text-terracotta py-2 border-b border-charcoal/5"
                  >
                    {link.name}
                  </a>
                );
              })}

              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenPlanModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-terracotta text-white text-xs font-semibold uppercase tracking-wider shadow-sm cursor-pointer"
                >
                  <span>Plan Your Event</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
