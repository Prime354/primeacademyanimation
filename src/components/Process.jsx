import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/content';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

/**
 * 4-Step Learning Process timeline joined by Prime Red stripe.
 */
export default function Process() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section" aria-labelledby="process-heading">
      <div className="container">
        <SectionTitle
          id="process-heading"
          eyebrow="Your Studio Roadmap"
          title="Learning Process"
          subtitle="A proven 4-stage training method from first sketch to final studio placement."
        />

        <div className="process-track">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.4,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
              }}
            >
              <GlassCard className="process-step">
                <span className="process-step__num">{item.step}</span>
                <h3 className="process-step__title">{item.title}</h3>
                <span className="process-step__sub">{item.subtitle}</span>
                <p className="process-step__desc">{item.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
