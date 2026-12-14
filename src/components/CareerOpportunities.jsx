import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaBuilding,
  FaCogs,
  FaCube,
  FaFilm,
  FaGlobe,
  FaLightbulb,
  FaMagic,
  FaProjectDiagram,
  FaRunning,
} from 'react-icons/fa';
import { CAREER_PATHS } from '../data/content';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

const CAREER_ICONS = {
  cube: FaCube,
  environment: FaGlobe,
  animation: FaRunning,
  gears: FaCogs,
  magic: FaMagic,
  building: FaBuilding,
  light: FaLightbulb,
  rig: FaProjectDiagram,
  film: FaFilm,
};

/**
 * Section 4: Career Opportunities
 * Displays career paths across animation, VFX, and game studios.
 */
export default function CareerOpportunities({
  subtitle = 'Build a specialized portfolio and step into high-demand creative roles across films, OTT series, gaming, advertising, and architectural studios.',
  items = CAREER_PATHS,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="careers" className="section" aria-labelledby="careers-heading">
      <div className="container">
        <SectionTitle
          id="careers-heading"
          title="Career Opportunities"
          subtitle={subtitle}
        />

        <div className="careers-grid">
          {items.map((career, idx) => {
            const Icon = CAREER_ICONS[career.iconKey] || FaCube;
            const scopes = career.scope
              .split('•')
              .map((part) => part.trim())
              .filter(Boolean);
            const trackNumber = String(idx + 1).padStart(2, '0');

            return (
              <motion.div
                key={career.id}
                className="careers-item"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{
                  duration: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                  delay: shouldReduceMotion ? 0 : (idx % 3) * 0.035,
                }}
              >
                <GlassCard tilt className="career-card">
                  <div className="career-card__head">
                    <span className="career-card__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="career-card__num" aria-hidden="true">
                      {trackNumber}
                    </span>
                  </div>

                  <h3 className="career-card__title">{career.title}</h3>

                  <div className="career-card__scopes" aria-label={career.scope}>
                    {scopes.map((tag) => (
                      <span key={tag} className="career-card__scope-chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="career-card__desc">{career.description}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
