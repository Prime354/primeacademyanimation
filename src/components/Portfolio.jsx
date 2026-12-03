import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HiXMark } from 'react-icons/hi2';
import { PORTFOLIO_ITEMS } from '../data/content';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

/**
 * Generates an inline SVG placeholder thumbnail.
 * Add `image: '/your-image.jpg'` to any item in src/data/content.js to swap in real student renders.
 */
function getPortfolioImageSrc(item) {
  if (item.image) return item.image;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${item.bgStart}" />
          <stop offset="100%" stop-color="${item.bgEnd}" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bg)" />
      <circle cx="640" cy="120" r="140" fill="${item.accent}" opacity="0.22" />
      <circle cx="150" cy="400" r="170" fill="#F8A300" opacity="0.16" />
      <g transform="skewX(-12)">
        <rect x="90" y="185" width="160" height="10" rx="3" fill="#E2380F" />
        <rect x="90" y="205" width="110" height="10" rx="3" fill="#FF4A1C" />
      </g>
      <text x="52" y="275" fill="#FFFFFF" font-family="Arial, sans-serif" font-weight="800" font-size="28">${item.category.toUpperCase()}</text>
      <text x="52" y="318" fill="#FFC83D" font-family="Arial, sans-serif" font-weight="600" font-size="20">PRIME ACADEMY STUDENT WORK</text>
      <text x="52" y="352" fill="rgba(255,255,255,0.72)" font-family="Arial, sans-serif" font-size="16">Placeholder Artwork — Replace in content.js</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Section 3: Student Work Gallery
 * Clean grid of student animations, 3D characters, short films, and creative projects with lightbox.
 */
export default function Portfolio() {
  const [activeItem, setActiveItem] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  return (
    <section id="showcase" className="section" aria-labelledby="showcase-heading">
      <div className="container">
        <SectionTitle
          id="showcase-heading"
          title="Student Work Gallery"
          subtitle="Explore student animations, 3D characters, animated short films, and creative lighting projects created inside our labs."
        />

        <div className="portfolio-grid">
          {PORTFOLIO_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : idx * 0.05,
              }}
            >
              <GlassCard
                as="button"
                type="button"
                className="portfolio-card"
                onClick={() => setActiveItem(item)}
                aria-label={`View ${item.title} details`}
              >
                <div className="portfolio-thumb">
                  <img
                    src={getPortfolioImageSrc(item)}
                    alt={`${item.title} — ${item.category}`}
                    loading="lazy"
                  />
                  <div className="portfolio-thumb__overlay">
                    <span className="portfolio-thumb__cat">{item.category}</span>
                  </div>
                </div>
                <h3 className="portfolio-card__title">{item.title}</h3>
                <p className="portfolio-card__meta">{item.student}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              className="lightbox-modal glass-dark"
              initial={shouldReduceMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-modal__close"
                aria-label="Close project preview"
                onClick={() => setActiveItem(null)}
              >
                <HiXMark aria-hidden="true" />
              </button>

              <img
                src={getPortfolioImageSrc(activeItem)}
                alt={activeItem.title}
                className="lightbox-modal__img"
              />

              <span className="portfolio-thumb__cat">{activeItem.category}</span>
              <h3
                id="lightbox-title"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontStyle: 'italic',
                  fontSize: '1.35rem',
                  marginTop: '10px',
                }}
              >
                {activeItem.title}
              </h3>
              <p
                style={{
                  marginTop: '8px',
                  fontSize: '0.92rem',
                  color: 'var(--text-on-dark-muted)',
                }}
              >
                {activeItem.summary}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
