import React from 'react';
import { FaEnvelope, FaFacebookF, FaInstagram, FaPhoneAlt } from 'react-icons/fa';
import primeLogo from '../assets/prime-logo.webp';
import { BUSINESS_INFO } from '../data/content';

/**
 * Dark-glass footer displaying the official logo on dark surface,
 * tagline, quick links, social icons, and copyright.
 */
export default function Footer({
  activePage = 'animation',
  onNavigatePage,
}) {
  const handlePageNav = (e, path) => {
    if (onNavigatePage) {
      e.preventDefault();
      onNavigatePage(path);
    }
  };

  return (
    <footer className="footer-wrap">
      <div className="container">
        <div className="footer glass-dark">
          <div className="footer__grid">
            <div>
              <img
                src={primeLogo}
                alt={`${BUSINESS_INFO.name} — ${BUSINESS_INFO.tagline}`}
                className="footer__logo"
                loading="lazy"
                decoding="async"
              />
              <p className="footer__tagline">{BUSINESS_INFO.tagline}</p>
              <p className="footer__desc">
                {BUSINESS_INFO.positioning} National Award Winning Institute • Since {BUSINESS_INFO.since} • Ahmedabad, Gujarat.
              </p>
            </div>

            <div>
              <h3 className="footer__heading">Quick Links</h3>
              <ul className="footer__links">
                <li>
                  <a href="/" onClick={(e) => handlePageNav(e, '/')}>
                    3D Animation
                  </a>
                </li>
                <li>
                  <a href="/gaming" onClick={(e) => handlePageNav(e, '/gaming')}>
                    3D Gaming
                  </a>
                </li>
                <li>
                  <a href="/vfx" onClick={(e) => handlePageNav(e, '/vfx')}>
                    VFX
                  </a>
                </li>
                <li>
                  <a href="#why-prime">Why Prime</a>
                </li>
                <li>
                  <a href="#contact">Location</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer__heading">Connect With Us</h3>
              <ul className="footer__contact-list">
                {BUSINESS_INFO.phones.map((phone) => (
                  <li key={phone.raw}>
                    <a
                      href={`tel:${phone.raw}`}
                      className="footer__contact-link"
                    >
                      <FaPhoneAlt
                        className="footer__contact-icon"
                        aria-hidden="true"
                      />
                      <span>{phone.display}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${BUSINESS_INFO.emails[0]}`}
                    className="footer__contact-link"
                  >
                    <FaEnvelope
                      className="footer__contact-icon"
                      aria-hidden="true"
                    />
                    <span>{BUSINESS_INFO.emails[0]}</span>
                  </a>
                </li>
              </ul>

              <div className="footer__socials">
                <a
                  href={BUSINESS_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-btn"
                  aria-label="Prime Academy Instagram"
                >
                  <FaInstagram aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-btn"
                  aria-label="Prime Academy Facebook"
                >
                  <FaFacebookF aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <span>{BUSINESS_INFO.copyright}</span>
            <span>{BUSINESS_INFO.website}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
