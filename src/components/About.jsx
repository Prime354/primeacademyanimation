import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import { ABOUT_DATA, BUSINESS_INFO } from '../data/content';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

/**
 * About Prime Academy glass panel with story since 2013 and speed-stripe graphic.
 */
export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <SectionTitle
          id="about-heading"
          eyebrow={ABOUT_DATA.eyebrow}
          title={ABOUT_DATA.title}
        />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="about-card" tilt={false}>
            <div>
              <p className="about-lead">{ABOUT_DATA.lead}</p>
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p key={index} className="about-copy">
                  {paragraph}
                </p>
              ))}

              <ul className="about-list">
                {ABOUT_DATA.highlights.map((item) => (
                  <li key={item}>
                    <FaCheckCircle className="about-list__icon" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-visual">
              <div className="about-visual__stripe-bg" aria-hidden="true">
                <span />
                <span />
              </div>
              <span className="hero__badge hero__badge--red" style={{ alignSelf: 'flex-start' }}>
                Established {BUSINESS_INFO.since}
              </span>
              <div className="about-visual__year">
                SINCE {BUSINESS_INFO.since}
              </div>
              <p className="about-visual__caption">
                {BUSINESS_INFO.positioning} Delivering career-focused creative education at 601, Gala Empire, Thaltej.
              </p>
              <div className="speed-stripes" aria-hidden="true">
                <span />
                <span />
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
