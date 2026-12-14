import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import StickyEnquire from './components/StickyEnquire';
import WhatYouLearn, { AnimationPrograms } from './components/WhatYouLearn';
import { BUSINESS_INFO } from './data/content';
import { GAMING_WHATSAPP_URL } from './data/gamingContent';
import { VFX_WHATSAPP_URL } from './data/vfxContent';

const loadWhyChoose = () => import('./components/WhyChoose');
const loadPortfolio = () => import('./components/Portfolio');
const loadAchievements = () => import('./components/Achievements');
const loadCareerOpportunities = () => import('./components/CareerOpportunities');
const loadContact = () => import('./components/Contact');
const loadFooter = () => import('./components/Footer');
const loadGamingLanding = () => import('./components/GamingLanding');
const loadVfxLanding = () => import('./components/VfxLanding');

const WhyChoose = lazy(loadWhyChoose);
const Portfolio = lazy(loadPortfolio);
const Achievements = lazy(loadAchievements);
const CareerOpportunities = lazy(loadCareerOpportunities);
const JourneyCTA = lazy(() => loadWhyChoose().then((m) => ({ default: m.JourneyCTA })));
const Contact = lazy(loadContact);
const Footer = lazy(loadFooter);
const GamingLanding = lazy(loadGamingLanding);
const VfxLanding = lazy(loadVfxLanding);

let prefetchedAll = false;
function warmRouteChunks() {
  if (prefetchedAll) return;
  prefetchedAll = true;
  loadWhyChoose();
  loadPortfolio();
  loadAchievements();
  loadCareerOpportunities();
  loadContact();
  loadFooter();
  loadGamingLanding();
  loadVfxLanding();
}

const ANIMATION_TITLE =
  'Prime Academy | Best Animation Institute in Ahmedabad | Animation, VFX, Multimedia';
const GAMING_TITLE =
  'Prime Academy | Best Game Design & 3D Gaming Institute in Ahmedabad';
const VFX_TITLE =
  'Prime Academy | Best VFX & Visual Effects Institute in Ahmedabad';

function parsePageFromPath(pathname) {
  if (/^\/gaming\/?$/i.test(pathname)) return 'gaming';
  if (/^\/vfx\/?$/i.test(pathname)) return 'vfx';
  return 'animation';
}

function getPageFromLocation() {
  if (typeof window === 'undefined') return 'animation';
  return parsePageFromPath(window.location.pathname);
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
    if (activePage === 'gaming') {
      document.title = GAMING_TITLE;
    } else if (activePage === 'vfx') {
      document.title = VFX_TITLE;
    } else {
      document.title = ANIMATION_TITLE;
    }
  }, [activePage]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(warmRouteChunks, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(warmRouteChunks, 400);
    return () => window.clearTimeout(timer);
  }, []);

  const prefetchPage = (targetPath) => {
    const page = parsePageFromPath(targetPath);
    if (page === 'gaming') {
      loadGamingLanding();
    } else if (page === 'vfx') {
      loadVfxLanding();
    }
  };

  const navigateToPage = (targetPath) => {
    const nextPage = parsePageFromPath(targetPath);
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
    const focusInput = () => {
      heroNameInputRef.current?.focus({ preventScroll: true });
    };
    if (shouldReduceMotion) {
      requestAnimationFrame(focusInput);
    } else {
      window.setTimeout(focusInput, 420);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Sticky Glass Navbar with Enquire Now CTA */}
      <Navbar
        onEnquireClick={() => scrollToEnquiry()}
        activePage={activePage}
        onNavigatePage={navigateToPage}
        onPrefetchPage={prefetchPage}
      />

      {activePage === 'gaming' ? (
        <div key="page-gaming" className="page-transition-fade">
          <Suspense
            fallback={
              <div className="route-loading-fallback" role="status" aria-label="Loading Gaming page">
                <div className="container">
                  <div className="route-loading-card glass-dark">
                    <span className="route-loading-dot" aria-hidden="true" />
                    <span>Loading Game Design &amp; 3D Gaming...</span>
                  </div>
                </div>
              </div>
            }
          >
            <GamingLanding
              selectedCourse={selectedCourse}
              onCourseChange={setSelectedCourse}
              nameInputRef={heroNameInputRef}
              onEnquireClick={(course) => scrollToEnquiry(course)}
              onNavigatePage={navigateToPage}
            />
          </Suspense>
        </div>
      ) : activePage === 'vfx' ? (
        <div key="page-vfx" className="page-transition-fade">
          <Suspense
            fallback={
              <div className="route-loading-fallback" role="status" aria-label="Loading VFX page">
                <div className="container">
                  <div className="route-loading-card glass-dark">
                    <span className="route-loading-dot" aria-hidden="true" />
                    <span>Loading Visual Effects (VFX)...</span>
                  </div>
                </div>
              </div>
            }
          >
            <VfxLanding
              selectedCourse={selectedCourse}
              onCourseChange={setSelectedCourse}
              nameInputRef={heroNameInputRef}
              onEnquireClick={(course) => scrollToEnquiry(course)}
              onNavigatePage={navigateToPage}
            />
          </Suspense>
        </div>
      ) : (
        <div key="page-animation" className="page-transition-fade">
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

            <Suspense fallback={<div className="section-loading-spacer" aria-hidden="true" />}>
              {/* 2. Why Choose Prime Academy? */}
              <WhyChoose />

              {/* 3. Student Work Gallery */}
              <Portfolio />

              {/* Student Achievements & Certifications */}
              <Achievements />

              {/* 4. What You Will Learn */}
              <WhatYouLearn />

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
          </Suspense>
        </div>
      )}

      {/* Viewport-Fixed Enquire Now + WhatsApp + Motivational Loop Music (Shared Across Animation, Gaming & VFX) */}
      <StickyEnquire
        onEnquireClick={() => scrollToEnquiry()}
        whatsappUrl={
          activePage === 'gaming'
            ? GAMING_WHATSAPP_URL
            : activePage === 'vfx'
              ? VFX_WHATSAPP_URL
              : BUSINESS_INFO.whatsappUrl
        }
      />
      </div>
    </MotionConfig>
  );
}
