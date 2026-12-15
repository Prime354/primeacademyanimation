import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaAward,
  FaCheckCircle,
  FaCogs,
  FaCube,
  FaFilm,
  FaGamepad,
  FaInstagram,
  FaLightbulb,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from 'react-icons/fa';
import { MdAnimation } from 'react-icons/md';
import {
  BUSINESS_INFO,
  FORM_COURSE_OPTIONS,
  GOOGLE_SHEETS_LEADS_URL,
  HERO_DATA,
} from '../data/content';
import Button from './Button';
import GlassCard from './GlassCard';

const HERO_PILL_ICONS = {
  cube: FaCube,
  animation: MdAnimation,
  light: FaLightbulb,
  film: FaFilm,
  gamepad: FaGamepad,
  gears: FaCogs,
};

const DEFAULT_VISUAL_PILLS = [
  { iconKey: 'cube', label: '3D Modeling' },
  { iconKey: 'animation', label: 'Character Animation' },
  { iconKey: 'light', label: 'Lighting & Render' },
  { iconKey: 'film', label: 'Animation Creative Reel' },
];

/**
 * Section 1: Hero Section
 * Left: Powerful headline, animation visuals, and course intro.
 * Right: Starting "Enquire Now" form (just Name, Number, Course).
 */
export default function Hero({
  selectedCourse,
  onCourseChange,
  nameInputRef,
  heroData = HERO_DATA,
  courseOptions = FORM_COURSE_OPTIONS,
  whatsappUrl = BUSINESS_INFO.whatsappUrl,
  leadSource = 'Hero Enquiry Form',
  sheetName = 'Animation',
  selectPlaceholder = 'Choose an Animation Program',
  visualPills = DEFAULT_VISUAL_PILLS,
}) {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: selectedCourse || '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      course: selectedCourse || '',
    }));
    if (selectedCourse) {
      setErrors((prev) => ({ ...prev, course: undefined }));
      setSubmitted(false);
    }
  }, [selectedCourse, courseOptions]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const cleanPhone = formData.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{10,14}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!formData.course) {
      nextErrors.course = 'Please select a course.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'course' && onCourseChange) {
      onCourseChange(value);
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) setSubmitError('');
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setSubmitError(
        'You appear to be offline. Please check your internet connection or call/WhatsApp us.'
      );
      return;
    }

    setSubmitError('');

    const submittedCourse = formData.course;
    const payload = JSON.stringify({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      course: submittedCourse,
      source: leadSource,
      sheetName,
      submittedAt: new Date().toISOString(),
    });

    // Show confirmation immediately while delivering lead in the background
    setSubmitted(true);
    setFormData((prev) => ({
      ...prev,
      name: '',
      phone: '',
    }));

    fetch(GOOGLE_SHEETS_LEADS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: payload,
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }
        let isSuccess = true;
        try {
          const result = await response.json();
          if (result && result.ok === false) {
            isSuccess = false;
            console.error('Prime Academy Lead Webhook Error:', result.error);
          }
        } catch (_) {
          // Non-JSON 2xx response from Apps Script
        }
        if (
          isSuccess &&
          typeof window !== 'undefined' &&
          typeof window.pushPrimeAcademyLead === 'function'
        ) {
          window.pushPrimeAcademyLead({
            form_name: 'Admission Enquiry',
            form_id: 'admission_enquiry',
            course_name: submittedCourse || 'Not Specified',
          });
        }
      })
      .catch((err) => {
        console.error('Prime Academy Lead Submission Error:', err);
        if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
          const blob = new Blob([payload], { type: 'text/plain;charset=utf-8' });
          navigator.sendBeacon(GOOGLE_SHEETS_LEADS_URL, blob);
        }
      });
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero__grid">
          {/* Top-Left (Mobile Order 1): Badge & Big Animation Headline */}
          <motion.div
            className="hero__intro-head"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <div className="hero__badges">
              <span
                className="hero__badge hero__badge--red"
                title={BUSINESS_INFO.awardBadge}
              >
                <FaAward aria-hidden="true" />
                {heroData.badges[0]}
              </span>
            </div>

            <h1 className="hero__title">{heroData.title}</h1>

            <div className="speed-stripes speed-stripes--wide" aria-hidden="true">
              <span />
              <span />
            </div>
          </motion.div>

          {/* Bottom-Left (Mobile Order 3): Course Intro, Visual Pills, Actions & Highlights */}
          <motion.div
            className="hero__intro-body"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          >
            <p className="hero__subtitle">{heroData.subtitle}</p>

            {/* Compact Visual Pipeline Pills */}
            <div className="hero__visual-strip" aria-label="Skills overview">
              {visualPills.map((pill) => {
                const PillIcon = HERO_PILL_ICONS[pill.iconKey] || FaCube;
                return (
                  <span key={pill.label} className="hero__visual-pill glass-light">
                    <PillIcon aria-hidden="true" /> {pill.label}
                  </span>
                );
              })}
            </div>

            <div className="hero__actions">
              <Button
                variant="secondary"
                className="hero__call-cta"
                href={`tel:${BUSINESS_INFO.phones[0].raw}`}
              >
                <FaPhoneAlt aria-hidden="true" />
                {heroData.secondaryCta}
              </Button>
              <Button variant="primary" href="#learn">
                View Course Durations
              </Button>
            </div>

            <ul className="hero__highlights">
              {heroData.highlights.map((item) => (
                <li key={item}>
                  <FaCheckCircle aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column (Mobile Order 2 — Right under Big Heading): "Enquire Now" Form */}
          <motion.div
            id="hero-enquiry"
            className="hero__form-wrap"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <GlassCard className="hero__enquiry-card" tilt={false}>
              {submitted ? (
                <div className="form-success" role="status" aria-live="polite">
                  <FaCheckCircle
                    className="form-success__icon"
                    aria-hidden="true"
                  />
                  <div className="form-success__title">
                    Enquiry Submitted Successfully!
                  </div>
                  <p className="form-success__text">
                    Thank you for connecting with Prime Academy. Our counselor will call you shortly with course &amp; free demo details.
                  </p>

                  <div className="form-success__actions">
                    <a
                      href={BUSINESS_INFO.branches[0].mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="form-success__link form-success__link--location"
                      aria-label="Open Gala Empire location on Google Maps"
                    >
                      <FaMapMarkerAlt aria-hidden="true" />
                      <span>Location</span>
                    </a>
                    <a
                      href={BUSINESS_INFO.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="form-success__link form-success__link--insta"
                      aria-label="Visit Prime Academy on Instagram"
                    >
                      <FaInstagram aria-hidden="true" />
                      <span>Instagram</span>
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="form-success__link form-success__link--wa"
                      aria-label="Chat with Prime Academy on WhatsApp"
                    >
                      <FaWhatsapp aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <div className="hero__stage-header" style={{ justifyContent: 'flex-end' }}>
                    <div className="speed-stripes" aria-hidden="true">
                      <span />
                      <span />
                    </div>
                  </div>

                  <h2 className="hero__enquiry-title">Book Free Demo</h2>
                  <p className="hero__enquiry-sub">
                    Get syllabus, batch timings &amp; career guidance from our admissions team.
                  </p>

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="form-grid">
                      <div className="form-field">
                        <label htmlFor="hero-name" className="form-label">
                          Your Name *
                        </label>
                        <input
                          ref={nameInputRef}
                          id="hero-name"
                          name="name"
                          type="text"
                          className="form-input"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.name)}
                          required
                        />
                        {errors.name && (
                          <span className="form-error">{errors.name}</span>
                        )}
                      </div>

                      <div className="form-field">
                        <label htmlFor="hero-phone" className="form-label">
                          Phone Number *
                        </label>
                        <input
                          id="hero-phone"
                          name="phone"
                          type="tel"
                          className="form-input"
                          placeholder="+91 98XXX XXXXX"
                          value={formData.phone}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.phone)}
                          required
                        />
                        {errors.phone && (
                          <span className="form-error">{errors.phone}</span>
                        )}
                      </div>

                      <div className="form-field">
                        <label htmlFor="hero-course" className="form-label">
                          Select Course *
                        </label>
                        <select
                          id="hero-course"
                          name="course"
                          className={`form-select ${!formData.course ? 'form-select--placeholder' : ''
                            }`}
                          value={formData.course}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.course)}
                          required
                        >
                          <option value="" disabled>
                            {selectPlaceholder}
                          </option>
                          {courseOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        {errors.course && (
                          <span className="form-error">{errors.course}</span>
                        )}
                      </div>

                      {submitError && (
                        <div className="form-error" role="alert">
                          {submitError}
                        </div>
                      )}

                      <Button type="submit" variant="primary" fullWidth>
                        Book Free Demo
                      </Button>
                    </div>
                  </form>
                </>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
