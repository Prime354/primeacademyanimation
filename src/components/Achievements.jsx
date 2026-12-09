import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FaCertificate,
  FaStar,
} from 'react-icons/fa';
import { HiXMark } from 'react-icons/hi2';
import { ACHIEVEMENTS_ITEMS, STUDENT_GOOGLE_REVIEWS } from '../data/content';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

/**
 * Student Achievements and Review Showcase
 * Sub-section 1: Graduate certification gallery cards.
 * Sub-section 2: Clean & simple verified Google student reviews showcase.
 */
export default function Achievements({
  subtitle = 'Verified graduate certifications and real student reviews from our Ahmedabad campus.',
  reviews = STUDENT_GOOGLE_REVIEWS.items,
}) {
  const [activeCert, setActiveCert] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  return (
    <section
      id="achievements"
      className="section"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <SectionTitle
          id="achievements-heading"
          title="Student Achievements and Review"
          subtitle={subtitle}
        />

        {/* Sub-section 1: Graduate Certifications */}
        <div className="achievements-grid">
          {ACHIEVEMENTS_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.32,
                delay: shouldReduceMotion ? 0 : idx * 0.04,
              }}
            >
              <GlassCard
                as="button"
                type="button"
                className="achievement-card"
                onClick={() => setActiveCert(item)}
                aria-label={`View ${item.title}`}
              >
                <div className="achievement-thumb">
                  <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                  <div className="achievement-thumb__overlay">
                    <span className="achievement-badge">
                      <FaCertificate aria-hidden="true" />
                      {item.badge}
                    </span>
                  </div>
                </div>
                <h3 className="achievement-card__title">{item.title}</h3>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Sub-section 2: Verified Student Google Reviews — Continuous Loop */}
        <motion.div
          className="reviews-subsection glass-dark"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.35 }}
        >
          <div className="reviews-marquee" aria-label="Verified student Google reviews">
            <div className="reviews-marquee__track">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  className="reviews-marquee__group"
                  aria-hidden={dupIdx === 1 ? 'true' : undefined}
                >
                  {reviews.map((rev) => (
                    <article
                      key={`${dupIdx}-${rev.id}`}
                      className="review-rect-card"
                    >
                      <div className="review-rect-card__top">
                        <div className="review-author">
                          <span
                            className="review-author__avatar"
                            style={{ background: rev.avatarBg }}
                            aria-hidden="true"
                          >
                            {rev.initial}
                          </span>
                          <div className="review-author__info">
                            <div className="review-author__name">{rev.name}</div>
                            <div className="review-author__meta">{rev.meta}</div>
                          </div>
                        </div>

                        <div
                          className="review-stars"
                          aria-label={`${rev.rating} out of 5 stars`}
                        >
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <FaStar key={i} aria-hidden="true" />
                          ))}
                        </div>
                      </div>

                      <p className="review-rect-card__text">&ldquo;{rev.quote}&rdquo;</p>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeCert && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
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
                aria-label="Close certificate preview"
                onClick={() => setActiveCert(null)}
              >
                <HiXMark aria-hidden="true" />
              </button>

              <img
                src={activeCert.image}
                alt={activeCert.alt}
                className="lightbox-modal__img"
              />

              <span className="achievement-badge">
                <FaCertificate aria-hidden="true" />
                {activeCert.badge}
              </span>
              <h3
                id="achievement-lightbox-title"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontStyle: 'italic',
                  fontSize: '1.25rem',
                  marginTop: '10px',
                }}
              >
                {activeCert.title}
              </h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
