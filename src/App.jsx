import React, { Suspense, lazy, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import WhatYouLearn, {
  AnimationPrograms,
  ToolsCovered,
} from './components/WhatYouLearn';

const WhyChoose = lazy(() => import('./components/WhyChoose'));
const Portfolio = lazy(() => import('./components/Portfolio'));
const Achievements = lazy(() => import('./components/Achievements'));
const CareerOpportunities = lazy(() => import('./components/CareerOpportunities'));
const JourneyCTA = lazy(() =>
  import('./components/WhyChoose').then((m) => ({ default: m.JourneyCTA }))
);
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const StickyEnquire = lazy(() => import('./components/StickyEnquire'));
export default function App() {
  const [selectedCourse, setSelectedCourse] = useState('');
  const heroNameInputRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const scrollToEnquiry = (courseTitle) => {
    if (typeof courseTitle === 'string' && courseTitle.trim()) {
      setSelectedCourse(courseTitle);
    }
    const targetEl =
      document.getElementById('hero-enquiry') || document.getElementById('home');
    if (targetEl) {
      targetEl.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
    setTimeout(() => {
      heroNameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Sticky Glass Navbar with Enquire Now CTA */}
      <Navbar onEnquireClick={() => scrollToEnquiry()} />

      <main id="main-content" className="main-content">
        {/* 1. Hero Section + Starting Enquire Now Form */}
        <Hero
          selectedCourse={selectedCourse}
          onCourseChange={setSelectedCourse}
          nameInputRef={heroNameInputRef}
        />

        {/* Highlight Stats Bar */}
        <Stats />

        {/* 1. 3D Animation Programs */}
        <AnimationPrograms onEnquireClick={(course) => scrollToEnquiry(course)} />

        <Suspense fallback={null}>
          {/* 2. Why Choose Prime Academy? */}
          <WhyChoose />

          {/* 3. Student Work Gallery */}
          <Portfolio />

          {/* Student Achievements & Certifications */}
          <Achievements />

          {/* 4. What You Will Learn */}
          <WhatYouLearn />

          {/* 5. Tools & Software Covered */}
          <ToolsCovered />

          {/* 6. Career Opportunities */}
          <CareerOpportunities />

          {/* 7. Start Your 3D Animation Journey Today */}
          <JourneyCTA onEnquireClick={() => scrollToEnquiry()} />

          {/* 8. Contact & Campus Location */}
          <Contact onEnquireClick={() => scrollToEnquiry()} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        {/* Dark Glass Footer */}
        <Footer />

        {/* Sticky Enquire Now + WhatsApp (Desktop Dock + Mobile Sticky Bottom Bar) */}
        <StickyEnquire onEnquireClick={() => scrollToEnquiry()} />
      </Suspense>
    </div>
  );
}
