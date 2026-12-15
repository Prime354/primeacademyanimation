import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FaPhoneAlt } from 'react-icons/fa';
import { HiBars3, HiXMark, HiChevronRight } from 'react-icons/hi2';
import primeLogo from '../assets/prime-logo.webp';
import { BUSINESS_INFO } from '../data/content';
import Button from './Button';

const SECTION_NAV_LINKS = [
  { label: 'Why Prime', href: '#why-prime' },
  { label: 'Location', href: '#contact' },
];

/**
 * Sticky dark-glass navbar with logo pill, 3D Animation / 3D Gaming / Why Prime / Location links, and Enquire Now CTA.
 */
export default function Navbar({
  onEnquireClick,
  activePage = 'animation',
  onNavigatePage,
  onPrefetchPage,
}) {
  const [activeHref, setActiveHref] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isGaming = activePage === 'gaming';
  const isVfx = activePage === 'vfx';
  const isAnimation = activePage === 'animation';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', ...SECTION_NAV_LINKS.map((item) => item.href.replace('#', ''))];
    const observers = [];
    const observed = new Set();

    const attachSections = () => {
      sectionIds.forEach((id) => {
        if (observed.has(id)) return;
        const el = document.getElementById(id);
        if (!el) return;
        observed.add(id);
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveHref(id === 'home' ? '' : `#${id}`);
              }
            });
          },
          { rootMargin: '-35% 0px -55% 0px' }
        );
        observer.observe(el);
        observers.push(observer);
      });
    };

    attachSections();

    let mutationObserver = null;
    if (observed.size < sectionIds.length) {
      const rootEl = document.getElementById('root') || document.body;
      mutationObserver = new MutationObserver(() => {
        attachSections();
        if (observed.size >= sectionIds.length && mutationObserver) {
          mutationObserver.disconnect();
          mutationObserver = null;
        }
      });
      mutationObserver.observe(rootEl, { childList: true, subtree: true });
    }

    return () => {
      observers.forEach((observer) => observer.disconnect());
      if (mutationObserver) mutationObserver.disconnect();
    };
  }, [activePage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href) => {
    setActiveHref(href === '#home' ? '' : href);
    setMobileOpen(false);
  };

  const handlePageLinkClick = (e, path) => {
    setMobileOpen(false);
    setActiveHref('');
    if (onNavigatePage) {
      e.preventDefault();
      onNavigatePage(path);
    }
  };

  return (
    <>
      <div className={`navbar-wrap ${scrolled ? 'navbar-wrap--scrolled' : ''}`}>
        <div className="container">
          <nav className="navbar glass-dark" aria-label="Main navigation">
            <a
              href="#home"
              className="navbar__logo-pill"
              aria-label={`${BUSINESS_INFO.name} Home`}
              onClick={() => handleLinkClick('#home')}
            >
              <img
                src={primeLogo}
                alt={`${BUSINESS_INFO.name} — ${BUSINESS_INFO.tagline}`}
                className="navbar__logo-img"
                decoding="async"
                fetchPriority="high"
              />
            </a>

            <ul className="navbar__links">
              <li>
                <a
                  href="/"
                  className={`navbar__link ${isAnimation ? 'navbar__link--active' : ''}`}
                  aria-current={isAnimation ? 'page' : undefined}
                  onClick={(e) => handlePageLinkClick(e, '/')}
                >
                  <span>3D Animation</span>
                  {isAnimation && !activeHref && (
                    <motion.span
                      layoutId="navbar-underline"
                      className="navbar__underline"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 30 }
                      }
                    />
                  )}
                </a>
              </li>

              <li>
                <a
                  href="/gaming"
                  className={`navbar__link ${isGaming ? 'navbar__link--active' : ''}`}
                  aria-current={isGaming ? 'page' : undefined}
                  onMouseEnter={() => onPrefetchPage?.('/gaming')}
                  onFocus={() => onPrefetchPage?.('/gaming')}
                  onTouchStart={() => onPrefetchPage?.('/gaming')}
                  onClick={(e) => handlePageLinkClick(e, '/gaming')}
                >
                  <span>3D Gaming</span>
                  {isGaming && !activeHref && (
                    <motion.span
                      layoutId="navbar-underline"
                      className="navbar__underline"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 30 }
                      }
                    />
                  )}
                </a>
              </li>

              <li>
                <a
                  href="/vfx"
                  className={`navbar__link ${isVfx ? 'navbar__link--active' : ''}`}
                  aria-current={isVfx ? 'page' : undefined}
                  onMouseEnter={() => onPrefetchPage?.('/vfx')}
                  onFocus={() => onPrefetchPage?.('/vfx')}
                  onTouchStart={() => onPrefetchPage?.('/vfx')}
                  onClick={(e) => handlePageLinkClick(e, '/vfx')}
                >
                  <span>VFX</span>
                  {isVfx && !activeHref && (
                    <motion.span
                      layoutId="navbar-underline"
                      className="navbar__underline"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 30 }
                      }
                    />
                  )}
                </a>
              </li>

              {SECTION_NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                      onClick={() => handleLinkClick(link.href)}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-underline"
                          className="navbar__underline"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 360, damping: 30 }
                          }
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="navbar__actions">
              <Button
                variant="primary"
                size="sm"
                className="navbar__cta-desktop"
                onClick={onEnquireClick}
              >
                Book Free Demo
              </Button>

              <a
                href={`tel:${BUSINESS_INFO.phones[0].raw}`}
                className="navbar__call-desktop"
                aria-label={`Call ${BUSINESS_INFO.phones[0].display}`}
              >
                <FaPhoneAlt aria-hidden="true" />
                <span>9033222499</span>
              </a>

              <button
                type="button"
                className="navbar__menu-btn"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMobileOpen(true)}
              >
                <HiBars3 aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              className="mobile-drawer glass-dark"
              aria-label="Mobile navigation"
              initial={shouldReduceMotion ? { x: 0 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
              <div className="mobile-drawer__head">
                <span className="navbar__logo-pill">
                  <img
                    src={primeLogo}
                    alt={BUSINESS_INFO.name}
                    className="navbar__logo-img"
                    decoding="async"
                  />
                </span>
                <button
                  type="button"
                  className="mobile-drawer__close"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <HiXMark aria-hidden="true" />
                </button>
              </div>

              <ul className="mobile-drawer__nav">
                <li>
                  <a
                    href="/"
                    className={`mobile-drawer__link ${isAnimation ? 'mobile-drawer__link--page' : ''}`}
                    aria-current={isAnimation ? 'page' : undefined}
                    onClick={(e) => handlePageLinkClick(e, '/')}
                  >
                    <span>3D Animation</span>
                    <HiChevronRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="/gaming"
                    className={`mobile-drawer__link ${isGaming ? 'mobile-drawer__link--page' : ''}`}
                    aria-current={isGaming ? 'page' : undefined}
                    onMouseEnter={() => onPrefetchPage?.('/gaming')}
                    onTouchStart={() => onPrefetchPage?.('/gaming')}
                    onClick={(e) => handlePageLinkClick(e, '/gaming')}
                  >
                    <span>3D Gaming</span>
                    <HiChevronRight aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="/vfx"
                    className={`mobile-drawer__link ${isVfx ? 'mobile-drawer__link--page' : ''}`}
                    aria-current={isVfx ? 'page' : undefined}
                    onMouseEnter={() => onPrefetchPage?.('/vfx')}
                    onTouchStart={() => onPrefetchPage?.('/vfx')}
                    onClick={(e) => handlePageLinkClick(e, '/vfx')}
                  >
                    <span>VFX</span>
                    <HiChevronRight aria-hidden="true" />
                  </a>
                </li>
                {SECTION_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="mobile-drawer__link"
                      onClick={() => handleLinkClick(link.href)}
                    >
                      <span>{link.label}</span>
                      <HiChevronRight aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mobile-drawer__footer">
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => {
                    setMobileOpen(false);
                    onEnquireClick();
                  }}
                >
                  Book Free Demo
                </Button>
                <Button
                  variant="secondary-dark"
                  fullWidth
                  href={`tel:${BUSINESS_INFO.phones[0].raw}`}
                >
                  Call {BUSINESS_INFO.phones[0].shortDisplay}
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
