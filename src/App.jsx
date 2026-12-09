import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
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
const GamingLanding = lazy(() => import('./components/GamingLanding'));

const ANIMATION_TITLE =
  'Prime Academy | Best Animation Institute in Ahmedabad | Animation, VFX, Multimedia';
const GAMING_TITLE =
  'Prime Academy | Best Game Design & 3D Gaming Institute in Ahmedabad';

function getPageFromLocation() {
  if (typeof window === 'undefined') return 'animation';
  return /^\/gaming\/?$/i.test(window.location.pathname) ? 'gaming' : 'animation';
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromLocation);
  const [selectedCourse, setSelectedCourse] = useState('');
  const heroNameInputRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onPopState = () => {
      setActivePage(getPageFromLocation());
      setSelectedCourse('');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = activePage === 'gaming' ? GAMING_TITLE : ANIMATION_TITLE;
  }, [activePage]);

  const navigateToPage = (targetPath) => {
    const nextPage = /^\/gaming\/?$/i.test(targetPath) ? 'gaming' : 'animation';
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActivePage(nextPage);
    setSelectedCourse('');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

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
      <Navbar
        onEnquireClick={() => scrollToEnquiry()}
        activePage={activePage}
        onNavigatePage={navigateToPage}
      />

      {activePage === 'gaming' ? (
        <Suspense fallback={null}>
          <GamingLanding
            selectedCourse={selectedCourse}
            onCourseChange={setSelectedCourse}
            nameInputRef={heroNameInputRef}
            onEnquireClick={(course) => scrollToEnquiry(course)}
            onNavigatePage={navigateToPage}
          />
        </Suspense>
      ) : (
        <>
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
            <Footer activePage="animation" onNavigatePage={navigateToPage} />

            {/* Sticky Enquire Now + WhatsApp (Desktop Dock + Mobile Sticky Bottom Bar) */}
            <StickyEnquire onEnquireClick={() => scrollToEnquiry()} />
          </Suspense>
        </>
      )}
    </div>
  );
}
