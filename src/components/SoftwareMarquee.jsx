import React from 'react';
import { SOFTWARE_TOOLS } from '../data/content';
import SectionTitle from './SectionTitle';

/**
 * Infinite smooth marquee showcasing the 11 industry software tools taught at Prime Academy.
 */
export default function SoftwareMarquee() {
  const repeatedTools = [...SOFTWARE_TOOLS, ...SOFTWARE_TOOLS];

  return (
    <section className="section" aria-labelledby="software-heading">
      <div className="container">
        <SectionTitle
          id="software-heading"
          eyebrow="Industry Pipeline Tools"
          title="Software You Will Master"
          subtitle="Hands-on training on leading 3D, VFX, compositing, editing, design, and real-time game tools."
        />
      </div>

      <div className="marquee-shell" aria-label="Software tools marquee">
        <div className="marquee-track">
          {repeatedTools.map((tool, index) => (
            <div
              key={`${tool.name}-${index}`}
              className="software-pill glass-light"
              aria-hidden={index >= SOFTWARE_TOOLS.length}
            >
              <span className="software-pill__badge">{tool.short}</span>
              <div>
                <div className="software-pill__name">{tool.name}</div>
                <div className="software-pill__role">{tool.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
