import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaBug,
  FaClock,
  FaCogs,
  FaCompass,
  FaCube,
  FaDesktop,
  FaFilm,
  FaGamepad,
  FaGlobe,
  FaHammer,
  FaLightbulb,
  FaMagic,
  FaPaintBrush,
  FaProjectDiagram,
  FaRunning,
  FaVolumeUp,
} from 'react-icons/fa';
import {
  ANIMATION_COURSES_TABLE,
  LEARN_MODULES,
  SOFTWARE_TOOLS,
} from '../data/content';
import courseTracksDesktopImg from '../assets/visuals/course-tracks-desktop.webp';
import courseTracksMobileImg from '../assets/visuals/course-tracks-mobile.webp';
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
  gamepad: FaGamepad,
  compass: FaCompass,
  globe: FaGlobe,
  volume: FaVolumeUp,
  bug: FaBug,
  desktop: FaDesktop,
};

/**
 * 3D Animation Programs (Course | Duration | Course Content)
 */
export function AnimationPrograms({
  onEnquireClick,
  title = '3D Animation Programs',
  subtitle = 'Choose your animation track based on your career timeline — from Basic Animation to complete production workflows.',
  tableTitle = '3D Animation Course Tracks',
  badge = 'Career-Focused Programs',
  courses = ANIMATION_COURSES_TABLE,
  desktopBgImg = courseTracksDesktopImg,
  mobileBgImg = courseTracksMobileImg,
}) {
  return (
    <section id="learn" className="section" aria-labelledby="learn-heading">
      <div className="container">
        <SectionTitle
          id="learn-heading"
          title={title}
          subtitle={subtitle}
        />

        {/* Course | Duration | Course Content Comparison */}
        <GlassCard className="course-table-card course-table-card--with-bg" tilt={false}>
          <div className="course-table-card__bg" aria-hidden="true">
            <picture>
              <source media="(max-width: 767px)" srcSet={mobileBgImg} />
              <img src={desktopBgImg} alt="" loading="lazy" decoding="async" fetchPriority="low" />
            </picture>
          </div>

          <div className="course-table-card__inner">
            <div className="course-table-header">
              <h3 className="course-table-title">{tableTitle}</h3>
              <span className="hero__badge hero__badge--dark">
                {badge}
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
                  {courses.map((row) => (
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
                          Book Free Demo
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Course Cards (< 768px) */}
            <div className="course-table-mobile">
              {courses.map((row) => (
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
                    Book Free Demo
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

/**
 * What You Will Learn — 9 Core Production Modules & 3D Pipeline Visual
 */
export default function WhatYouLearn({
  title = 'What You Will Learn',
  subtitle = 'Master 3D modeling, sculpting, texturing, lighting & rendering, character & mechanical rigging, 3D animation, VFX, and live-action integration.',
  modules = LEARN_MODULES,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="curriculum"
      className="section"
      aria-labelledby="curriculum-heading"
    >
      <div className="container">
        <SectionTitle
          id="curriculum-heading"
          title={title}
          subtitle={subtitle}
        />

        <div className="learn-grid">
          {modules.map((mod, idx) => {
            const IconComponent = MODULE_ICONS[mod.iconKey] || FaCube;
            return (
              <motion.div
                key={mod.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{
                  duration: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                  delay: shouldReduceMotion ? 0 : (idx % 3) * 0.035,
                }}
              >
                <GlassCard className="course-card course-card--with-bg">
                  {mod.image && (
                    <div className="course-card__bg" aria-hidden="true">
                      <img src={mod.image} alt="" loading="lazy" decoding="async" />
                    </div>
                  )}

                  <div className="course-card__body">
                    <div className="course-card__top">
                      <span className="course-card__icon" aria-hidden="true">
                        <IconComponent />
                      </span>
                      <span className="course-card__badge">{mod.tag}</span>
                    </div>

                    <h3 className="course-card__title">{mod.title}</h3>
                    <p className="course-card__desc">{mod.description}</p>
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
 * Tools & Software Covered — Course-Specific Industry Tools Grid
 */
export function ToolsCovered({
  title = 'Tools & Software Covered',
  subtitle = 'Get hands-on studio training across 16 industry-standard 2D design, 3D modeling, animation, sculpting, simulation, audio, editing, and rendering tools.',
  tools = SOFTWARE_TOOLS,
}) {
  return (
    <section id="software" className="section" aria-labelledby="software-heading">
      <div className="container">
        <div className="learn-software-wrap">
          <SectionTitle
            id="software-heading"
            title={title}
            subtitle={subtitle}
          />

          <div className="software-grid" aria-label="Software tools taught">
            {tools.map((tool) => (
              <div key={tool.name} className="software-pill glass-light">
                {tool.icons?.length ? (
                  <span className="software-pill__badges" aria-hidden="true">
                    {tool.icons.map((iconSrc, index) => (
                      <span
                        key={`${tool.name}-icon-${index}`}
                        className="software-pill__badge software-pill__badge--pair"
                      >
                        <img
                          src={iconSrc}
                          alt=""
                          className="software-pill__icon"
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                    ))}
                  </span>
                ) : (
                  <span className="software-pill__badge" aria-hidden="true">
                    {tool.icon ? (
                      <img
                        src={tool.icon}
                        alt=""
                        className="software-pill__icon"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      tool.short
                    )}
                  </span>
                )}
                <div>
                  <div className="software-pill__name">{tool.name}</div>
                  <div className="software-pill__role">{tool.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
