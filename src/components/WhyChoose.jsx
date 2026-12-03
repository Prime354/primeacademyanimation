import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaAward,
  FaBriefcase,
  FaDesktop,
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
};

/**
 * Section 5: Why Choose Prime Academy?
 * 13+ Years of Experience, 15,000+ Students Trained, Industry Faculty, and Practical Training.
 */
export default function WhyChoose({ onEnquireClick }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="why-prime" className="section" aria-labelledby="why-heading">
      <div className="container">
        <SectionTitle
          id="why-heading"
          title="Why Choose Prime Academy?"
          subtitle={`${BUSINESS_INFO.positioning} Build a studio-ready showreel with 100% practical training and job assistance.`}
        />

        <div className="why-prime-grid">
          {WHY_CHOOSE_DATA.map((item, idx) => {
            const Icon = WHY_ICONS[item.iconKey] || FaAward;
            return (
              <motion.div
                key={item.id}
                className="why-prime-item"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : idx * 0.06,
                }}
              >
                <GlassCard className="why-tile">
                  <span className="why-tile__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3 className="why-tile__title">{item.title}</h3>
                  <strong className="career-scope-tag">{item.highlight}</strong>
                  <p className="why-tile__desc">{item.description}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="cta-banner glass-dark"
          style={{ marginTop: '36px' }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <div className="speed-stripes speed-stripes--center" aria-hidden="true">
            <span />
            <span />
          </div>
          <h3 className="cta-banner__title">
            Start Your 3D Animation Journey Today
          </h3>
          <p className="cta-banner__sub">
            Book a free career counseling session and live 3D software demo with our senior faculty in Ahmedabad.
          </p>
          <Button variant="primary" onClick={onEnquireClick}>
            Enquire Now — Book Free Demo
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
