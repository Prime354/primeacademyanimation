import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaBolt,
  FaBoxOpen,
  FaBuilding,
  FaCode,
  FaCube,
  FaFilm,
  FaGamepad,
  FaLayerGroup,
  FaMagic,
  FaPaintBrush,
  FaPalette,
} from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi2';
import { MAIN_COURSES, SHORT_TERM_COURSES } from '../data/content';
import Button from './Button';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

const ICON_MAP = {
  cube: FaCube,
  magic: FaMagic,
  gamepad: FaGamepad,
  palette: FaPalette,
  code: FaCode,
  film: FaFilm,
  building: FaBuilding,
  bolt: FaBolt,
  layers: FaLayerGroup,
  sparkles: HiSparkles,
  box: FaBoxOpen,
  brush: FaPaintBrush,
};

/**
 * Tabbed Courses Section (Main / Short Term) with preselected enquiry scroll.
 */
export default function Courses({ onEnquireCourse }) {
  const [activeTab, setActiveTab] = useState('Main');
  const shouldReduceMotion = useReducedMotion();

  const coursesToShow =
    activeTab === 'Main' ? MAIN_COURSES : SHORT_TERM_COURSES;

  return (
    <section id="courses" className="section" aria-labelledby="courses-heading">
      <div className="container">
        <SectionTitle
          id="courses-heading"
          eyebrow="Career & Skill Programs"
          title="Our Courses"
          subtitle="Choose between full career-oriented programs or focused short-term specializations designed around real production studios."
        />

        <div className="course-tabs" role="tablist" aria-label="Course categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'Main'}
            className={`course-tab ${activeTab === 'Main' ? 'course-tab--active' : ''}`}
            onClick={() => setActiveTab('Main')}
          >
            Main Courses ({MAIN_COURSES.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'Short Term'}
            className={`course-tab ${
              activeTab === 'Short Term' ? 'course-tab--active' : ''
            }`}
            onClick={() => setActiveTab('Short Term')}
          >
            Short Term Courses ({SHORT_TERM_COURSES.length})
          </button>
        </div>

        <motion.div
          key={activeTab}
          className="courses-grid"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {coursesToShow.map((course, idx) => {
            const IconComponent = ICON_MAP[course.iconKey] || FaCube;
            return (
              <motion.div
                key={course.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                }}
              >
                <GlassCard className="course-card">
                  <div className="course-card__top">
                    <span className="course-card__icon" aria-hidden="true">
                      <IconComponent />
                    </span>
                    <span className="course-card__badge">{course.category}</span>
                  </div>

                  <h3 className="course-card__title">{course.title}</h3>
                  <p className="course-card__desc">{course.description}</p>
                  <span className="course-card__duration">{course.duration}</span>

                  <Button
                    variant="primary"
                    size="sm"
                    fullWidth
                    onClick={() => onEnquireCourse(course.title)}
                  >
                    Book Free Demo
                  </Button>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
