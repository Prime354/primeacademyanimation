import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Uppercase sporty section heading with Prime Academy's
 * signature -12deg red double speed-stripe underline.
 */
export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
  id,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.header
      className={`section-header ${align === 'center' ? 'section-header--center' : ''}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <span className={`section-eyebrow ${dark ? 'section-eyebrow--dark' : ''}`}>
          {eyebrow}
        </span>
      )}

      <h2
        id={id}
        className={`section-title ${dark ? 'section-title--dark' : ''}`}
      >
        {title}
      </h2>

      <div
        className={`speed-stripes ${align === 'center' ? 'speed-stripes--center' : ''}`}
        aria-hidden="true"
      >
        <span />
        <span />
      </div>

      {subtitle && (
        <p className={`section-subtitle ${dark ? 'section-subtitle--dark' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.header>
  );
}
