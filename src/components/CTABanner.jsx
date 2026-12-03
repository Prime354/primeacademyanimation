import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Button from './Button';

/**
 * Final CTA Banner inviting visitors to book a free demo class.
 */
export default function CTABanner({ onBookDemo }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section" aria-labelledby="cta-banner-heading">
      <div className="container">
        <motion.div
          className="cta-banner glass-dark"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <div className="speed-stripes speed-stripes--center" aria-hidden="true">
            <span />
            <span />
          </div>

          <h2 id="cta-banner-heading" className="cta-banner__title">
            Start Your Animation Journey Today
          </h2>

          <p className="cta-banner__sub">
            Visit 601, Gala Empire, Thaltej, Ahmedabad for a free career counseling session and live software demonstration.
          </p>

          <Button variant="primary" onClick={onBookDemo}>
            Book a Free Demo Class
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
