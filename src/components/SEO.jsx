import React, { useEffect } from 'react';

/**
 * Reusable SEO component for Confetti Planner
 * Dynamically updates document.title, meta descriptions, canonical link,
 * Open Graph tags, Twitter Card tags, and injects structured JSON-LD schemas.
 */
export default function SEO({
  title,
  description,
  canonicalUrl,
  ogImage = 'https://confettiplanner.ae/images/hero_activation.jpg',
  ogType = 'website',
  schemaData = null,
}) {
  useEffect(() => {
    // 1. Page Title
    if (title) {
      document.title = title;
    }

    // 2. Helper to set or create meta tag by attribute
    const setMetaTag = (attrName, attrValue, content) => {
      if (!content) return;
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (element) {
        element.setAttribute('content', content);
      } else {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        element.setAttribute('content', content);
        document.head.appendChild(element);
      }
    };

    // 3. Helper to set or create link tag
    const setLinkTag = (rel, href) => {
      if (!href) return;
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (element) {
        element.setAttribute('href', href);
      } else {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        element.setAttribute('href', href);
        document.head.appendChild(element);
      }
    };

    // Meta Description & Robots
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMetaTag('name', 'geo.region', 'AE-DU');
    setMetaTag('name', 'geo.placename', 'Dubai');

    // Canonical
    if (canonicalUrl) {
      const fullCanonical = canonicalUrl.startsWith('http')
        ? canonicalUrl
        : `https://confettiplanner.ae${canonicalUrl.startsWith('/') ? canonicalUrl : `/${canonicalUrl}`}`;
      setLinkTag('canonical', fullCanonical);
    }

    // Open Graph
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl ? (canonicalUrl.startsWith('http') ? canonicalUrl : `https://confettiplanner.ae${canonicalUrl}`) : window.location.href);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:site_name', 'Confetti Planner');
    setMetaTag('property', 'og:locale', 'en_AE');

    // Twitter
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);

    // 4. Structured Data (JSON-LD script)
    const scriptId = 'page-structured-data';
    let scriptElement = document.getElementById(scriptId);

    if (schemaData) {
      if (!scriptElement) {
        scriptElement = document.createElement('script');
        scriptElement.id = scriptId;
        scriptElement.type = 'application/ld+json';
        document.head.appendChild(scriptElement);
      }
      scriptElement.textContent = JSON.stringify(schemaData);
    } else if (scriptElement) {
      scriptElement.remove();
    }

    return () => {
      // Cleanup script on unmount
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, [title, description, canonicalUrl, ogImage, ogType, schemaData]);

  return null;
}
