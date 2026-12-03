import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FACULTY_DATA } from '../data/content';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

/**
 * Faculty glass cards (placeholder mentors in src/data/content.js).
 */
export default function Faculty() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="faculty" className="section" aria-labelledby="faculty-heading">
      <div className="container">
        <SectionTitle
          id="faculty-heading"
          eyebrow="Mentors & Instructors"
          title="Meet Our Faculty"
          subtitle="Learn from dedicated mentors guiding every student from fundamentals to production-ready reels."
        />

        <div className="faculty-grid">
          {FACULTY_DATA.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: shouldReduceMotion ? 0 : idx * 0.06,
              }}
            >
              <GlassCard className="faculty-card">
                <div className="faculty-card__avatar" aria-hidden="true">
                  {member.initials}
                </div>
                <h3 className="faculty-card__name">{member.name}</h3>
                <p className="faculty-card__role">{member.role}</p>
                <p className="faculty-card__exp">{member.experience}</p>
                <span className="faculty-card__spec">{member.specialty}</span>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
