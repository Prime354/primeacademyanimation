import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaClock,
  FaCogs,
  FaCube,
  FaFilm,
  FaHammer,
  FaLightbulb,
  FaMagic,
  FaPaintBrush,
  FaProjectDiagram,
  FaRunning,
} from 'react-icons/fa';
import {
  ANIMATION_COURSES_TABLE,
  LEARN_MODULES,
  SOFTWARE_TOOLS,
} from '../data/content';
import Button from './Button';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

const MODULE_ICONS = {
  cube: FaCube,
  sculpt: FaHammer,
  brush: FaPaintBrush,
  light: FaLightbulb,
  rig: FaProjectDiagram,
  gears: FaCogs,
  animation: FaRunning,
  vfx: FaMagic,
  film: FaFilm,
};

function getFloatProps(index, shouldReduceMotion) {
  if (shouldReduceMotion) return {};

  // Deterministic pseudo-random motion values per card so each floats organically
  const seed = (index + 1) * 37.43;
  const xAmp = ((Math.sin(seed) + 1) * 4 + 3) * (index % 2 === 0 ? 1 : -1);
  const yAmp = ((Math.cos(seed * 1.3) + 1) * 5 + 5) * (index % 3 === 0 ? -1 : 1);
  const rotAmp = Math.sin(seed * 0.7) * 1.4;
  const duration = 3.8 + (index % 5) * 0.65;
  const delay = (index % 4) * 0.25;

  return {
    animate: {
      x: [0, xAmp, -xAmp * 0.6, 0],
      y: [0, yAmp, -yAmp * 0.75, 0],
      rotate: [0, rotAmp, -rotAmp, 0],
    },
    transition: {
      duration,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  };
}

/**
 * Section 2: Courses & What You Will Learn
 * - Features the 3 Animation Course Tracks (Course, Duration, Course Content)
 * - Displays the 6 core learning modules (Modeling, Character Animation, Rigging, Lighting, Rendering, Software)
 * - Displays the Software Marquee
 */
export default function WhatYouLearn({ onEnquireClick }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="learn" className="section" aria-labelledby="learn-heading">
      <div className="container">
        <SectionTitle
          id="learn-heading"
          title="3D Animation Programs"
          subtitle="Choose your animation track based on your career timeline — from Basic Animation to complete production workflows."
        />

        {/* Course | Duration | Course Content Comparison */}
        <GlassCard className="course-table-card" tilt={false}>
          <div className="course-table-header">
            <h3 className="course-table-title">3D Animation Course Tracks</h3>
            <span className="hero__badge hero__badge--dark">
              Career-Focused Programs
            </span>
          </div>

          {/* Desktop / Tablet Glass Table */}
          <div className="course-table-desktop">
            <table className="course-table">
              <thead>
                <tr>
                  <th scope="col">Course</th>
                  <th scope="col">Duration</th>
                  <th scope="col">Course Content</th>
                  <th scope="col" className="course-table__th-action">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {ANIMATION_COURSES_TABLE.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <div className="course-table__name">{row.course}</div>
                    </td>
                    <td>
                      <span className="course-table__duration">
                        <FaClock aria-hidden="true" />
                        {row.duration}
                      </span>
                    </td>
                    <td className="course-table__content">{row.content}</td>
                    <td className="course-table__td-action">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() =>
                          onEnquireClick(`${row.course} (${row.duration})`)
                        }
                      >
                        Enquire Now
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Course Cards (< 768px) */}
          <div className="course-table-mobile">
            {ANIMATION_COURSES_TABLE.map((row) => (
              <div key={row.id} className="course-mobile-item">
                <div className="course-mobile-item__top">
                  <strong className="course-table__name">{row.course}</strong>
                </div>
                <div className="course-table__duration">
                  <FaClock aria-hidden="true" />
                  <span>Duration: {row.duration}</span>
                </div>
                <p className="course-table__content">{row.content}</p>
                <Button
                  variant="primary"
                  size="sm"
                  fullWidth
                  onClick={() =>
                    onEnquireClick(`${row.course} (${row.duration})`)
                  }
                >
                  Enquire Now
                </Button>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Core Learning Modules Grid */}
        <div style={{ marginTop: '64px' }}>
          <SectionTitle
            id="curriculum-heading"
            title="What You Will Learn"
            subtitle="Master 3D modeling, sculpting, texturing, lighting & rendering, character & mechanical rigging, 3D animation, VFX, and live-action integration."
          />

          <div className="learn-grid">
            {LEARN_MODULES.map((mod, idx) => {
              const IconComponent = MODULE_ICONS[mod.iconKey] || FaCube;
              return (
                <motion.div
                  key={mod.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.38,
                    delay: shouldReduceMotion ? 0 : idx * 0.05,
                  }}
                >
                  <GlassCard className="course-card">
                    <div className="course-card__top">
                      <span className="course-card__icon" aria-hidden="true">
                        <IconComponent />
                      </span>
                      <span className="course-card__badge">{mod.tag}</span>
                    </div>

                    <h3 className="course-card__title">{mod.title}</h3>
                    <p className="course-card__desc">{mod.description}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Tools & Software Covered (Each software shown once in roomy floating glass cards) */}
        <div className="learn-software-wrap" style={{ marginTop: '64px' }}>
          <SectionTitle
            id="software-heading"
            title="Tools & Software Covered"
            subtitle="Get hands-on studio training across 14 industry-standard 3D modeling, animation, sculpting, simulation, compositing, and rendering tools."
          />

          <div className="software-grid" aria-label="Software tools taught">
            {SOFTWARE_TOOLS.map((tool, index) => (
              <motion.div
                key={tool.name}
                className="software-pill glass-light"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -6 }}
                {...getFloatProps(index, shouldReduceMotion)}
              >
                <span className="software-pill__badge">{tool.short}</span>
                <div>
                  <div className="software-pill__name">{tool.name}</div>
                  <div className="software-pill__role">{tool.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
