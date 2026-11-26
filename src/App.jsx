import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ExhibitionStandsDubai from './pages/services/ExhibitionStandsDubai';
import CorporateGalasDubai from './pages/services/CorporateGalasDubai';
import ProductLaunchesDubai from './pages/services/ProductLaunchesDubai';
import CorporateConferencesDubai from './pages/services/CorporateConferencesDubai';
import BrandActivationsDubai from './pages/services/BrandActivationsDubai';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Portfolio from './pages/Portfolio';
import Rentals from './pages/Rentals';
import WhatsAppButton from './components/WhatsAppButton';

// Automatically handle instant top scrolling on page transitions or smooth hash navigation
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Disable browser default scroll restoration if available
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    if (hash) {
      // Smoothly scroll to the hash target if specified
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      // Always reset to top immediately when landing or switching to another page
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        {/* Dedicated Individual Service Routes */}
        <Route path="/services/exhibition-stands-dubai" element={<ExhibitionStandsDubai />} />
        <Route path="/exhibition-stands-dubai" element={<ExhibitionStandsDubai />} />
        <Route path="/services/corporate-galas-dubai" element={<CorporateGalasDubai />} />
        <Route path="/corporate-galas-dubai" element={<CorporateGalasDubai />} />
        <Route path="/services/product-launches-dubai" element={<ProductLaunchesDubai />} />
        <Route path="/services/corporate-conferences-dubai" element={<CorporateConferencesDubai />} />
        <Route path="/services/brand-activations-dubai" element={<BrandActivationsDubai />} />
        {/* Blog Route */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blogs" element={<Blog />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/rentals" element={<Rentals />} />
        {/* Route aliases for related navigation paths */}
        <Route path="/projects" element={<Portfolio />} />
        <Route path="/process" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default App;
