import React from 'react';
import {
  FaEnvelope,
  FaGlobe,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from 'react-icons/fa';
import { BUSINESS_INFO } from '../data/content';
import Button from './Button';
import GlassCard from './GlassCard';
import SectionTitle from './SectionTitle';

/**
 * Contact & Campus Location Section (Single Gala Empire Address + Map + Contact Links).
 * Keeps the landing page clean without duplicating the top Hero Enquire Now form.
 */
export default function Contact({ onEnquireClick }) {
  const campus = BUSINESS_INFO.branches[0];

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionTitle
          id="contact-heading"
          eyebrow="Visit & Connect"
          title="Contact & Campus Location"
          subtitle="Speak with our admissions counselors or visit our Ahmedabad campus for a free demo session."
        />

        <div className="contact-grid">
          {/* Left: Direct Contact Details & Enquire CTA */}
          <GlassCard className="contact-info-card" tilt={false}>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontStyle: 'italic',
                fontSize: '1.35rem',
                textTransform: 'uppercase',
                color: 'var(--prime-yellow-light)',
              }}
            >
              Admissions &amp; Counseling
            </h3>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--text-on-dark-muted)',
                marginBottom: '6px',
              }}
            >
              Have questions about Basic Animation, Animation Foundation, or Animation Advance? Call, email, or submit an enquiry above.
            </p>

            <div className="contact-item">
              <span className="contact-item__icon" aria-hidden="true">
                <FaPhoneAlt />
              </span>
              <div className="contact-links">
                <strong>Call Us</strong>
                {BUSINESS_INFO.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={`tel:${phone.raw}`}
                    className="contact-link"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-item__icon" aria-hidden="true">
                <FaEnvelope />
              </span>
              <div className="contact-links">
                <strong>Email Us</strong>
                {BUSINESS_INFO.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="contact-link"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-item__icon" aria-hidden="true">
                <FaGlobe />
              </span>
              <div className="contact-links">
                <strong>Website</strong>
                <a
                  href={BUSINESS_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  {BUSINESS_INFO.website}
                </a>
              </div>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
              <Button variant="primary" fullWidth onClick={onEnquireClick}>
                Enquire Now
              </Button>
            </div>
          </GlassCard>

          {/* Right: Single Gala Empire Address & Embedded Google Map */}
          <GlassCard className="branch-map-card" tilt={false}>
            <div className="contact-item">
              <span className="contact-item__icon" aria-hidden="true">
                <FaMapMarkerAlt />
              </span>
              <div>
                <strong>{campus.name}</strong>
                <p style={{ fontSize: '0.88rem', marginTop: '4px' }}>
                  {campus.address}
                </p>
                <a
                  href={campus.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                  style={{
                    display: 'inline-block',
                    marginTop: '6px',
                    fontSize: '0.84rem',
                  }}
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            <iframe
              title={`${campus.name} Location Map`}
              src={campus.mapEmbedUrl}
              className="branch-map-frame"
              style={{ height: '250px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
