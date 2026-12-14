import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaAward,
  FaBriefcase,
  FaDesktop,
  FaGoogle,
  FaUserTie,
  FaUsers,
} from 'react-icons/fa';
import { BUSINESS_INFO, WHY_CHOOSE_DATA } from '../data/content';
import Button from './Button';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

const WHY_ICONS = {
  award: FaAward,
  users: FaUsers,
  userTie: FaUserTie,
  desktop: FaDesktop,
  briefcase: FaBriefcase,
  google: FaGoogle,
};

/**
 * Why Choose Prime Academy?
 * 13+ Years of Experience, 15,000+ Students Trained, Industry Faculty, Practical Training, and 4.8★ GMB Rating.
 */
export default function WhyChoose({
  subtitle = `${BUSINESS_INFO.positioning} Build a studio-ready showreel with 100% practical training and job assistance.`,
  items = WHY_CHOOSE_DATA,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="why-prime" className="section" aria-labelledby="why-heading">
      <div className="container">
        <SectionTitle
          id="why-heading"
          title="Why Choose Prime Academy?"
          subtitle={subtitle}
        />

        <div className="why-prime-grid">
          {items.map((item, idx) => {
            const Icon = WHY_ICONS[item.iconKey] || FaAward;
            return (
              <motion.div
                key={item.id}
                className="why-prime-item"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{
                  duration: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                  delay: shouldReduceMotion ? 0 : (idx % 3) * 0.035,
                }}
              >
                <GlassCard
                  className={`why-tile ${item.image ? 'why-tile--with-bg' : ''}`.trim()}
                >
                  <div
                    className="why-tile__media"
                    style={item.imageBg ? { background: item.imageBg } : undefined}
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="why-tile__img"
                        style={{
                          objectFit: item.imageFit || 'cover',
                          objectPosition: item.imagePosition || 'center center',
                        }}
                      />
                    )}
                    <div className="why-tile__top">
                      <span className="why-tile__icon" aria-hidden="true">
                        <Icon />
                      </span>
                    </div>
                  </div>

                  <div className="why-tile__content">
                    <h3 className="why-tile__title">{item.title}</h3>
                    <strong className="career-scope-tag">{item.highlight}</strong>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Start Your 3D Animation Journey Today CTA Banner
 */
export function JourneyCTA({
  onEnquireClick,
  title = 'Start Your 3D Animation Journey Today',
  subtitle = 'Book a free career counseling session and live 3D software demo with our senior faculty in Ahmedabad.',
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section" aria-labelledby="journey-cta-heading">
      <div className="container">
        <motion.div
          className="cta-banner glass-dark"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.35 }}
        >
          <div className="speed-stripes speed-stripes--center" aria-hidden="true">
            <span />
            <span />
          </div>
          <h3 id="journey-cta-heading" className="cta-banner__title">
            {title}
          </h3>
          <p className="cta-banner__sub">
            {subtitle}
          </p>
          <Button variant="primary" onClick={onEnquireClick}>
            Book Free Demo
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
