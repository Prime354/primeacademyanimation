import React from 'react';
import {
  VFX_CAREER_PATHS,
  VFX_COURSES_TABLE,
  VFX_FORM_COURSE_OPTIONS,
  VFX_GOOGLE_REVIEWS,
  VFX_HERO_DATA,
  VFX_LEARN_MODULES,
  VFX_PORTFOLIO_ITEMS,
  VFX_SECTION_COPY,
  VFX_SOFTWARE_TOOLS,
  VFX_WHATSAPP_URL,
} from '../data/vfxContent';
import Achievements from './Achievements';
import CareerOpportunities from './CareerOpportunities';
import Contact from './Contact';
import Footer from './Footer';
import Hero from './Hero';
import Portfolio from './Portfolio';
import Stats from './Stats';
import vfxCourseTracksDesktopImg from '../assets/visuals/vfx-course-tracks-desktop.webp';
import vfxCourseTracksMobileImg from '../assets/visuals/vfx-course-tracks-mobile.webp';
import WhatYouLearn, { AnimationPrograms, ToolsCovered } from './WhatYouLearn';
import WhyChoose, { JourneyCTA } from './WhyChoose';

/**
 * VFX Landing Page (/vfx)
 * Uses the exact same layout, sections, visual rules, and interactions
 * as the 3D Animation & Gaming landing pages with Visual Effects (VFX) content.
 */
export default function VfxLanding({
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
          heroData={VFX_HERO_DATA}
          courseOptions={VFX_FORM_COURSE_OPTIONS}
          whatsappUrl={VFX_WHATSAPP_URL}
          leadSource={VFX_HERO_DATA.leadSource}
          sheetName="VFX"
          selectPlaceholder={VFX_HERO_DATA.selectPlaceholder}
          visualPills={VFX_HERO_DATA.visualPills}
        />

        {/* Highlight Stats Bar */}
        <Stats />

        {/* 1. VFX & Visual Effects Programs */}
        <AnimationPrograms
          onEnquireClick={onEnquireClick}
          title={VFX_SECTION_COPY.programs.title}
          subtitle={VFX_SECTION_COPY.programs.subtitle}
          tableTitle={VFX_SECTION_COPY.programs.tableTitle}
          badge={VFX_SECTION_COPY.programs.badge}
          courses={VFX_COURSES_TABLE}
          desktopBgImg={vfxCourseTracksDesktopImg}
          mobileBgImg={vfxCourseTracksMobileImg}
        />

        {/* 2. Why Choose Prime Academy? */}
        <WhyChoose
          subtitle={VFX_SECTION_COPY.whyChoose.subtitle}
          items={VFX_SECTION_COPY.whyChoose.items}
        />

        {/* 3. Student Work Gallery */}
        <Portfolio
          subtitle={VFX_SECTION_COPY.portfolio.subtitle}
          items={VFX_PORTFOLIO_ITEMS}
        />

        {/* Student Achievements & Certifications */}
        <Achievements reviews={VFX_GOOGLE_REVIEWS.items} />

        {/* 4. What You Will Learn */}
        <WhatYouLearn
          title={VFX_SECTION_COPY.learn.title}
          subtitle={VFX_SECTION_COPY.learn.subtitle}
          modules={VFX_LEARN_MODULES}
        />

        {/* 5. Tools & Software Covered */}
        <ToolsCovered
          title={VFX_SECTION_COPY.tools.title}
          subtitle={VFX_SECTION_COPY.tools.subtitle}
          tools={VFX_SOFTWARE_TOOLS}
        />

        {/* 6. Career Opportunities */}
        <CareerOpportunities
          subtitle={VFX_SECTION_COPY.careers.subtitle}
          items={VFX_CAREER_PATHS}
        />

        {/* 7. Start Your VFX Journey Today */}
        <JourneyCTA
          onEnquireClick={() => onEnquireClick()}
          title={VFX_SECTION_COPY.journeyCta.title}
          subtitle={VFX_SECTION_COPY.journeyCta.subtitle}
        />

        {/* 8. Contact & Campus Location */}
        <Contact
          onEnquireClick={() => onEnquireClick()}
          introText={VFX_SECTION_COPY.contact.intro}
        />
      </main>

      {/* Dark Glass Footer */}
      <Footer activePage="vfx" onNavigatePage={onNavigatePage} />
    </>
  );
}
