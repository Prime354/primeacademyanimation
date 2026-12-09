import React, { useEffect, useRef, useState } from 'react';
import {
  FaPaperPlane,
  FaPhoneAlt,
  FaVolumeMute,
  FaVolumeUp,
  FaWhatsapp,
} from 'react-icons/fa';
import motivationLoopAudio from '../assets/audio/prime-motivation-loop.mp3';
import { BUSINESS_INFO } from '../data/content';
import Button from './Button';

const MUSIC_STORAGE_KEY = 'prime_music_muted';

/**
 * Sticky "Enquire Now" + WhatsApp + Motivational Loop Music Experience:
 * - Mounted directly at root viewport level so it stays fixed while scrolling on both Animation & Gaming pages.
 * - Music is ALWAYS ON by default (attempts immediate playback and unlocks seamlessly on the user's first tap,
 *   click, scroll gesture, or keypress) and keeps looping continuously until explicitly stopped by the user.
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
      return window.localStorage.getItem(MUSIC_STORAGE_KEY) === 'true';
    } catch (_) {
      return false;
    }
  });
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.3;
    audio.loop = true;

    const tryStartAudio = () => {
      if (userMuted || !audio.paused) return;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Browsers require first user gesture before unmuted audio if no prior media engagement exists
        });
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        tryStartAudio();
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('canplay', tryStartAudio);

    const gestureEvents = ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown', 'wheel'];

    if (userMuted) {
      audio.pause();
    } else {
      tryStartAudio();
      gestureEvents.forEach((evt) =>
        window.addEventListener(evt, tryStartAudio, { passive: true })
      );
      document.addEventListener('visibilitychange', handleVisibility);
    }

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('canplay', tryStartAudio);
      gestureEvents.forEach((evt) => window.removeEventListener(evt, tryStartAudio));
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [userMuted]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    // If audio is already audibly playing, user explicitly wants to stop/mute it
    if (!audio.paused) {
      audio.pause();
      setUserMuted(true);
      try {
        window.localStorage.setItem(MUSIC_STORAGE_KEY, 'true');
      } catch (_) {
        // Ignore storage restriction
      }
      return;
    }

    // Otherwise turn/keep sound ON and start playing immediately
    setUserMuted(false);
    try {
      window.localStorage.setItem(MUSIC_STORAGE_KEY, 'false');
    } catch (_) {
      // Ignore storage restriction
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  const soundEnabled = !userMuted;
  const musicLabel = !userMuted
    ? 'Stop motivational background music'
    : 'Turn on motivational background music';

  return (
    <>
      <audio
        ref={audioRef}
        src={motivationLoopAudio}
        autoPlay={!userMuted}
        loop
        preload="auto"
        aria-label="Motivational background music loop — Inspiring Teaser by Rafael Krux (CC BY 4.0)"
      />

      {/* Desktop Fixed Floating Action Dock */}
      <div className="sticky-dock-desktop" aria-label="Quick enquiry and audio actions">
        <button
          type="button"
          className={`music-fab ${soundEnabled ? 'music-fab--playing' : ''}`}
          onClick={toggleMusic}
          aria-label={musicLabel}
          aria-pressed={soundEnabled}
          title={
            soundEnabled
              ? 'Sound Always On — Click to Stop Music'
              : 'Music Stopped — Click to Play'
          }
        >
          {isPlaying ? (
            <span className="music-eq" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          ) : soundEnabled ? (
            <FaVolumeUp className="music-fab__icon" aria-hidden="true" />
          ) : (
            <FaVolumeMute className="music-fab__icon" aria-hidden="true" />
          )}
          <span className="music-fab__label">
            {soundEnabled ? 'Sound On' : 'Music Off'}
          </span>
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
            soundEnabled ? 'is-playing' : ''
          }`}
          onClick={toggleMusic}
          aria-label={musicLabel}
          aria-pressed={soundEnabled}
        >
          {isPlaying ? (
            <span className="music-eq" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          ) : soundEnabled ? (
            <FaVolumeUp aria-hidden="true" />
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
