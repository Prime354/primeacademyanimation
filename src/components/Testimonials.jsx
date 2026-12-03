import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';
import { TESTIMONIALS_DATA } from '../data/content';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

/**
 * Auto-sliding Testimonials Glass Carousel.
 * Pauses on hover/focus and respects prefers-reduced-motion.
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const total = TESTIMONIALS_DATA.length;

  useEffect(() => {
    if (paused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, shouldReduceMotion, total]);

  const handlePrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setIndex((prev) => (prev + 1) % total);

  const current = TESTIMONIALS_DATA[index];

  return (
    <section
      id="testimonials"
      className="section"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <SectionTitle
          id="testimonials-heading"
          eyebrow="Student Voices"
          title="Testimonials"
          subtitle="Hear what our students say about training at Prime Academy Ahmedabad."
        />

        <div
          className="testimonial-wrap"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <GlassCard className="testimonial-card" tilt={false}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="testimonial-stars"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <FaStar key={idx} aria-hidden="true" />
                  ))}
                </div>

                <blockquote className="testimonial-quote">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="testimonial-author">{current.name}</div>
                <div className="testimonial-course">{current.course}</div>
              </motion.div>
            </AnimatePresence>

            <div className="testimonial-controls">
              <button
                type="button"
                className="testimonial-nav-btn"
                aria-label="Previous testimonial"
                onClick={handlePrev}
              >
                <FaChevronLeft aria-hidden="true" />
              </button>

              <div className="testimonial-dots" role="tablist" aria-label="Choose testimonial">
                {TESTIMONIALS_DATA.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === index}
                    aria-label={`Testimonial ${idx + 1} from ${item.name}`}
                    className={`testimonial-dot ${
                      idx === index ? 'testimonial-dot--active' : ''
                    }`}
                    onClick={() => setIndex(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="testimonial-nav-btn"
                aria-label="Next testimonial"
                onClick={handleNext}
              >
                <FaChevronRight aria-hidden="true" />
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
