import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { STATS_DATA } from '../data/content';

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    shouldReduceMotion ? value : 0
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) return;

    const controls = animate(0, value, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, value, shouldReduceMotion]);

  return (
    <span ref={ref}>
      {displayValue.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

/**
 * Dark-glass stats bar with animated scroll-triggered counters.
 */
export default function Stats() {
  return (
    <section className="stats-section" aria-label="Prime Academy key statistics">
      <div className="container">
        <div className="stats-bar glass-dark">
          {STATS_DATA.map((stat) => (
            <div key={stat.id} className="stat-item">
              <div className="stat-item__value">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="stat-item__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
