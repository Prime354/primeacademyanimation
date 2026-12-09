import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HiXMark } from 'react-icons/hi2';
import { PORTFOLIO_ITEMS } from '../data/content';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

/**
 * Returns the WebP thumbnail image for a portfolio item.
 */
function getPortfolioImageSrc(item) {
  return item.image;
}

/**
 * Section 3: Student Work Gallery
 * Clean grid of student animations, 3D characters, short films, and creative projects with lightbox.
 */
export default function Portfolio({
  subtitle = 'Studio-grade student showcases spanning 3D modeling, sculpting, PBR texturing, rigging, animation, lighting, VFX, and live-action integration.',
  items = PORTFOLIO_ITEMS,
}) {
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
          subtitle={subtitle}
        />

        <div className="portfolio-grid">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.32,
                delay: shouldReduceMotion ? 0 : idx * 0.035,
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
                    decoding="async"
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
