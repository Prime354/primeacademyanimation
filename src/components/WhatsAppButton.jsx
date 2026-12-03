import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS_INFO } from '../data/content';

/**
 * Floating WhatsApp quick-chat button using exact wa.me link.
 */
export default function WhatsAppButton() {
  return (
    <a
      href={BUSINESS_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat with Prime Academy on WhatsApp"
    >
      <FaWhatsapp className="whatsapp-fab__icon" aria-hidden="true" />
      <span className="whatsapp-fab__label">WhatsApp Us</span>
    </a>
  );
}
