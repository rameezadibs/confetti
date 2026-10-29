import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

export default function Navbar({ onOpenPlanModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isAboutPage = location.pathname === '/about';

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

  const navLinks = [
    { name: 'Home', path: '/', isRoute: true },
    { name: 'About', path: '/about', isRoute: true },
    { name: 'Services', path: '/#services', isRoute: false },
    { name: 'Process', path: '/#process', isRoute: false },
    { name: 'Contact', path: '#contact', isAction: true },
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
              const isActive = (link.name === 'About' && isAboutPage) || (link.name === 'Home' && !isAboutPage && !location.hash);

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
            className="md:hidden bg-warm-white border-b border-charcoal/10 overflow-hidden"
          >
            <div className="px-6 pt-4 pb-6 space-y-4">
              {navLinks.map((link) => {
                const isActive = (link.name === 'About' && isAboutPage) || (link.name === 'Home' && !isAboutPage);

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
