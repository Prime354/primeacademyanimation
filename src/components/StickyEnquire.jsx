import React, { useEffect, useRef, useState } from 'react';
import {
  FaMusic,
  FaPaperPlane,
  FaPhoneAlt,
  FaVolumeMute,
  FaWhatsapp,
} from 'react-icons/fa';
import motivationLoopAudio from '../assets/audio/prime-motivation-loop.mp3';
import { BUSINESS_INFO } from '../data/content';
import Button from './Button';

const MUSIC_STORAGE_KEY = 'prime_music_muted';

/**
 * Sticky "Enquire Now" + WhatsApp + Motivational Loop Music Experience:
 * - Mounted directly at root viewport level so it stays fixed while scrolling on both Animation & Gaming pages.
 * - Desktop (>= 768px): Floating fixed action dock at bottom-right.
 * - Mobile (< 768px): Fixed bottom dark-glass bar with Music toggle, Call, WhatsApp, and Enquire Now.
 *
 * Audio track: "Inspiring Teaser" by Rafael Krux (CC BY 4.0) — seamless 64s upbeat motivational loop.
 */
export default function StickyEnquire({
  onEnquireClick,
  whatsappUrl = BUSINESS_INFO.whatsappUrl,
}) {
  const audioRef = useRef(null);
  const [userMuted, setUserMuted] = useState(() => {
    try {
      return window.sessionStorage.getItem(MUSIC_STORAGE_KEY) === 'true';
    } catch (_) {
      return false;
    }
  });
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.28;
    audio.loop = true;

    const tryStartAudio = () => {
      if (userMuted || !audio.paused) return;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Browser autoplay policy waiting for first click/tap/keydown
        });
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    if (userMuted) {
      audio.pause();
    } else {
      tryStartAudio();
      window.addEventListener('pointerdown', tryStartAudio, { passive: true });
      window.addEventListener('keydown', tryStartAudio, { passive: true });
    }

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      window.removeEventListener('pointerdown', tryStartAudio);
      window.removeEventListener('keydown', tryStartAudio);
    };
  }, [userMuted]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setUserMuted(true);
      try {
        window.sessionStorage.setItem(MUSIC_STORAGE_KEY, 'true');
      } catch (_) {
        // Ignore storage restriction
      }
      return;
    }

    setUserMuted(false);
    try {
      window.sessionStorage.setItem(MUSIC_STORAGE_KEY, 'false');
    } catch (_) {
      // Ignore storage restriction
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  const musicLabel = isPlaying
    ? 'Mute motivational background music'
    : 'Play motivational background music';

  return (
    <>
      <audio
        ref={audioRef}
        src={motivationLoopAudio}
        loop
        preload="auto"
        aria-label="Motivational background music loop — Inspiring Teaser by Rafael Krux (CC BY 4.0)"
      />

      {/* Desktop Fixed Floating Action Dock */}
      <div className="sticky-dock-desktop" aria-label="Quick enquiry and audio actions">
        <button
          type="button"
          className={`music-fab ${isPlaying ? 'music-fab--playing' : ''}`}
          onClick={toggleMusic}
          aria-label={musicLabel}
          aria-pressed={isPlaying}
          title={
            isPlaying
              ? 'Motivational Music On (Inspiring Teaser — Click to Mute)'
              : 'Play Motivational Loop Music'
          }
        >
          {isPlaying ? (
            <span className="music-eq" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          ) : (
            <FaMusic className="music-fab__icon" aria-hidden="true" />
          )}
          <span className="music-fab__label">{isPlaying ? 'Sound On' : 'Music'}</span>
        </button>

        <button
          type="button"
          className="sticky-enquire-pill"
          onClick={onEnquireClick}
        >
          <FaPaperPlane aria-hidden="true" />
          <span>Enquire Now</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-fab"
          aria-label="Chat with Prime Academy on WhatsApp"
        >
          <FaWhatsapp className="whatsapp-fab__icon" aria-hidden="true" />
          <span className="whatsapp-fab__label">WhatsApp</span>
        </a>
      </div>

      {/* Mobile Fixed Bottom Bar (360px+ friendly) */}
      <div className="sticky-bar-mobile glass-dark" aria-label="Mobile quick actions">
        <button
          type="button"
          className={`sticky-bar-mobile__icon-btn sticky-bar-mobile__icon-btn--music ${
            isPlaying ? 'is-playing' : ''
          }`}
          onClick={toggleMusic}
          aria-label={musicLabel}
          aria-pressed={isPlaying}
        >
          {isPlaying ? (
            <span className="music-eq" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          ) : (
            <FaVolumeMute aria-hidden="true" />
          )}
        </button>

        <a
          href={`tel:${BUSINESS_INFO.phones[0].raw}`}
          className="sticky-bar-mobile__icon-btn"
          aria-label={`Call ${BUSINESS_INFO.phones[0].display}`}
        >
          <FaPhoneAlt aria-hidden="true" />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sticky-bar-mobile__icon-btn sticky-bar-mobile__icon-btn--wa"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp aria-hidden="true" />
        </a>

        <Button
          variant="primary"
          size="sm"
          className="sticky-bar-mobile__cta"
          onClick={onEnquireClick}
        >
          Enquire Now
        </Button>
      </div>
    </>
  );
}
