import React from 'react';
import {
  GAMING_CAREER_PATHS,
  GAMING_COURSES_TABLE,
  GAMING_FORM_COURSE_OPTIONS,
  GAMING_GOOGLE_REVIEWS,
  GAMING_HERO_DATA,
  GAMING_LEARN_MODULES,
  GAMING_PORTFOLIO_ITEMS,
  GAMING_SECTION_COPY,
  GAMING_SOFTWARE_TOOLS,
  GAMING_WHATSAPP_URL,
} from '../data/gamingContent';
import Achievements from './Achievements';
import CareerOpportunities from './CareerOpportunities';
import Contact from './Contact';
import Footer from './Footer';
import Hero from './Hero';
import Portfolio from './Portfolio';
import Stats from './Stats';
import StickyEnquire from './StickyEnquire';
import gameCourseTracksDesktopImg from '../assets/visuals/game-course-tracks-desktop.webp';
import gameCourseTracksMobileImg from '../assets/visuals/game-course-tracks-mobile.webp';
import WhatYouLearn, { AnimationPrograms, ToolsCovered } from './WhatYouLearn';
import WhyChoose, { JourneyCTA } from './WhyChoose';

/**
 * Gaming Landing Page (/gaming)
 * Uses the exact same layout, sections, visual rules, and interactions
 * as the 3D Animation landing page with Gaming & Game Design content.
 */
export default function GamingLanding({
  selectedCourse,
  onCourseChange,
  nameInputRef,
  onEnquireClick,
  onNavigatePage,
}) {
  return (
    <>
      <main id="main-content" className="main-content">
        {/* 1. Hero Section + Starting Enquire Now Form */}
        <Hero
          selectedCourse={selectedCourse}
          onCourseChange={onCourseChange}
          nameInputRef={nameInputRef}
          heroData={GAMING_HERO_DATA}
          courseOptions={GAMING_FORM_COURSE_OPTIONS}
          whatsappUrl={GAMING_WHATSAPP_URL}
          leadSource={GAMING_HERO_DATA.leadSource}
          sheetName="Gaming"
          selectPlaceholder={GAMING_HERO_DATA.selectPlaceholder}
          visualPills={GAMING_HERO_DATA.visualPills}
        />

        {/* Highlight Stats Bar */}
        <Stats />

        {/* 1. Game Design & 3D Gaming Programs */}
        <AnimationPrograms
          onEnquireClick={onEnquireClick}
          title={GAMING_SECTION_COPY.programs.title}
          subtitle={GAMING_SECTION_COPY.programs.subtitle}
          tableTitle={GAMING_SECTION_COPY.programs.tableTitle}
          badge={GAMING_SECTION_COPY.programs.badge}
          courses={GAMING_COURSES_TABLE}
          desktopBgImg={gameCourseTracksDesktopImg}
          mobileBgImg={gameCourseTracksMobileImg}
        />

        {/* 2. Why Choose Prime Academy? */}
        <WhyChoose
          subtitle={GAMING_SECTION_COPY.whyChoose.subtitle}
          items={GAMING_SECTION_COPY.whyChoose.items}
        />

        {/* 3. Student Work Gallery */}
        <Portfolio
          subtitle={GAMING_SECTION_COPY.portfolio.subtitle}
          items={GAMING_PORTFOLIO_ITEMS}
        />

        {/* Student Achievements & Certifications */}
        <Achievements reviews={GAMING_GOOGLE_REVIEWS.items} />

        {/* 4. What You Will Learn */}
        <WhatYouLearn
          title={GAMING_SECTION_COPY.learn.title}
          subtitle={GAMING_SECTION_COPY.learn.subtitle}
          modules={GAMING_LEARN_MODULES}
        />

        {/* 5. Tools & Software Covered */}
        <ToolsCovered
          title={GAMING_SECTION_COPY.tools.title}
          subtitle={GAMING_SECTION_COPY.tools.subtitle}
          tools={GAMING_SOFTWARE_TOOLS}
        />

        {/* 6. Career Opportunities */}
        <CareerOpportunities
          subtitle={GAMING_SECTION_COPY.careers.subtitle}
          items={GAMING_CAREER_PATHS}
        />

        {/* 7. Start Your Gaming Journey Today */}
        <JourneyCTA
          onEnquireClick={() => onEnquireClick()}
          title={GAMING_SECTION_COPY.journeyCta.title}
          subtitle={GAMING_SECTION_COPY.journeyCta.subtitle}
        />

        {/* 8. Contact & Campus Location */}
        <Contact
          onEnquireClick={() => onEnquireClick()}
          introText={GAMING_SECTION_COPY.contact.intro}
        />
      </main>

      {/* Dark Glass Footer */}
      <Footer activePage="gaming" onNavigatePage={onNavigatePage} />

      {/* Sticky Enquire Now + WhatsApp */}
      <StickyEnquire
        onEnquireClick={() => onEnquireClick()}
        whatsappUrl={GAMING_WHATSAPP_URL}
      />
    </>
  );
}
