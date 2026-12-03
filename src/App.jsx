import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import WhatYouLearn from './components/WhatYouLearn';
import Portfolio from './components/Portfolio';
import CareerOpportunities from './components/CareerOpportunities';
import WhyChoose from './components/WhyChoose';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StickyEnquire from './components/StickyEnquire';
export default function App() {
  const [selectedCourse, setSelectedCourse] = useState('');
  const heroNameInputRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const orbRedY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const orbWhiteY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const orbBronzeY = useTransform(scrollYProgress, [0, 1], [0, -100]);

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

      {/* Blurred Floating Ambient Orbs */}
      <div className="ambient-orbs" aria-hidden="true">
        <motion.div
          className="ambient-orb ambient-orb--red"
          style={shouldReduceMotion ? undefined : { y: orbRedY }}
        />
        <motion.div
          className="ambient-orb ambient-orb--white"
          style={shouldReduceMotion ? undefined : { y: orbWhiteY }}
        />
        <motion.div
          className="ambient-orb ambient-orb--bronze"
          style={shouldReduceMotion ? undefined : { y: orbBronzeY }}
        />
        <div className="ambient-orb ambient-orb--red-bottom" />
      </div>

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

        {/* 2. Course Table (Duration & Content) + What You Will Learn */}
        <WhatYouLearn onEnquireClick={(course) => scrollToEnquiry(course)} />

        {/* 3. Student Project Showcase */}
        <Portfolio />

        {/* 4. Career Opportunities */}
        <CareerOpportunities />

        {/* 5. Why Choose Prime Academy? */}
        <WhyChoose onEnquireClick={() => scrollToEnquiry()} />

        {/* Gala Empire Location, Map & Contact */}
        <Contact onEnquireClick={() => scrollToEnquiry()} />
      </main>

      {/* Dark Glass Footer */}
      <Footer />

      {/* Sticky Enquire Now + WhatsApp (Desktop Dock + Mobile Sticky Bottom Bar) */}
      <StickyEnquire onEnquireClick={() => scrollToEnquiry()} />
    </div>
  );
}
