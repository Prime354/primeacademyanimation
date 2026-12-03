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
export default function CareerOpportunities() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="careers" className="section" aria-labelledby="careers-heading">
      <div className="container">
        <SectionTitle
          id="careers-heading"
          title="Career Opportunities"
          subtitle="Build a specialized portfolio and step into high-demand creative roles across films, OTT series, gaming, advertising, and architectural studios."
        />

        <div className="why-grid">
          {CAREER_PATHS.map((career, idx) => {
            const Icon = CAREER_ICONS[career.iconKey] || FaCube;
            return (
              <motion.div
                key={career.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.38,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                }}
              >
                <GlassCard className="why-tile">
                  <span className="why-tile__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3 className="why-tile__title">{career.title}</h3>
                  <span className="career-scope-tag">{career.scope}</span>
                  <p className="why-tile__desc">{career.description}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
